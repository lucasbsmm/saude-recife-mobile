const Agendamento = require('../modelos/Agendamento');
const Medico = require('../modelos/Medico');
const Triagem = require('../modelos/Triagem');
const ErroHttp = require('../utils/ErroHttp');
const { agoraRecife, dataValida, horaValida, diaDaSemana, jaPassou } = require('../utils/datas');

const POPULAR = [
  { path: 'medico', select: 'nome crm especialidade', populate: { path: 'especialidade', select: 'nome' } },
  { path: 'clinica', select: 'nome endereco' },
];

// confere tudo que pode impedir a marcacao desse horario
async function conferirHorario(medico, data, horario, { idPaciente, ignorarId } = {}) {
  if (!dataValida(data) || !horaValida(horario)) throw new ErroHttp(400, 'Data ou horário inválido.');
  if (jaPassou(data, horario)) throw new ErroHttp(400, 'Esse horário já passou. Escolha outro.');

  const grade = medico.agenda.find((a) => a.diaSemana === diaDaSemana(data));
  if (!grade || !grade.horarios.includes(horario)) {
    throw new ErroHttp(400, 'O profissional não atende nesse dia e horário.');
  }

  const base = { data, horario, situacao: 'agendado' };
  if (ignorarId) base._id = { $ne: ignorarId };

  if (await Agendamento.exists({ ...base, medico: medico._id })) {
    throw new ErroHttp(409, 'Esse horário acabou de ser ocupado. Escolha outro.');
  }
  if (await Agendamento.exists({ ...base, paciente: idPaciente })) {
    throw new ErroHttp(409, 'Você já tem uma consulta marcada nesse horário.');
  }
}

async function buscarDoPaciente(id, idPaciente) {
  const agendamento = await Agendamento.findOne({ _id: id, paciente: idPaciente });
  if (!agendamento) throw new ErroHttp(404, 'Agendamento não encontrado.');
  return agendamento;
}

// consultas que ja passaram viram "concluido"
async function marcarConcluidos(idPaciente) {
  const agora = agoraRecife();
  await Agendamento.updateMany(
    {
      paciente: idPaciente,
      situacao: 'agendado',
      $or: [{ data: { $lt: agora.data } }, { data: agora.data, horario: { $lt: agora.hora } }],
    },
    { situacao: 'concluido' }
  );
}

async function listar(idPaciente, tipo = 'proximos') {
  if (!['proximos', 'historico'].includes(tipo)) {
    throw new ErroHttp(400, 'O tipo deve ser "proximos" ou "historico".');
  }

  await marcarConcluidos(idPaciente);

  const proximos = tipo === 'proximos';
  return Agendamento.find({
    paciente: idPaciente,
    situacao: proximos ? 'agendado' : { $ne: 'agendado' },
  })
    .sort(proximos ? { data: 1, horario: 1 } : { data: -1, horario: -1 })
    .populate(POPULAR);
}

async function criar(idPaciente, { medico: idMedico, data, horario, triagem: idTriagem }) {
  const medico = await Medico.findById(idMedico);
  if (!medico) throw new ErroHttp(404, 'Profissional não encontrado.');

  if (idTriagem && !(await Triagem.exists({ _id: idTriagem, paciente: idPaciente }))) {
    throw new ErroHttp(404, 'Pré-triagem não encontrada.');
  }

  await conferirHorario(medico, data, horario, { idPaciente });

  const agendamento = await Agendamento.create({
    paciente: idPaciente,
    medico: medico._id,
    clinica: medico.clinica,
    triagem: idTriagem || undefined,
    data,
    horario,
  });

  return agendamento.populate(POPULAR);
}

async function cancelar(id, idPaciente) {
  const agendamento = await buscarDoPaciente(id, idPaciente);

  if (agendamento.situacao !== 'agendado' || jaPassou(agendamento.data, agendamento.horario)) {
    throw new ErroHttp(409, 'Essa consulta não pode mais ser cancelada.');
  }

  agendamento.situacao = 'cancelado';
  await agendamento.save();
  return agendamento.populate(POPULAR);
}

async function reagendar(id, idPaciente, { data, horario }) {
  const agendamento = await buscarDoPaciente(id, idPaciente);

  if (agendamento.situacao !== 'agendado' || jaPassou(agendamento.data, agendamento.horario)) {
    throw new ErroHttp(409, 'Essa consulta não pode mais ser reagendada.');
  }

  const medico = await Medico.findById(agendamento.medico);
  await conferirHorario(medico, data, horario, { idPaciente, ignorarId: agendamento._id });

  agendamento.data = data;
  agendamento.horario = horario;
  await agendamento.save();
  return agendamento.populate(POPULAR);
}

module.exports = { listar, criar, cancelar, reagendar };
