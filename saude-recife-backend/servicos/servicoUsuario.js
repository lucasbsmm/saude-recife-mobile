const Usuario = require('../modelos/Usuario');
const ErroHttp = require('../utils/ErroHttp');
const { lerIdade } = require('../utils/validacoes');

async function obter(id) {
  const usuario = await Usuario.findById(id);
  if (!usuario) throw new ErroHttp(404, 'Usuário não encontrado.');
  return usuario;
}

async function atualizar(id, { nome, telefone, idade }) {
  const usuario = await obter(id);

  if (nome !== undefined) {
    if (nome.trim().length < 3) throw new ErroHttp(400, 'Informe seu nome completo.');
    usuario.nome = nome.trim();
  }
  if (telefone !== undefined) usuario.telefone = String(telefone).trim();
  if (idade !== undefined) usuario.idade = lerIdade(idade);

  await usuario.save();
  return usuario;
}

module.exports = { obter, atualizar };
