import api from './api';

export const listarSintomas = () => api.get('/triagem/sintomas').then((r) => r.data);

// a IA pode demorar um pouco, por isso o timeout maior
export const criarTriagem = ({ sintomas, temperatura, observacao }) =>
  api.post('/triagem', { sintomas, temperatura, observacao }, { timeout: 40000 }).then((r) => r.data);

export const listarTriagens = () => api.get('/triagem').then((r) => r.data);
