const jwt = require('jsonwebtoken');
const ErroHttp = require('../utils/ErroHttp');

function autenticar(req, res, next) {
  const cabecalho = req.headers.authorization || '';
  if (!cabecalho.startsWith('Bearer ')) {
    return next(new ErroHttp(401, 'Faça login para continuar.'));
  }

  try {
    const dados = jwt.verify(cabecalho.slice(7), process.env.CHAVE_JWT);
    req.usuario = { id: dados.id, perfil: dados.perfil };
    next();
  } catch {
    next(new ErroHttp(401, 'Sua sessão expirou. Entre novamente.'));
  }
}

function autorizar(...perfis) {
  return (req, res, next) => {
    if (!perfis.includes(req.usuario.perfil)) {
      return next(new ErroHttp(403, 'Você não tem permissão para fazer isso.'));
    }
    next();
  };
}

module.exports = { autenticar, autorizar };
