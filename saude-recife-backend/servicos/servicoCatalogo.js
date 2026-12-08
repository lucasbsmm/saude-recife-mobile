const Especialidade = require('../modelos/Especialidade');
const Clinica = require('../modelos/Clinica');
const Medico = require('../modelos/Medico');
const Agendamento = require('../modelos/Agendamento');
const ErroHttp = require('../utils/ErroHttp');
const { filtrarPorBusca } = require('../utils/texto');
const { agoraRecife, dataValida, diaDaSemana } = require('../utils/datas');

async function listarEspecialidades(busca) {
  const lista = await Especialidade.find().sort('nome');
  return filtrarPorBusca(lista, busca, (e) => [e.nome, e.descricao]);
}

async function listarClinicas({ busca, especialidade } = {}) {
  const filtro = especialidade ? { especialidades: especialidade } : {};
  const lista = await Clinica.find(filtro).populate('especialidades', 'nome').sort('nome');
  return filtrarPorBusca(lista, busca, (c) => [c.nome, c.endereco, ...c.especialidades.map((e) => e.nome)]);
}

async function obterClinica(id) {
  const clinica = await Clinica.findById(id).populate('especialidades', 'nome');
  if (!clinica) throw new ErroHttp(404, 'Clínica não encontrada.');
  return clinica;
}

async function listarMedicos({ busca, especialidade, clinica } = {}) {
  const filtro = {};
  if (especialidade) filtro.especialidade = especialidade;
  if (clinica) filtro.clinica = clinica;

  const lista = await Medico.find(filtro)
    .populate('especialidade', 'nome')
    .populate('clinica', 'nome endereco')
    .sort('nome');

  return filtrarPorBusca(lista, busca, (m) => [m.nome, m.crm, m.especialidade?.nome, m.clinica?.nome]);
}

async function obterMedico(id) {
  const medico = await Medico.findById(id)
    .populate('especialidade', 'nome')
    .populate('clinica', 'nome endereco');
  if (!medico) throw new ErroHttp(404, 'Profissional não encontrado.');
  return medico;
}

// horarios do dia, marcando quais ainda estao livres
async function horariosDoDia(idMedico, data) {
  if (!dataValida(data)) throw new ErroHttp(400, 'Informe a data no formato AAAA-MM-DD.');

  const medico = await Medico.findById(idMedico);
  if (!medico) throw new ErroHttp(404, 'Profissional não encontrado.');

  const grade = medico.agenda.find((a) => a.diaSemana === diaDaSemana(data));
  if (!grade) return [];

  const ocupados = await Agendamento.distinct('horario', {
    medico: idMedico,
    data,
    situacao: { $ne: 'cancelado' },
  });

  const agora = agoraRecife();
  return [...grade.horarios].sort().map((hora) => {
    const passou = data < agora.data || (data === agora.data && hora <= agora.hora);
    return { hora, disponivel: !ocupados.includes(hora) && !passou };
  });
}

module.exports = {
  listarEspecialidades,
  listarClinicas,
  obterClinica,
  listarMedicos,
  obterMedico,
  horariosDoDia,
};
