const servico = require('../servicos/servicoUsuario');

exports.obter = async (req, res) => res.json(await servico.obter(req.usuario.id));
exports.atualizar = async (req, res) => res.json(await servico.atualizar(req.usuario.id, req.body));
