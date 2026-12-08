import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { cores, fontes } from '../tema/tema';

export default function Botao({ titulo, aoPressionar, tipo = 'primario', carregando = false, desabilitado = false, estilo }) {
  const inativo = desabilitado || carregando;
  const corTexto = tipo === 'primario' ? cores.branco : tipo === 'perigo' ? cores.erro : cores.primaria;

  return (
    <Pressable
      onPress={aoPressionar}
      disabled={inativo}
      accessibilityRole="button"
      accessibilityLabel={titulo}
      accessibilityState={{ disabled: inativo, busy: carregando }}
      style={({ pressed }) => [
        estilos.base,
        estilos[tipo],
        inativo && estilos.inativo,
        pressed && estilos.pressionado,
        estilo,
      ]}
    >
      {carregando ? (
        <ActivityIndicator color={corTexto} />
      ) : (
        <Text style={[estilos.texto, { color: corTexto }]}>{titulo}</Text>
      )}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  base: {
    minHeight: 56,
    borderRadius: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  primario: { backgroundColor: cores.primaria, borderColor: cores.primaria },
  secundario: { backgroundColor: cores.branco, borderColor: cores.primaria },
  perigo: { backgroundColor: cores.branco, borderColor: cores.erro },
  inativo: { opacity: 0.5 },
  pressionado: { opacity: 0.8 },
  texto: { fontSize: fontes.normal + 2, fontWeight: '700', textAlign: 'center' },
});
