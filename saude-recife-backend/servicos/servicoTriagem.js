const Triagem = require('../modelos/Triagem');
const Usuario = require('../modelos/Usuario');
const Especialidade = require('../modelos/Especialidade');
const SINTOMAS = require('../constantes/sintomas');
const servicoIA = require('./servicoIA');
const ErroHttp = require('../utils/ErroHttp');
const { normalizar } = require('../utils/texto');
const { lerTemperatura } = require('../utils/validacoes');

const IDS_VALIDOS = SINTOMAS.map((s) => s.id);

function listarSintomas() {
  return SINTOMAS;
}

async function criar(idPaciente, dados) {
  const ids = [...new Set(Array.isArray(dados.sintomas) ? dados.sintomas : [])];
  if (ids.length === 0) throw new ErroHttp(400, 'Escolha pelo menos um sintoma.');
  if (ids.some((id) => !IDS_VALIDOS.includes(id))) throw new ErroHttp(400, 'Sintoma inválido.');

  const temperatura = lerTemperatura(dados.temperatura);
  const observacao = String(dados.observacao || '').trim().slice(0, 500);
  if (ids.includes('outro') && !observacao) {
    throw new ErroHttp(400, 'Conte o que você está sentindo no campo de observação.');
  }

  const paciente = await Usuario.findById(idPaciente);
  const catalogo = await Especialidade.find();

  const resultado = await servicoIA.classificar(
    { sintomas: ids, temperatura, observacao, idade: paciente.idade },
    catalogo.map((e) => e.nome)
  );

  const recomendadas = catalogo.filter((e) =>
    resultado.especialidades.some((nome) => normalizar(nome) === normalizar(e.nome))
  );

  const triagem = await Triagem.create({
    paciente: idPaciente,
    idadePaciente: paciente.idade,
    sintomas: ids.map((id) => SINTOMAS.find((s) => s.id === id).rotulo),
    temperatura,
    observacao,
    classificacao: resultado.classificacao,
    resumo: resultado.resumo,
    orientacao: resultado.orientacao,
    origem: resultado.origem,
    especialidadesRecomendadas: recomendadas.map((e) => e._id),
  });

  return triagem.populate('especialidadesRecomendadas', 'nome descricao');
}

async function listar(idPaciente) {
  return Triagem.find({ paciente: idPaciente })
    .sort('-createdAt')
    .limit(10)
    .populate('especialidadesRecomendadas', 'nome descricao');
}

async function obter(id, idPaciente) {
  const triagem = await Triagem.findOne({ _id: id, paciente: idPaciente }).populate(
    'especialidadesRecomendadas',
    'nome descricao'
  );
  if (!triagem) throw new ErroHttp(404, 'Pré-triagem não encontrada.');
  return triagem;
}

module.exports = { listarSintomas, criar, listar, obter };
