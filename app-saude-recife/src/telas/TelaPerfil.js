import React, { useState } from 'react';
import { Alert, Text } from 'react-native';
import TelaRolavel from '../componentes/TelaRolavel';
import CampoTexto from '../componentes/CampoTexto';
import Botao from '../componentes/Botao';
import Banner from '../componentes/Banner';
import { useAutenticacao } from '../contextos/ContextoAutenticacao';
import { atualizarPerfil } from '../servicos/servicoUsuario';
import { mensagemDeErro } from '../servicos/api';
import { formatarCpf } from '../utils/formatadores';
import { textos } from '../tema/tema';

export default function TelaPerfil() {
  const { usuario, atualizarUsuario, sair } = useAutenticacao();
  const [nome, setNome] = useState(usuario.nome);
  const [idade, setIdade] = useState(usuario.idade ? String(usuario.idade) : '');
  const [telefone, setTelefone] = useState(usuario.telefone || '');
  const [salvando, setSalvando] = useState(false);
  const [feedback, setFeedback] = useState({ tipo: 'sucesso', mensagem: '' });

  async function salvar() {
    if (nome.trim().length < 3) {
      setFeedback({ tipo: 'erro', mensagem: 'Digite seu nome completo.' });
      return;
    }
    setSalvando(true);
    try {
      const atualizado = await atualizarPerfil({ nome, idade, telefone });
      atualizarUsuario(atualizado);
      setFeedback({ tipo: 'sucesso', mensagem: 'Dados atualizados com sucesso.' });
    } catch (e) {
      setFeedback({ tipo: 'erro', mensagem: mensagemDeErro(e) });
    } finally {
      setSalvando(false);
    }
  }

  function confirmarSaida() {
    Alert.alert('Sair da conta', 'Deseja realmente sair?', [
      { text: 'Voltar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: sair },
    ]);
  }

  return (
    <TelaRolavel>
      <Text style={[textos.suave, { marginBottom: 16 }]}>
        Perfil: {usuario.perfil === 'admin' ? 'Administrador' : 'Paciente'}
      </Text>

      <Banner tipo={feedback.tipo} mensagem={feedback.mensagem} />

      <CampoTexto rotulo="Nome completo" value={nome} onChangeText={setNome} />
      <CampoTexto rotulo="CPF" value={formatarCpf(usuario.cpf)} editable={false} />
      <CampoTexto rotulo="E-mail" value={usuario.email} editable={false} />
      <CampoTexto rotulo="Idade" value={idade} onChangeText={setIdade} keyboardType="number-pad" maxLength={3} />
      <CampoTexto rotulo="Telefone" value={telefone} onChangeText={setTelefone} keyboardType="phone-pad" />

      <Botao titulo="Salvar alterações" aoPressionar={salvar} carregando={salvando} />
      <Botao titulo="Sair da conta" tipo="perigo" estilo={{ marginTop: 14 }} aoPressionar={confirmarSaida} />
    </TelaRolavel>
  );
}
