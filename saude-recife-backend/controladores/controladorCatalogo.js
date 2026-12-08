const servico = require('../servicos/servicoCatalogo');

exports.listarEspecialidades = async (req, res) =>
  res.json(await servico.listarEspecialidades(req.query.busca));

exports.listarClinicas = async (req, res) =>
  res.json(await servico.listarClinicas(req.query));

exports.obterClinica = async (req, res) =>
  res.json(await servico.obterClinica(req.params.id));

exports.listarMedicos = async (req, res) =>
  res.json(await servico.listarMedicos(req.query));

exports.obterMedico = async (req, res) =>
  res.json(await servico.obterMedico(req.params.id));

exports.horariosDoMedico = async (req, res) =>
  res.json(await servico.horariosDoDia(req.params.id, req.query.data));
