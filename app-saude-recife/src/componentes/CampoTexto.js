import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { cores, fontes } from '../tema/tema';

export default function CampoTexto({ rotulo, erro, secreto = false, ...resto }) {
  const [mostrar, setMostrar] = useState(false);

  return (
    <View style={estilos.grupo}>
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <View style={[estilos.caixa, erro && estilos.caixaErro]}>
        <TextInput
          style={estilos.entrada}
          placeholderTextColor={cores.textoSuave}
          secureTextEntry={secreto && !mostrar}
          accessibilityLabel={rotulo}
          {...resto}
        />
        {secreto && (
          <Pressable
            onPress={() => setMostrar(!mostrar)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={mostrar ? 'Ocultar senha' : 'Mostrar senha'}
          >
            <Text style={estilos.mostrar}>{mostrar ? 'Ocultar' : 'Mostrar'}</Text>
          </Pressable>
        )}
      </View>
      {erro ? <Text style={estilos.textoErro}>{erro}</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  grupo: { marginBottom: 16 },
  rotulo: { fontSize: fontes.normal, fontWeight: '600', color: cores.texto, marginBottom: 6 },
  caixa: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cores.branco,
    borderWidth: 2,
    borderColor: cores.borda,
    borderRadius: 12,
    paddingHorizontal: 14,
  },
  caixaErro: { borderColor: cores.erro },
  entrada: { flex: 1, minHeight: 54, fontSize: fontes.normal, color: cores.texto },
  mostrar: { fontSize: fontes.pequena, fontWeight: '700', color: cores.primaria },
  textoErro: { fontSize: fontes.pequena, color: cores.erro, marginTop: 4 },
});
