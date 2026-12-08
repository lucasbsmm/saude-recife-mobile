import { StyleSheet } from 'react-native';

export const cores = {
  primaria: '#1F6FBF',
  primariaEscura: '#1D4E7A',
  primariaClara: '#DCEBFA',
  fundo: '#EEF6FD',
  branco: '#FFFFFF',
  texto: '#1A1A1A',
  textoSuave: '#4A5560',
  borda: '#9CC1E4',
  erro: '#B3261E',
  sucesso: '#1B7F3B',
  desabilitado: '#D5DAE0',
};

// fontes grandes de proposito, por causa dos usuarios idosos
export const fontes = { pequena: 16, normal: 18, grande: 22, titulo: 28 };
export const espaco = { p: 8, m: 16, g: 24 };

export const opcoesCabecalho = {
  headerStyle: { backgroundColor: cores.primaria },
  headerTintColor: '#FFFFFF',
  headerTitleStyle: { fontSize: 20, fontWeight: '700' },
};

export const urgencias = {
  baixa: { rotulo: 'Baixa urgência', fundo: '#CDEBD6', texto: '#0F4D26' },
  moderada: { rotulo: 'Urgência moderada', fundo: '#FFE9A8', texto: '#4D3B00' },
  prioritario: { rotulo: 'Atendimento prioritário', fundo: '#F5C400', texto: '#1A1A1A' },
  emergencia: { rotulo: 'Emergência', fundo: '#B3261E', texto: '#FFFFFF' },
};

export const textos = StyleSheet.create({
  titulo: { fontSize: fontes.titulo, fontWeight: '800', color: cores.texto },
  subtitulo: { fontSize: fontes.grande, fontWeight: '700', color: cores.primariaEscura, marginTop: espaco.m },
  normal: { fontSize: fontes.normal, color: cores.texto, lineHeight: 26 },
  suave: { fontSize: fontes.pequena, color: cores.textoSuave, lineHeight: 22 },
});
