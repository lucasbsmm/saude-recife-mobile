import React from 'react';
import { Text, View } from 'react-native';
import { cores } from '../tema/tema';

export default function Logo({ tamanho = 96 }) {
  return (
    <View
      accessible
      accessibilityLabel="Logo Saúde Recife"
      style={{
        width: tamanho,
        height: tamanho,
        borderRadius: tamanho / 2,
        backgroundColor: cores.primaria,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ color: '#fff', fontSize: tamanho * 0.6, fontWeight: '700', lineHeight: tamanho * 0.72 }}>
        +
      </Text>
    </View>
  );
}
