import React from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import TelaRolavel from '../componentes/TelaRolavel';
import Cartao from '../componentes/Cartao';
import Botao from '../componentes/Botao';
import { useAutenticacao } from '../contextos/ContextoAutenticacao';
import { cores, fontes, textos, urgencias } from '../tema/tema';

export default function TelaTriagemResultado({ navigation, route }) {
  const { triagem } = route.params;
  const { usuario } = useAutenticacao();
  const urgencia = urgencias[triagem.classificacao];
  const emergencia = triagem.classificacao === 'emergencia';

  return (
    <TelaRolavel>
      <Text style={[textos.titulo, estilos.espaco]}>Classificação e resultado</Text>

      <View style={[estilos.selo, { backgroundColor: urgencia.fundo }]} accessibilityRole="header">
        <Text style={[estilos.seloTexto, { color: urgencia.texto }]}>{urgencia.rotulo}</Text>
      </View>

      <Cartao>
        <Text style={estilos.titulo}>Resumo do paciente</Text>
        <Text style={textos.normal}>
          {usuario.nome}
          {triagem.idadePaciente ? `, ${triagem.idadePaciente} anos` : ''}
        </Text>

        <Text style={estilos.titulo}>Sintomas informados</Text>
        {triagem.sintomas.map((sintoma) => (
          <Text key={sintoma} style={textos.normal}>• {sintoma}</Text>
        ))}
        {triagem.temperatura ? <Text style={textos.normal}>• Temperatura: {triagem.temperatura} °C</Text> : null}

        <Text style={estilos.titulo}>Observação</Text>
        {triagem.resumo ? <Text style={textos.normal}>{triagem.resumo}</Text> : null}
        <Text style={[textos.normal, estilos.orientacao]}>{triagem.orientacao}</Text>
      </Cartao>

      <View style={estilos.botoes}>
        {emergencia && (
          <Botao titulo="Ligar para o SAMU (192)" tipo="perigo" aoPressionar={() => Linking.openURL('tel:192')} />
        )}
        <Botao titulo="Ver recomendação de clínica" aoPressionar={() => navigation.navigate('Recomendacoes', { triagem })} />
        <Botao
          titulo="Encontrar unidade de saúde"
          tipo="secundario"
          aoPressionar={() => navigation.navigate('Abas', { screen: 'Buscar' })}
        />
      </View>

      <Text style={estilos.aviso}>
        Esta pré-triagem é só uma orientação e não substitui a avaliação de um profissional de saúde.
      </Text>
    </TelaRolavel>
  );
}

const estilos = StyleSheet.create({
  espaco: { marginBottom: 16 },
  selo: { borderRadius: 14, padding: 20, alignItems: 'center', marginBottom: 16 },
  seloTexto: { fontSize: 26, fontWeight: '800', textAlign: 'center' },
  titulo: { fontSize: fontes.normal, fontWeight: '800', color: cores.primariaEscura, marginTop: 12, marginBottom: 4 },
  orientacao: { fontWeight: '700', marginTop: 6 },
  botoes: { gap: 12, marginTop: 8 },
  aviso: { fontSize: fontes.pequena, color: cores.textoSuave, textAlign: 'center', marginTop: 20 },
});
