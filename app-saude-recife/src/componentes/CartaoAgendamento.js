import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Cartao from './Cartao';
import Botao from './Botao';
import { cores, fontes, textos } from '../tema/tema';
import { diaDaSemanaDe, formatarDataBR } from '../utils/formatadores';

const SITUACOES = { agendado: 'Agendada', cancelado: 'Cancelada', concluido: 'Realizada' };

export default function CartaoAgendamento({ item, aoReagendar, aoCancelar }) {
  const cancelada = item.situacao === 'cancelado';

  return (
    <Cartao>
      <Text style={estilos.data}>
        {diaDaSemanaDe(item.data)}, {formatarDataBR(item.data)} às {item.horario}
      </Text>
      <Text style={textos.normal}>{item.medico?.nome}</Text>
      <Text style={textos.suave}>{item.medico?.especialidade?.nome} • {item.clinica?.nome}</Text>
      <Text style={textos.suave}>{item.clinica?.endereco}</Text>
      <Text style={[estilos.selo, cancelada && estilos.seloCancelado]}>{SITUACOES[item.situacao]}</Text>

      {aoReagendar && aoCancelar && (
        <View style={estilos.botoes}>
          <Botao titulo="Reagendar" tipo="secundario" aoPressionar={() => aoReagendar(item)} />
          <Botao titulo="Cancelar consulta" tipo="perigo" aoPressionar={() => aoCancelar(item)} />
        </View>
      )}
    </Cartao>
  );
}

const estilos = StyleSheet.create({
  data: { fontSize: fontes.grande, fontWeight: '700', color: cores.primariaEscura, marginBottom: 4 },
  selo: {
    alignSelf: 'flex-start',
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: cores.primariaClara,
    color: cores.primariaEscura,
    fontSize: fontes.pequena,
    fontWeight: '700',
  },
  seloCancelado: { backgroundColor: '#FBE4E2', color: cores.erro },
  botoes: { marginTop: 14, gap: 10 },
});
