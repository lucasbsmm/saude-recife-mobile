import api from './api';

export const listarEspecialidades = (busca = '') =>
  api.get('/especialidades', { params: { busca } }).then((r) => r.data);

export const listarClinicas = (busca = '') =>
  api.get('/clinicas', { params: { busca } }).then((r) => r.data);

export const listarMedicos = (filtros = {}) =>
  api.get('/medicos', { params: filtros }).then((r) => r.data);

export const listarHorarios = (idMedico, data) =>
  api.get(`/medicos/${idMedico}/horarios`, { params: { data } }).then((r) => r.data);

// so admin
export const criarClinica = (dados) => api.post('/clinicas', dados).then((r) => r.data);

export const removerClinica = (id) => api.delete(`/clinicas/${id}`);
