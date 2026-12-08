import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { cores, fontes } from '../tema/tema';

export default function Carregando({ mensagem = 'Carregando...', tela = false }) {
  return (
    <View style={[estilos.centro, tela && estilos.tela]} accessibilityLiveRegion="polite">
      <ActivityIndicator size="large" color={cores.primaria} />
      <Text style={estilos.texto}>{mensagem}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  centro: { alignItems: 'center', justifyContent: 'center', padding: 24 },
  tela: { flex: 1 },
  texto: { marginTop: 12, fontSize: fontes.normal, color: cores.textoSuave, textAlign: 'center' },
});
