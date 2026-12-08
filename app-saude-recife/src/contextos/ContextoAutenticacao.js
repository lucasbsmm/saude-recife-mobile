import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { definirToken, definirAoSessaoExpirar } from '../servicos/api';
import { cadastrarConta, entrarNaConta } from '../servicos/servicoAutenticacao';
import { obterPerfil } from '../servicos/servicoUsuario';
import { cancelarTodosLembretes } from '../servicos/servicoNotificacao';

const CHAVE_TOKEN = 'token_saude_recife';
const Contexto = createContext(null);

export function ProvedorAutenticacao({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [iniciando, setIniciando] = useState(true);

  // ao abrir o app, tenta voltar a sessao salva
  useEffect(() => {
    async function restaurarSessao() {
      try {
        const salvo = await SecureStore.getItemAsync(CHAVE_TOKEN);
        if (salvo) {
          definirToken(salvo);
          setUsuario(await obterPerfil());
        }
      } catch (erro) {
        definirToken(null);
        if (erro.response?.status === 401) await SecureStore.deleteItemAsync(CHAVE_TOKEN);
      } finally {
        setIniciando(false);
      }
    }
    restaurarSessao();
  }, []);

  const sair = useCallback(async () => {
    await cancelarTodosLembretes();
    definirToken(null);
    await SecureStore.deleteItemAsync(CHAVE_TOKEN);
    setUsuario(null);
  }, []);

  useEffect(() => {
    definirAoSessaoExpirar(() => {
      Alert.alert('Sessão expirada', 'Entre novamente para continuar.');
      sair();
    });
  }, [sair]);

  async function iniciarSessao({ usuario: dados, token }, lembrar) {
    definirToken(token);
    if (lembrar) await SecureStore.setItemAsync(CHAVE_TOKEN, token);
    setUsuario(dados);
  }

  const entrar = async (identificador, senha, lembrar) =>
    iniciarSessao(await entrarNaConta(identificador, senha), lembrar);

  const cadastrar = async (dados) => iniciarSessao(await cadastrarConta(dados), true);

  const valor = useMemo(
    () => ({ usuario, iniciando, entrar, cadastrar, sair, atualizarUsuario: setUsuario }),
    [usuario, iniciando, sair]
  );

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export const useAutenticacao = () => useContext(Contexto);
