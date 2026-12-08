const Especialidade = require('../modelos/Especialidade');
const Clinica = require('../modelos/Clinica');
const Medico = require('../modelos/Medico');
const Agendamento = require('../modelos/Agendamento');
const ErroHttp = require('../utils/ErroHttp');
const { horaValida } = require('../utils/datas');

const pegar = (objeto, campos) =>
  Object.fromEntries(campos.filter((c) => objeto[c] !== undefined).map((c) => [c, objeto[c]]));

function conferirAgenda(agenda) {
  const ok =
    Array.isArray(agenda) &&
    agenda.every(
      (dia) =>
        Number.isInteger(dia.diaSemana) &&
        dia.diaSemana >= 0 &&
        dia.diaSemana <= 6 &&
        Array.isArray(dia.horarios) &&
        dia.horarios.every(horaValida)
    );
  if (!ok) throw new ErroHttp(400, 'Agenda inválida. Use dias de 0 a 6 e horários no formato HH:MM.');
}

async function conferirReferencias({ especialidade, clinica }) {
  if (especialidade && !(await Especialidade.exists({ _id: especialidade }))) {
    throw new ErroHttp(404, 'Especialidade não encontrada.');
  }
  if (clinica && !(await Clinica.exists({ _id: clinica }))) {
    throw new ErroHttp(404, 'Clínica não encontrada.');
  }
}

// especialidades

async function criarEspecialidade(dados) {
  if (!dados.nome) throw new ErroHttp(400, 'Informe o nome da especialidade.');
  return Especialidade.create(pegar(dados, ['nome', 'descricao']));
}

// clinicas

async function criarClinica(dados) {
  if (!dados.nome || !dados.endereco) throw new ErroHttp(400, 'Informe o nome e o endereço da clínica.');
  return Clinica.create(pegar(dados, ['nome', 'endereco', 'telefone', 'especialidades']));
}

async function atualizarClinica(id, dados) {
  const campos = pegar(dados, ['nome', 'endereco', 'telefone', 'especialidades']);
  const clinica = await Clinica.findByIdAndUpdate(id, campos, { new: true, runValidators: true });
  if (!clinica) throw new ErroHttp(404, 'Clínica não encontrada.');
  return clinica;
}

async function removerClinica(id) {
  if (await Medico.exists({ clinica: id })) {
    throw new ErroHttp(409, 'Existem profissionais vinculados a essa clínica.');
  }
  const clinica = await Clinica.findByIdAndDelete(id);
  if (!clinica) throw new ErroHttp(404, 'Clínica não encontrada.');
}

// medicos

const CAMPOS_MEDICO = ['nome', 'crm', 'especialidade', 'clinica', 'foto', 'agenda'];

async function criarMedico(dados) {
  const campos = pegar(dados, CAMPOS_MEDICO);
  if (!campos.nome || !campos.crm || !campos.especialidade || !campos.clinica) {
    throw new ErroHttp(400, 'Informe nome, CRM, especialidade e clínica.');
  }
  await conferirReferencias(campos);
  if (campos.agenda) conferirAgenda(campos.agenda);
  return Medico.create(campos);
}

async function atualizarMedico(id, dados) {
  const campos = pegar(dados, CAMPOS_MEDICO);
  await conferirReferencias(campos);
  if (campos.agenda) conferirAgenda(campos.agenda);

  const medico = await Medico.findByIdAndUpdate(id, campos, { new: true, runValidators: true });
  if (!medico) throw new ErroHttp(404, 'Profissional não encontrado.');
  return medico;
}

async function removerMedico(id) {
  if (await Agendamento.exists({ medico: id, situacao: 'agendado' })) {
    throw new ErroHttp(409, 'Esse profissional tem consultas agendadas.');
  }
  const medico = await Medico.findByIdAndDelete(id);
  if (!medico) throw new ErroHttp(404, 'Profissional não encontrado.');
}

module.exports = {
  criarEspecialidade,
  criarClinica,
  atualizarClinica,
  removerClinica,
  criarMedico,
  atualizarMedico,
  removerMedico,
};
