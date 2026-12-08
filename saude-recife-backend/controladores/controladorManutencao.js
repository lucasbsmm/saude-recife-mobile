const servico = require('../servicos/servicoManutencao');

exports.criarEspecialidade = async (req, res) =>
  res.status(201).json(await servico.criarEspecialidade(req.body));

exports.criarClinica = async (req, res) =>
  res.status(201).json(await servico.criarClinica(req.body));

exports.atualizarClinica = async (req, res) =>
  res.json(await servico.atualizarClinica(req.params.id, req.body));

exports.removerClinica = async (req, res) => {
  await servico.removerClinica(req.params.id);
  res.status(204).end();
};

exports.criarMedico = async (req, res) =>
  res.status(201).json(await servico.criarMedico(req.body));

exports.atualizarMedico = async (req, res) =>
  res.json(await servico.atualizarMedico(req.params.id, req.body));

exports.removerMedico = async (req, res) => {
  await servico.removerMedico(req.params.id);
  res.status(204).end();
};
