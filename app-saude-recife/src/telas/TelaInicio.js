import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Botao from '../componentes/Botao';
import Cartao from '../componentes/Cartao';
import Carregando from '../componentes/Carregando';
import MensagemErro from '../componentes/MensagemErro';
import CartaoAgendamento from '../componentes/CartaoAgendamento';
import useBusca from '../hooks/useBusca';
import { useAutenticacao } from '../contextos/ContextoAutenticacao';
import { listarAgendamentos } from '../servicos/servicoAgendamento';
import { listarTriagens } from '../servicos/servicoTriagem';
import { primeiroNome } from '../utils/formatadores';
import { cores, textos, urgencias } from '../tema/tema';

export default function TelaInicio({ navigation }) {
  const { usuario } = useAutenticacao();
  const proximas = useBusca(() => listarAgendamentos('proximos'), [], true);
  const triagens = useBusca(listarTriagens, [], true);

  const proxima = proximas.dados?.[0];
  const ultimaTriagem = triagens.dados?.[0];

  return (
    <ScrollView style={estilos.tela} contentContainerStyle={estilos.conteudo}>
      <Text style={textos.titulo}>Olá, {primeiroNome(usuario.nome)}.</Text>
      <Text style={[textos.normal, estilos.texto]}>
        Vamos entender o que você está sentindo? A pré-triagem ajuda a agilizar o seu atendimento e
        indica a melhor especialidade.
      </Text>

      <Botao titulo="Iniciar pré-triagem inteligente" aoPressionar={() => navigation.navigate('TriagemSintomas')} />

      <Text style={textos.subtitulo}>Próxima consulta</Text>
      {proximas.carregando ? (
        <Carregando />
      ) : proximas.erro ? (
        <MensagemErro mensagem={proximas.erro} aoTentarNovamente={proximas.recarregar} />
      ) : proxima ? (
        <CartaoAgendamento item={proxima} />
      ) : (
        <Text style={textos.suave}>Você não tem consultas marcadas.</Text>
      )}

      <View style={estilos.atalhos}>
        <Cartao estilo={estilos.atalho} aoPressionar={() => navigation.navigate('Agenda', { tipo: 'proximos' })}>
          <Text style={textos.normal}>Próximas consultas</Text>
        </Cartao>
        <Cartao estilo={estilos.atalho} aoPressionar={() => navigation.navigate('Agenda', { tipo: 'historico' })}>
          <Text style={textos.normal}>Histórico de atendimento</Text>
        </Cartao>
      </View>

      {ultimaTriagem && (
        <>
          <Text style={textos.subtitulo}>Última pré-triagem</Text>
          <Cartao
            aoPressionar={() => navigation.navigate('TriagemResultado', { triagem: ultimaTriagem })}
            rotulo="Ver o resultado da última pré-triagem"
          >
            <Text style={estilos.urgencia}>{urgencias[ultimaTriagem.classificacao].rotulo}</Text>
            <Text style={textos.suave}>{ultimaTriagem.sintomas.join(', ')}</Text>
          </Cartao>
        </>
      )}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  conteudo: { padding: 20, paddingBottom: 40 },
  texto: { marginVertical: 12 },
  atalhos: { flexDirection: 'row', gap: 12, marginTop: 8 },
  atalho: { flex: 1 },
  urgencia: { fontSize: 20, fontWeight: '800', color: cores.primariaEscura, marginBottom: 4 },
});
