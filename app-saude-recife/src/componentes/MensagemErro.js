import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Botao from './Botao';
import { cores, fontes } from '../tema/tema';

export default function MensagemErro({ mensagem, aoTentarNovamente }) {
  return (
    <View style={estilos.caixa} accessibilityRole="alert">
      <Text style={estilos.texto}>{mensagem}</Text>
      {aoTentarNovamente && <Botao titulo="Tentar novamente" tipo="secundario" aoPressionar={aoTentarNovamente} />}
    </View>
  );
}

const estilos = StyleSheet.create({
  caixa: { padding: 24, gap: 16 },
  texto: { fontSize: fontes.normal, color: cores.erro, textAlign: 'center', fontWeight: '600' },
});
