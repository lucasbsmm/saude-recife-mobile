import api from './api';

export const listarAgendamentos = (tipo) =>
  api.get('/agendamentos', { params: { tipo } }).then((r) => r.data);

export const criarAgendamento = (dados) => api.post('/agendamentos', dados).then((r) => r.data);

export const cancelarConsulta = (id) => api.patch(`/agendamentos/${id}/cancelar`).then((r) => r.data);

export const reagendarConsulta = (id, dados) =>
  api.patch(`/agendamentos/${id}/reagendar`, dados).then((r) => r.data);
