import React, { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import TelaRolavel from '../componentes/TelaRolavel';
import Cartao from '../componentes/Cartao';
import Botao from '../componentes/Botao';
import Banner from '../componentes/Banner';
import Carregando from '../componentes/Carregando';
import MensagemErro from '../componentes/MensagemErro';
import EstadoVazio from '../componentes/EstadoVazio';
import useBusca from '../hooks/useBusca';
import { listarHorarios } from '../servicos/servicoCatalogo';
import { criarAgendamento, reagendarConsulta } from '../servicos/servicoAgendamento';
import { agendarLembretes, cancelarLembretes } from '../servicos/servicoNotificacao';
import { mensagemDeErro } from '../servicos/api';
import { formatarDataBR, proximosDias } from '../utils/formatadores';
import { cores, fontes, textos } from '../tema/tema';

export default function TelaAgendar({ navigation, route }) {
  const { medico, triagemId, reagendar } = route.params;
  const dias = useMemo(() => proximosDias(14), []);
  const [data, setData] = useState(dias[0].data);
  const [horario, setHorario] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [erroEnvio, setErroEnvio] = useState('');

  const horarios = useBusca(() => listarHorarios(medico._id, data), [medico._id, data]);

  function escolherDia(novaData) {
    setData(novaData);
    setHorario(null);
    setErroEnvio('');
  }

  async function confirmar() {
    setErroEnvio('');
    setEnviando(true);
    try {
      let agendamento;
      if (reagendar) {
        agendamento = await reagendarConsulta(reagendar._id, { data, horario });
        await cancelarLembretes(reagendar._id);
      } else {
        agendamento = await criarAgendamento({ medico: medico._id, data, horario, triagem: triagemId });
      }
      await agendarLembretes(agendamento);

      Alert.alert(
        reagendar ? 'Consulta reagendada!' : 'Consulta agendada!',
        `${medico.nome}\n${formatarDataBR(data)} às ${horario}\n\nVocê vai receber lembretes antes da consulta.`,
        [{ text: 'Ver minhas consultas', onPress: () => navigation.navigate('Abas', { screen: 'Agenda' }) }],
        { cancelable: false }
      );
    } catch (e) {
      setErroEnvio(mensagemDeErro(e));
      // horario ocupado: atualiza a lista pra pessoa escolher outro
      if (e.response?.status === 409) {
        setHorario(null);
        horarios.recarregar();
      }
    } finally {
      setEnviando(false);
    }
  }

  return (
    <TelaRolavel>
      <Cartao>
        <Text style={estilos.nome}>{medico.nome}</Text>
        <Text style={textos.normal}>{medico.especialidade?.nome} • {medico.crm}</Text>
        <Text style={textos.suave}>{medico.clinica?.nome}</Text>
        {medico.avaliacaoMedia ? (
          <Text style={estilos.nota}>★ {medico.avaliacaoMedia.toFixed(1)} ({medico.totalAvaliacoes} avaliações)</Text>
        ) : null}
      </Cartao>

      <Text style={textos.subtitulo}>Escolha o dia</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={estilos.dias}>
        {dias.map((dia) => {
          const ativo = dia.data === data;
          return (
            <Pressable
              key={dia.data}
              onPress={() => escolherDia(dia.data)}
              accessibilityRole="button"
              accessibilityLabel={`${dia.diaSemana}, dia ${dia.numero} do mês ${dia.mes}`}
              accessibilityState={{ selected: ativo }}
              style={[estilos.dia, ativo && estilos.diaAtivo]}
            >
              <Text style={[estilos.diaSemana, ativo && estilos.textoAtivo]}>{dia.diaSemana}</Text>
              <Text style={[estilos.diaNumero, ativo && estilos.textoAtivo]}>{dia.numero}</Text>
              <Text style={[estilos.diaMes, ativo && estilos.textoAtivo]}>/{dia.mes}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Text style={textos.subtitulo}>Escolha o horário</Text>
      {horarios.carregando ? (
        <Carregando mensagem="Buscando horários..." />
      ) : horarios.erro ? (
        <MensagemErro mensagem={horarios.erro} aoTentarNovamente={horarios.recarregar} />
      ) : horarios.dados.length === 0 ? (
        <EstadoVazio mensagem="O profissional não atende nesse dia. Escolha outro dia." />
      ) : (
        <View style={estilos.grade}>
          {horarios.dados.map(({ hora, disponivel }) => {
            const ativo = hora === horario;
            return (
              <Pressable
                key={hora}
                disabled={!disponivel}
                onPress={() => setHorario(hora)}
                accessibilityRole="button"
                accessibilityLabel={disponivel ? `Horário ${hora}` : `Horário ${hora} indisponível`}
                accessibilityState={{ disabled: !disponivel, selected: ativo }}
                style={[estilos.horario, ativo && estilos.horarioAtivo, !disponivel && estilos.horarioInativo]}
              >
                <Text style={[estilos.horaTexto, ativo && estilos.textoAtivo]}>{hora}</Text>
                {!disponivel && <Text style={estilos.indisponivel}>Indisponível</Text>}
              </Pressable>
            );
          })}
        </View>
      )}

      <View style={estilos.rodape}>
        <Banner mensagem={erroEnvio} />
        <Botao
          titulo={reagendar ? 'Confirmar novo horário' : 'Confirmar agendamento'}
          aoPressionar={confirmar}
          carregando={enviando}
          desabilitado={!horario}
        />
      </View>
    </TelaRolavel>
  );
}

const estilos = StyleSheet.create({
  nome: { fontSize: fontes.grande + 2, fontWeight: '800', color: cores.primariaEscura, marginBottom: 4 },
  nota: { fontSize: fontes.pequena, fontWeight: '600', marginTop: 6, color: cores.texto },
  dias: { marginVertical: 12 },
  dia: {
    width: 78,
    minHeight: 96,
    marginRight: 10,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: cores.borda,
    backgroundColor: cores.branco,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diaAtivo: { backgroundColor: cores.primaria, borderColor: cores.primaria },
  diaSemana: { fontSize: fontes.pequena, fontWeight: '600', color: cores.textoSuave },
  diaNumero: { fontSize: 28, fontWeight: '800', color: cores.texto },
  diaMes: { fontSize: 14, color: cores.textoSuave },
  textoAtivo: { color: cores.branco },
  grade: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 8 },
  horario: {
    width: '30%',
    minHeight: 64,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: cores.primaria,
    backgroundColor: cores.branco,
    alignItems: 'center',
    justifyContent: 'center',
  },
  horarioAtivo: { backgroundColor: cores.primaria },
  horarioInativo: { backgroundColor: cores.desabilitado, borderColor: cores.desabilitado },
  horaTexto: { fontSize: fontes.grande, fontWeight: '700', color: cores.primariaEscura },
  indisponivel: { fontSize: 12, color: cores.textoSuave },
  rodape: { marginTop: 24 },
});
