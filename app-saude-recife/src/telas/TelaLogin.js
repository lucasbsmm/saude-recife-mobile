import React, { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import TelaRolavel from '../componentes/TelaRolavel';
import CampoTexto from '../componentes/CampoTexto';
import Botao from '../componentes/Botao';
import Banner from '../componentes/Banner';
import { useAutenticacao } from '../contextos/ContextoAutenticacao';
import { mensagemDeErro } from '../servicos/api';
import { cores, fontes, textos } from '../tema/tema';

export default function TelaLogin({ navigation }) {
  const { entrar } = useAutenticacao();
  const [identificador, setIdentificador] = useState('');
  const [senha, setSenha] = useState('');
  const [lembrar, setLembrar] = useState(true);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  async function aoEntrar() {
    if (!identificador.trim() || !senha) {
      setErro('Preencha o CPF ou e-mail e a senha.');
      return;
    }
    setErro('');
    setCarregando(true);
    try {
      await entrar(identificador.trim(), senha, lembrar);
    } catch (e) {
      setErro(mensagemDeErro(e));
      setCarregando(false);
    }
  }

  return (
    <TelaRolavel>
      <Text style={textos.titulo}>Bem-vindo!</Text>
      <Text style={[textos.normal, estilos.espaco]}>Faça seu login</Text>

      <Banner mensagem={erro} />

      <CampoTexto
        rotulo="CPF ou e-mail"
        value={identificador}
        onChangeText={setIdentificador}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
      />
      <CampoTexto rotulo="Senha" value={senha} onChangeText={setSenha} secreto />

      <View style={estilos.lembrar}>
        <Switch
          value={lembrar}
          onValueChange={setLembrar}
          trackColor={{ true: cores.primaria }}
          accessibilityLabel="Lembrar-me neste aparelho"
        />
        <Text style={estilos.textoLembrar}>Lembrar-me neste aparelho</Text>
      </View>

      <Botao titulo="Entrar" aoPressionar={aoEntrar} carregando={carregando} />
      <Botao
        titulo="Criar conta / Cadastre-se"
        tipo="secundario"
        estilo={estilos.criar}
        aoPressionar={() => navigation.navigate('Cadastro')}
      />
    </TelaRolavel>
  );
}

const estilos = StyleSheet.create({
  espaco: { marginBottom: 20 },
  lembrar: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 20 },
  textoLembrar: { fontSize: fontes.normal, color: cores.texto },
  criar: { marginTop: 14 },
});
