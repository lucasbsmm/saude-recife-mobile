import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ProvedorAutenticacao } from './src/contextos/ContextoAutenticacao';
import Rotas from './src/navegacao/Rotas';
import { configurarNotificacoes } from './src/servicos/servicoNotificacao';
import { cores } from './src/tema/tema';

const temaNavegacao = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: cores.fundo, primary: cores.primaria },
};

export default function App() {
  useEffect(() => {
    configurarNotificacoes();
  }, []);

  return (
    <SafeAreaProvider>
      <ProvedorAutenticacao>
        <NavigationContainer theme={temaNavegacao}>
          <StatusBar style="light" />
          <Rotas />
        </NavigationContainer>
      </ProvedorAutenticacao>
    </SafeAreaProvider>
  );
}
