import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import CampoTexto from '../componentes/CampoTexto';
import ControleSegmentado from '../componentes/ControleSegmentado';
import Cartao from '../componentes/Cartao';
import CartaoMedico from '../componentes/CartaoMedico';
import Carregando from '../componentes/Carregando';
import MensagemErro from '../componentes/MensagemErro';
import EstadoVazio from '../componentes/EstadoVazio';
import useBusca from '../hooks/useBusca';
import useDebounce from '../hooks/useDebounce';
import { listarEspecialidades, listarClinicas, listarMedicos } from '../servicos/servicoCatalogo';
import { cores, fontes, textos } from '../tema/tema';

const ABAS = [
  { valor: 'especialidades', rotulo: 'Especialidades' },
  { valor: 'clinicas', rotulo: 'Clínicas' },
  { valor: 'profissionais', rotulo: 'Profissionais' },
];

const BUSCADORES = {
  especialidades: (texto) => listarEspecialidades(texto),
  clinicas: (texto) => listarClinicas(texto),
  profissionais: (texto) => listarMedicos({ busca: texto }),
};

export default function TelaBuscar({ navigation }) {
  const [aba, setAba] = useState('especialidades');
  const [texto, setTexto] = useState('');
  const textoFinal = useDebounce(texto);

  const { dados, carregando, erro, recarregar } = useBusca(() => BUSCADORES[aba](textoFinal), [aba, textoFinal]);

  function renderizar({ item }) {
    if (aba === 'especialidades') {
      return (
        <Cartao
          aoPressionar={() => navigation.navigate('Profissionais', { especialidade: item._id, titulo: item.nome })}
        >
          <Text style={estilos.titulo}>{item.nome}</Text>
          <Text style={textos.normal}>{item.descricao}</Text>
        </Cartao>
      );
    }
    if (aba === 'clinicas') {
      return (
        <Cartao aoPressionar={() => navigation.navigate('Profissionais', { clinica: item._id, titulo: item.nome })}>
          <Text style={estilos.titulo}>{item.nome}</Text>
          <Text style={textos.normal}>{item.endereco}</Text>
          <Text style={textos.suave}>{item.especialidades.map((e) => e.nome).join(', ')}</Text>
        </Cartao>
      );
    }
    return <CartaoMedico medico={item} aoPressionar={() => navigation.navigate('Agendar', { medico: item })} />;
  }

  return (
    <View style={estilos.tela}>
      <View style={estilos.topo}>
        <CampoTexto
          rotulo="Pesquisar"
          value={texto}
          onChangeText={setTexto}
          placeholder="Nome, especialidade ou clínica"
          autoCorrect={false}
        />
        <ControleSegmentado opcoes={ABAS} valor={aba} aoMudar={setAba} />
      </View>

      {carregando ? (
        <Carregando mensagem="Buscando..." />
      ) : erro ? (
        <MensagemErro mensagem={erro} aoTentarNovamente={recarregar} />
      ) : (
        <FlatList
          data={dados}
          keyExtractor={(item) => item._id}
          contentContainerStyle={estilos.lista}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={<EstadoVazio mensagem="Nada encontrado. Tente outra palavra." />}
          renderItem={renderizar}
        />
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  topo: { padding: 20, paddingBottom: 0 },
  lista: { padding: 20, paddingTop: 4 },
  titulo: { fontSize: fontes.grande, fontWeight: '700', color: cores.primariaEscura, marginBottom: 4 },
});
