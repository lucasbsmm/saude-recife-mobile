import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { cores } from '../tema/tema';

export default function ControleSegmentado({ opcoes, valor, aoMudar }) {
  return (
    <View style={estilos.linha} accessibilityRole="tablist">
      {opcoes.map((opcao) => {
        const ativo = opcao.valor === valor;
        return (
          <Pressable
            key={opcao.valor}
            onPress={() => aoMudar(opcao.valor)}
            accessibilityRole="tab"
            accessibilityState={{ selected: ativo }}
            style={[estilos.opcao, ativo && estilos.ativa]}
          >
            <Text style={[estilos.texto, ativo && estilos.textoAtivo]}>{opcao.rotulo}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  linha: {
    flexDirection: 'row',
    backgroundColor: cores.primariaClara,
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  opcao: { flex: 1, minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 10 },
  ativa: { backgroundColor: cores.primaria },
  texto: { fontSize: 15, fontWeight: '700', color: cores.primariaEscura, textAlign: 'center' },
  textoAtivo: { color: cores.branco },
});
