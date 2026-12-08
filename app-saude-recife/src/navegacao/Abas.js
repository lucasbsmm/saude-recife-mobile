import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAutenticacao } from '../contextos/ContextoAutenticacao';
import { cores, opcoesCabecalho } from '../tema/tema';

import TelaInicio from '../telas/TelaInicio';
import TelaBuscar from '../telas/TelaBuscar';
import TelaAgenda from '../telas/TelaAgenda';
import TelaPerfil from '../telas/TelaPerfil';
import TelaAdmin from '../telas/TelaAdmin';

const Aba = createBottomTabNavigator();

const ICONES = {
  Inicio: 'home-outline',
  Buscar: 'search-outline',
  Agenda: 'calendar-outline',
  Perfil: 'person-outline',
  Admin: 'construct-outline',
};

export default function Abas() {
  const { usuario } = useAutenticacao();

  return (
    <Aba.Navigator
      screenOptions={({ route }) => ({
        ...opcoesCabecalho,
        tabBarActiveTintColor: cores.primaria,
        tabBarInactiveTintColor: cores.textoSuave,
        tabBarLabelStyle: { fontSize: 14, fontWeight: '600' },
        tabBarIcon: ({ color }) => <Ionicons name={ICONES[route.name]} size={28} color={color} />,
      })}
    >
      <Aba.Screen name="Inicio" component={TelaInicio} options={{ title: 'Início' }} />
      <Aba.Screen name="Buscar" component={TelaBuscar} options={{ title: 'Buscar' }} />
      <Aba.Screen name="Agenda" component={TelaAgenda} options={{ title: 'Consultas' }} />
      <Aba.Screen name="Perfil" component={TelaPerfil} options={{ title: 'Perfil' }} />
      {usuario.perfil === 'admin' && (
        <Aba.Screen name="Admin" component={TelaAdmin} options={{ title: 'Administração' }} />
      )}
    </Aba.Navigator>
  );
}
