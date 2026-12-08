import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAutenticacao } from '../contextos/ContextoAutenticacao';
import Carregando from '../componentes/Carregando';
import Abas from './Abas';
import { opcoesCabecalho } from '../tema/tema';

import TelaBoasVindas from '../telas/TelaBoasVindas';
import TelaLogin from '../telas/TelaLogin';
import TelaCadastro from '../telas/TelaCadastro';
import TelaTriagemSintomas from '../telas/TelaTriagemSintomas';
import TelaTriagemResultado from '../telas/TelaTriagemResultado';
import TelaRecomendacoes from '../telas/TelaRecomendacoes';
import TelaProfissionais from '../telas/TelaProfissionais';
import TelaAgendar from '../telas/TelaAgendar';

const Pilha = createNativeStackNavigator();

export default function Rotas() {
  const { usuario, iniciando } = useAutenticacao();

  if (iniciando) return <Carregando tela mensagem="Abrindo o aplicativo..." />;

  return (
    <Pilha.Navigator screenOptions={opcoesCabecalho}>
      {usuario ? (
        <>
          <Pilha.Screen name="Abas" component={Abas} options={{ headerShown: false }} />
          <Pilha.Screen name="TriagemSintomas" component={TelaTriagemSintomas} options={{ title: 'Pré-triagem' }} />
          <Pilha.Screen name="TriagemResultado" component={TelaTriagemResultado} options={{ title: 'Resultado' }} />
          <Pilha.Screen name="Recomendacoes" component={TelaRecomendacoes} options={{ title: 'Recomendações' }} />
          <Pilha.Screen
            name="Profissionais"
            component={TelaProfissionais}
            options={({ route }) => ({ title: route.params?.titulo || 'Profissionais' })}
          />
          <Pilha.Screen
            name="Agendar"
            component={TelaAgendar}
            options={({ route }) => ({ title: route.params?.reagendar ? 'Reagendar consulta' : 'Agendar consulta' })}
          />
        </>
      ) : (
        <>
          <Pilha.Screen name="BoasVindas" component={TelaBoasVindas} options={{ headerShown: false }} />
          <Pilha.Screen name="Login" component={TelaLogin} options={{ title: 'Entrar' }} />
          <Pilha.Screen name="Cadastro" component={TelaCadastro} options={{ title: 'Criar conta' }} />
        </>
      )}
    </Pilha.Navigator>
  );
}
