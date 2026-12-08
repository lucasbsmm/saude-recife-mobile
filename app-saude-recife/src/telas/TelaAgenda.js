import React, { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, View } from 'react-native';
import ControleSegmentado from '../componentes/ControleSegmentado';
import CartaoAgendamento from '../componentes/CartaoAgendamento';
import Carregando from '../componentes/Carregando';
import MensagemErro from '../componentes/MensagemErro';
import EstadoVazio from '../componentes/EstadoVazio';
import Banner from '../componentes/Banner';
import useBusca from '../hooks/useBusca';
import { listarAgendamentos, cancelarConsulta } from '../servicos/servicoAgendamento';
import { cancelarLembretes, sincronizarLembretes } from '../servicos/servicoNotificacao';
import { mensagemDeErro } from '../servicos/api';
import { formatarDataBR } from '../utils/formatadores';
import { cores } from '../tema/tema';

const ABAS = [
  { valor: 'proximos', rotulo: 'Próximas' },
  { valor: 'historico', rotulo: 'Histórico' },
];

export default function TelaAgenda({ navigation, route }) {
  const [tipo, setTipo] = useState(route.params?.tipo || 'proximos');
  const [feedback, setFeedback] = useState({ tipo: 'sucesso', mensagem: '' });

  // quando vem da tela inicial pedindo o historico
  useEffect(() => {
    if (route.params?.tipo) setTipo(route.params.tipo);
  }, [route.params?.tipo]);

  const { dados, carregando, erro, recarregar } = useBusca(
    async () => {
      const lista = await listarAgendamentos(tipo);
      if (tipo === 'proximos') sincronizarLembretes(lista);
      return lista;
    },
    [tipo],
    true
  );

  function pedirCancelamento(item) {
    Alert.alert(
      'Cancelar consulta',
      `Deseja cancelar a consulta com ${item.medico.nome} em ${formatarDataBR(item.data)} às ${item.horario}?`,
      [
        { text: 'Voltar', style: 'cancel' },
        { text: 'Cancelar consulta', style: 'destructive', onPress: () => cancelar(item) },
      ]
    );
  }

  async function cancelar(item) {
    try {
      await cancelarConsulta(item._id);
      await cancelarLembretes(item._id);
      setFeedback({ tipo: 'sucesso', mensagem: 'Consulta cancelada com sucesso.' });
      recarregar();
    } catch (e) {
      setFeedback({ tipo: 'erro', mensagem: mensagemDeErro(e) });
    }
  }

  function reagendar(item) {
    navigation.navigate('Agendar', {
      medico: { ...item.medico, clinica: item.clinica },
      reagendar: item,
    });
  }

  const proximos = tipo === 'proximos';

  return (
    <View style={estilos.tela}>
      <View style={estilos.topo}>
        <ControleSegmentado
          opcoes={ABAS}
          valor={tipo}
          aoMudar={(novo) => {
            setFeedback({ tipo: 'sucesso', mensagem: '' });
            setTipo(novo);
          }}
        />
        <Banner tipo={feedback.tipo} mensagem={feedback.mensagem} />
      </View>

      {carregando ? (
        <Carregando mensagem="Buscando suas consultas..." />
      ) : erro ? (
        <MensagemErro mensagem={erro} aoTentarNovamente={recarregar} />
      ) : (
        <FlatList
          data={dados}
          keyExtractor={(item) => item._id}
          contentContainerStyle={estilos.lista}
          ListEmptyComponent={
            <EstadoVazio
              mensagem={proximos ? 'Você não tem consultas marcadas.' : 'Você ainda não tem consultas no histórico.'}
            />
          }
          renderItem={({ item }) => (
            <CartaoAgendamento
              item={item}
              aoReagendar={proximos ? reagendar : undefined}
              aoCancelar={proximos ? pedirCancelamento : undefined}
            />
          )}
        />
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  topo: { padding: 20, paddingBottom: 0 },
  lista: { padding: 20, paddingTop: 4 },
});
