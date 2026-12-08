import api from './api';

export const cadastrarConta = (dados) => api.post('/auth/cadastro', dados).then((r) => r.data);

export const entrarNaConta = (identificador, senha) =>
  api.post('/auth/login', { identificador, senha }).then((r) => r.data);
