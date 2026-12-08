import api from './api';

export const obterPerfil = () => api.get('/usuarios/eu').then((r) => r.data);

export const atualizarPerfil = (dados) => api.put('/usuarios/eu', dados).then((r) => r.data);
