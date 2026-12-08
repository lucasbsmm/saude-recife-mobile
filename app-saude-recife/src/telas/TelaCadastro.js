import React, { useState } from 'react';
import { Text } from 'react-native';
import TelaRolavel from '../componentes/TelaRolavel';
import CampoTexto from '../componentes/CampoTexto';
import Botao from '../componentes/Botao';
import Banner from '../componentes/Banner';
import { useAutenticacao } from '../contextos/ContextoAutenticacao';
import { mensagemDeErro } from '../servicos/api';
import { formatarCpf } from '../utils/formatadores';
import { textos } from '../tema/tema';

const FORMULARIO_VAZIO = { nome: '', cpf: '', email: '', idade: '', telefone: '', senha: '', confirmar: '' };

export default function TelaCadastro() {
  const { cadastrar } = useAutenticacao();
  const [form, setForm] = useState(FORMULARIO_VAZIO);
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState('');
  const [carregando, setCarregando] = useState(false);

  const mudar = (campo) => (valor) => setForm((atual) => ({ ...atual, [campo]: valor }));

  function validar() {
    const novos = {};
    if (form.nome.trim().length < 3) novos.nome = 'Digite seu nome completo.';
    if (form.cpf.replace(/\D/g, '').length !== 11) novos.cpf = 'O CPF deve ter 11 números.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) novos.email = 'Digite um e-mail válido.';
    if (form.senha.length < 6) novos.senha = 'A senha precisa ter pelo menos 6 caracteres.';
    if (form.senha !== form.confirmar) novos.confirmar = 'As senhas não são iguais.';
    setErros(novos);
    return Object.keys(novos).length === 0;
  }

  async function aoCadastrar() {
    setErroGeral('');
    if (!validar()) return;

    setCarregando(true);
    try {
      await cadastrar({
        nome: form.nome,
        cpf: form.cpf,
        email: form.email,
        idade: form.idade,
        telefone: form.telefone,
        senha: form.senha,
      });
    } catch (e) {
      setErroGeral(mensagemDeErro(e));
      setCarregando(false);
    }
  }

  return (
    <TelaRolavel>
      <Text style={[textos.normal, { marginBottom: 16 }]}>Preencha seus dados para criar a conta.</Text>
      <Banner mensagem={erroGeral} />

      <CampoTexto rotulo="Nome completo" value={form.nome} onChangeText={mudar('nome')} erro={erros.nome} />
      <CampoTexto
        rotulo="CPF"
        value={form.cpf}
        onChangeText={(t) => mudar('cpf')(formatarCpf(t))}
        keyboardType="number-pad"
        erro={erros.cpf}
      />
      <CampoTexto
        rotulo="E-mail"
        value={form.email}
        onChangeText={mudar('email')}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        erro={erros.email}
      />
      <CampoTexto rotulo="Idade" value={form.idade} onChangeText={mudar('idade')} keyboardType="number-pad" maxLength={3} />
      <CampoTexto rotulo="Telefone (opcional)" value={form.telefone} onChangeText={mudar('telefone')} keyboardType="phone-pad" />
      <CampoTexto rotulo="Senha" value={form.senha} onChangeText={mudar('senha')} secreto erro={erros.senha} />
      <CampoTexto rotulo="Confirmar senha" value={form.confirmar} onChangeText={mudar('confirmar')} secreto erro={erros.confirmar} />

      <Botao titulo="Criar conta" aoPressionar={aoCadastrar} carregando={carregando} />
    </TelaRolavel>
  );
}
