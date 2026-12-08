const ErroHttp = require('../utils/ErroHttp');

function rotaNaoEncontrada(req, res, next) {
  next(new ErroHttp(404, 'Rota não encontrada.'));
}

function tratarErros(erro, req, res, next) {
  let status = erro.status || 500;
  let mensagem = erro.message;

  if (erro.name === 'ValidationError') {
    status = 400;
    mensagem = Object.values(erro.errors).map((e) => e.message).join(' ');
  } else if (erro.name === 'CastError') {
    status = 400;
    mensagem = 'Identificador inválido.';
  } else if (erro.code === 11000) {
    status = 409;
    mensagem = 'Já existe um cadastro com esses dados.';
  } else if (erro.type === 'entity.parse.failed') {
    status = 400;
    mensagem = 'JSON inválido.';
  }

  if (status >= 500) {
    console.error(erro);
    mensagem = 'Erro interno do servidor.';
  }

  res.status(status).json({ mensagem });
}

module.exports = { rotaNaoEncontrada, tratarErros };
