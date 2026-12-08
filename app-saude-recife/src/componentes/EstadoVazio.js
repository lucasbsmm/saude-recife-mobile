import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { cores, fontes } from '../tema/tema';

export default function EstadoVazio({ mensagem }) {
  return (
    <View style={estilos.caixa}>
      <Text style={estilos.texto}>{mensagem}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  caixa: { padding: 32, alignItems: 'center' },
  texto: { fontSize: fontes.normal, color: cores.textoSuave, textAlign: 'center' },
});
