import React from 'react';
import { Text } from 'react-native';
import TelaRolavel from '../componentes/TelaRolavel';
import Cartao from '../componentes/Cartao';
import EstadoVazio from '../componentes/EstadoVazio';
import { useAutenticacao } from '../contextos/ContextoAutenticacao';
import { primeiroNome } from '../utils/formatadores';
import { cores, fontes, textos } from '../tema/tema';

export default function TelaRecomendacoes({ navigation, route }) {
  const { triagem } = route.params;
  const { usuario } = useAutenticacao();
  const especialidades = triagem.especialidadesRecomendadas || [];

  return (
    <TelaRolavel>
      <Text style={textos.titulo}>Olá, {primeiroNome(usuario.nome)}!</Text>
      <Text style={[textos.normal, { marginVertical: 12 }]}>
        Com base nas suas respostas, estas são as especialidades recomendadas:
      </Text>

      {especialidades.length === 0 && <EstadoVazio mensagem="Nenhuma especialidade foi indicada. Use a aba Buscar." />}

      {especialidades.map((especialidade) => (
        <Cartao
          key={especialidade._id}
          rotulo={`${especialidade.nome}. Toque para ver os profissionais.`}
          aoPressionar={() =>
            navigation.navigate('Profissionais', {
              especialidade: especialidade._id,
              titulo: especialidade.nome,
              triagemId: triagem._id,
            })
          }
        >
          <Text style={{ fontSize: fontes.grande, fontWeight: '700', color: cores.primariaEscura }}>
            {especialidade.nome}
          </Text>
          <Text style={textos.normal}>{especialidade.descricao}</Text>
          <Text style={{ fontSize: fontes.pequena, color: cores.primaria, fontWeight: '700', marginTop: 8 }}>
            Ver profissionais disponíveis →
          </Text>
        </Cartao>
      ))}
    </TelaRolavel>
  );
}
