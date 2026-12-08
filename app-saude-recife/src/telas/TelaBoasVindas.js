import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Logo from '../componentes/Logo';
import Botao from '../componentes/Botao';
import { cores, fontes } from '../tema/tema';

export default function TelaBoasVindas({ navigation }) {
  return (
    <SafeAreaView style={estilos.tela}>
      <View style={estilos.topo}>
        <Logo tamanho={140} />
        <Text style={estilos.nome}>Saúde Recife</Text>
        <Text style={estilos.saudacao}>Olá, seja bem-vindo!</Text>
      </View>
      <View style={estilos.botoes}>
        <Botao titulo="Entrar" aoPressionar={() => navigation.navigate('Login')} />
        <Botao titulo="Criar conta" tipo="secundario" aoPressionar={() => navigation.navigate('Cadastro')} />
      </View>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo, padding: 24, justifyContent: 'space-between' },
  topo: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  nome: { fontSize: 34, fontWeight: '800', color: cores.primariaEscura },
  saudacao: { fontSize: fontes.grande, color: cores.texto },
  botoes: { gap: 12, paddingBottom: 16 },
});
