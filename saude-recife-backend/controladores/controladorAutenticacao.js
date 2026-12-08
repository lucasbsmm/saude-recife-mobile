const servico = require('../servicos/servicoAutenticacao');

exports.cadastrar = async (req, res) => res.status(201).json(await servico.cadastrar(req.body));
exports.entrar = async (req, res) => res.json(await servico.entrar(req.body));
