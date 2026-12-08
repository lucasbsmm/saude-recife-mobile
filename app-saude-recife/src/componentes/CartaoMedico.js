import React from 'react';
import { StyleSheet, Text } from 'react-native';
import Cartao from './Cartao';
import { cores, fontes, textos } from '../tema/tema';

export default function CartaoMedico({ medico, aoPressionar }) {
  const especialidade = medico.especialidade?.nome;

  return (
    <Cartao
      aoPressionar={aoPressionar}
      rotulo={`${medico.nome}, ${especialidade}. Toque para ver os horários.`}
    >
      <Text style={estilos.nome}>{medico.nome}</Text>
      <Text style={textos.normal}>{especialidade} • {medico.crm}</Text>
      <Text style={textos.suave}>{medico.clinica?.nome}</Text>
      <Text style={estilos.nota}>
        ★ {medico.avaliacaoMedia.toFixed(1)} ({medico.totalAvaliacoes} avaliações)
      </Text>
    </Cartao>
  );
}

const estilos = StyleSheet.create({
  nome: { fontSize: fontes.grande, fontWeight: '700', color: cores.primariaEscura, marginBottom: 4 },
  nota: { fontSize: fontes.pequena, color: cores.texto, marginTop: 6, fontWeight: '600' },
});
