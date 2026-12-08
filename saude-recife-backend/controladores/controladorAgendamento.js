const servico = require('../servicos/servicoAgendamento');

exports.listar = async (req, res) => res.json(await servico.listar(req.usuario.id, req.query.tipo));
exports.criar = async (req, res) => res.status(201).json(await servico.criar(req.usuario.id, req.body));
exports.cancelar = async (req, res) => res.json(await servico.cancelar(req.params.id, req.usuario.id));
exports.reagendar = async (req, res) =>
  res.json(await servico.reagendar(req.params.id, req.usuario.id, req.body));
