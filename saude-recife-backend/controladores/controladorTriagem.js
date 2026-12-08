const servico = require('../servicos/servicoTriagem');

exports.listarSintomas = async (req, res) => res.json(servico.listarSintomas());
exports.criar = async (req, res) => res.status(201).json(await servico.criar(req.usuario.id, req.body));
exports.listar = async (req, res) => res.json(await servico.listar(req.usuario.id));
exports.obter = async (req, res) => res.json(await servico.obter(req.params.id, req.usuario.id));
