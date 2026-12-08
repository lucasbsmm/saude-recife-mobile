import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { cores } from '../tema/tema';

export default function Cartao({ children, aoPressionar, rotulo, estilo }) {
  if (aoPressionar) {
    return (
      <Pressable
        onPress={aoPressionar}
        accessibilityRole="button"
        accessibilityLabel={rotulo}
        style={({ pressed }) => [estilos.cartao, pressed && estilos.pressionado, estilo]}
      >
        {children}
      </Pressable>
    );
  }
  return <View style={[estilos.cartao, estilo]}>{children}</View>;
}

const estilos = StyleSheet.create({
  cartao: {
    backgroundColor: cores.branco,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: cores.borda,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  pressionado: { opacity: 0.85 },
});
