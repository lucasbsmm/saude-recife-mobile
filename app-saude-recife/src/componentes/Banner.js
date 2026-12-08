import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { cores, fontes } from '../tema/tema';

const TIPOS = {
  erro: { fundo: '#FBE4E2', texto: cores.erro },
  sucesso: { fundo: '#DDF1E3', texto: cores.sucesso },
};

export default function Banner({ tipo = 'erro', mensagem }) {
  if (!mensagem) return null;
  const cor = TIPOS[tipo];

  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={[estilos.caixa, { backgroundColor: cor.fundo, borderColor: cor.texto }]}
    >
      <Text style={[estilos.texto, { color: cor.texto }]}>{mensagem}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  caixa: { borderWidth: 1.5, borderRadius: 12, padding: 14, marginBottom: 16 },
  texto: { fontSize: fontes.normal, fontWeight: '600' },
});
