import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import TelaRolavel from '../componentes/TelaRolavel';
import CampoTexto from '../componentes/CampoTexto';
import Botao from '../componentes/Botao';
import Banner from '../componentes/Banner';
import Carregando from '../componentes/Carregando';
import MensagemErro from '../componentes/MensagemErro';
import useBusca from '../hooks/useBusca';
import { listarSintomas, criarTriagem } from '../servicos/servicoTriagem';
import { mensagemDeErro } from '../servicos/api';
import { cores, fontes, textos } from '../tema/tema';

export default function TelaTriagemSintomas({ navigation }) {
  const { dados: sintomas, carregando, erro, recarregar } = useBusca(listarSintomas);
  const [selecionados, setSelecionados] = useState([]);
  const [temperatura, setTemperatura] = useState('');
  const [observacao, setObservacao] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [erroEnvio, setErroEnvio] = useState('');

  const alternar = (id) =>
    setSelecionados((atual) => (atual.includes(id) ? atual.filter((i) => i !== id) : [...atual, id]));

  async function continuar() {
    if (selecionados.length === 0) {
      setErroEnvio('Escolha pelo menos um sintoma para continuar.');
      return;
    }
    if (selecionados.includes('outro') && !observacao.trim()) {
      setErroEnvio('Conte um pouco do que está sentindo no campo abaixo.');
      return;
    }

    setErroEnvio('');
    setEnviando(true);
    try {
      const triagem = await criarTriagem({ sintomas: selecionados, temperatura, observacao });
      navigation.replace('TriagemResultado', { triagem });
    } catch (e) {
      setErroEnvio(mensagemDeErro(e));
      setEnviando(false);
    }
  }

  if (carregando) return <Carregando tela mensagem="Carregando sintomas..." />;
  if (erro) return <MensagemErro mensagem={erro} aoTentarNovamente={recarregar} />;
  if (enviando) return <Carregando tela mensagem="Analisando seus sintomas..." />;

  return (
    <TelaRolavel>
      <Text style={textos.titulo}>Quais sintomas você está sentindo?</Text>
      <Text style={[textos.suave, estilos.dica]}>Pode escolher mais de um.</Text>

      <View style={estilos.grade}>
        {sintomas.map((sintoma) => {
          const ativo = selecionados.includes(sintoma.id);
          return (
            <Pressable
              key={sintoma.id}
              onPress={() => alternar(sintoma.id)}
              accessibilityRole="checkbox"
              accessibilityLabel={sintoma.rotulo}
              accessibilityState={{ checked: ativo }}
              style={[estilos.sintoma, ativo && estilos.sintomaAtivo]}
            >
              <Text style={estilos.icone}>{sintoma.icone}</Text>
              <Text style={estilos.rotulo}>{sintoma.rotulo}</Text>
              {ativo && <Text style={estilos.marca}>✓ Selecionado</Text>}
            </Pressable>
          );
        })}
      </View>

      <CampoTexto
        rotulo="Temperatura (se souber)"
        value={temperatura}
        onChangeText={setTemperatura}
        keyboardType="decimal-pad"
        placeholder="Ex: 38,5"
      />
      <CampoTexto
        rotulo="Quer contar mais alguma coisa?"
        value={observacao}
        onChangeText={setObservacao}
        multiline
        maxLength={500}
        style={estilos.observacao}
      />

      <Banner mensagem={erroEnvio} />
      <Botao titulo="Continuar" aoPressionar={continuar} />
    </TelaRolavel>
  );
}

const estilos = StyleSheet.create({
  dica: { marginTop: 4, marginBottom: 16 },
  grade: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 16 },
  sintoma: {
    width: '48%',
    minHeight: 120,
    backgroundColor: cores.branco,
    borderWidth: 2,
    borderColor: cores.borda,
    borderRadius: 14,
    padding: 10,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sintomaAtivo: { backgroundColor: cores.primariaClara, borderColor: cores.primaria, borderWidth: 3 },
  icone: { fontSize: 36 },
  rotulo: { fontSize: fontes.normal, fontWeight: '600', color: cores.texto, textAlign: 'center', marginTop: 4 },
  marca: { fontSize: 14, fontWeight: '700', color: cores.primariaEscura, marginTop: 4 },
  observacao: { minHeight: 90, textAlignVertical: 'top' },
});
