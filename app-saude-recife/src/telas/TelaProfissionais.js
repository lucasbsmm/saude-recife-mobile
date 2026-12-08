import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import CartaoMedico from '../componentes/CartaoMedico';
import Carregando from '../componentes/Carregando';
import MensagemErro from '../componentes/MensagemErro';
import EstadoVazio from '../componentes/EstadoVazio';
import useBusca from '../hooks/useBusca';
import { listarMedicos } from '../servicos/servicoCatalogo';
import { cores } from '../tema/tema';

export default function TelaProfissionais({ navigation, route }) {
  const { especialidade, clinica, triagemId } = route.params;
  const { dados, carregando, erro, recarregar } = useBusca(
    () => listarMedicos({ especialidade, clinica }),
    [especialidade, clinica]
  );

  if (carregando) return <Carregando tela mensagem="Procurando profissionais..." />;
  if (erro) return <MensagemErro mensagem={erro} aoTentarNovamente={recarregar} />;

  return (
    <FlatList
      style={estilos.tela}
      contentContainerStyle={estilos.lista}
      data={dados}
      keyExtractor={(medico) => medico._id}
      ListEmptyComponent={<EstadoVazio mensagem="Nenhum profissional disponível para essa busca." />}
      renderItem={({ item }) => (
        <CartaoMedico medico={item} aoPressionar={() => navigation.navigate('Agendar', { medico: item, triagemId })} />
      )}
    />
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  lista: { padding: 20 },
});
