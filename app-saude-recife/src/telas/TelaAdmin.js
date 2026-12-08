import React, { useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import CampoTexto from '../componentes/CampoTexto';
import Botao from '../componentes/Botao';
import Banner from '../componentes/Banner';
import Cartao from '../componentes/Cartao';
import Carregando from '../componentes/Carregando';
import MensagemErro from '../componentes/MensagemErro';
import EstadoVazio from '../componentes/EstadoVazio';
import useBusca from '../hooks/useBusca';
import { listarClinicas, criarClinica, removerClinica } from '../servicos/servicoCatalogo';
import { mensagemDeErro } from '../servicos/api';
import { cores, fontes, textos } from '../tema/tema';

export default function TelaAdmin() {
  const { dados, carregando, erro, recarregar } = useBusca(() => listarClinicas(), [], true);
  const [nome, setNome] = useState('');
  const [endereco, setEndereco] = useState('');
  const [telefone, setTelefone] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [feedback, setFeedback] = useState({ tipo: 'sucesso', mensagem: '' });

  async function adicionar() {
    if (!nome.trim() || !endereco.trim()) {
      setFeedback({ tipo: 'erro', mensagem: 'Informe o nome e o endereço da clínica.' });
      return;
    }
    setSalvando(true);
    try {
      await criarClinica({ nome, endereco, telefone });
      setNome('');
      setEndereco('');
      setTelefone('');
      setFeedback({ tipo: 'sucesso', mensagem: 'Clínica cadastrada.' });
      recarregar();
    } catch (e) {
      setFeedback({ tipo: 'erro', mensagem: mensagemDeErro(e) });
    } finally {
      setSalvando(false);
    }
  }

  function confirmarExclusao(clinica) {
    Alert.alert('Excluir clínica', `Deseja excluir ${clinica.nome}?`, [
      { text: 'Voltar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await removerClinica(clinica._id);
            setFeedback({ tipo: 'sucesso', mensagem: 'Clínica excluída.' });
            recarregar();
          } catch (e) {
            setFeedback({ tipo: 'erro', mensagem: mensagemDeErro(e) });
          }
        },
      },
    ]);
  }

  const formulario = (
    <View>
      <Text style={textos.subtitulo}>Nova clínica</Text>
      <Banner tipo={feedback.tipo} mensagem={feedback.mensagem} />
      <CampoTexto rotulo="Nome" value={nome} onChangeText={setNome} />
      <CampoTexto rotulo="Endereço" value={endereco} onChangeText={setEndereco} />
      <CampoTexto rotulo="Telefone" value={telefone} onChangeText={setTelefone} keyboardType="phone-pad" />
      <Botao titulo="Cadastrar clínica" aoPressionar={adicionar} carregando={salvando} />
      <Text style={[textos.subtitulo, { marginBottom: 12 }]}>Clínicas cadastradas</Text>
    </View>
  );

  if (carregando && !dados) return <Carregando tela mensagem="Carregando clínicas..." />;
  if (erro) return <MensagemErro mensagem={erro} aoTentarNovamente={recarregar} />;

  return (
    <FlatList
      style={estilos.tela}
      contentContainerStyle={estilos.lista}
      data={dados}
      keyExtractor={(item) => item._id}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={formulario}
      ListEmptyComponent={<EstadoVazio mensagem="Nenhuma clínica cadastrada." />}
      renderItem={({ item }) => (
        <Cartao>
          <Text style={estilos.nome}>{item.nome}</Text>
          <Text style={textos.normal}>{item.endereco}</Text>
          <Botao titulo="Excluir" tipo="perigo" estilo={{ marginTop: 12 }} aoPressionar={() => confirmarExclusao(item)} />
        </Cartao>
      )}
    />
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  lista: { padding: 20, paddingBottom: 40 },
  nome: { fontSize: fontes.grande, fontWeight: '700', color: cores.primariaEscura },
});
