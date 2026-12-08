const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../modelos/Usuario');
const ErroHttp = require('../utils/ErroHttp');
const { cpfValido } = require('../utils/cpf');
const { lerIdade } = require('../utils/validacoes');

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function gerarToken(usuario) {
  return jwt.sign({ id: usuario._id, perfil: usuario.perfil }, process.env.CHAVE_JWT, {
    expiresIn: process.env.JWT_EXPIRA_EM || '7d',
  });
}

async function cadastrar({ nome, cpf, email, senha, idade, telefone }) {
  const cpfLimpo = String(cpf || '').replace(/\D/g, '');
  const emailLimpo = String(email || '').toLowerCase().trim();

  if (!nome || nome.trim().length < 3) throw new ErroHttp(400, 'Informe seu nome completo.');
  if (!cpfValido(cpfLimpo)) throw new ErroHttp(400, 'CPF inválido.');
  if (!REGEX_EMAIL.test(emailLimpo)) throw new ErroHttp(400, 'E-mail inválido.');
  if (!senha || senha.length < 6) throw new ErroHttp(400, 'A senha precisa ter pelo menos 6 caracteres.');

  const jaExiste = await Usuario.findOne({ $or: [{ cpf: cpfLimpo }, { email: emailLimpo }] });
  if (jaExiste) throw new ErroHttp(409, 'Já existe uma conta com esse CPF ou e-mail.');

  const usuario = await Usuario.create({
    nome: nome.trim(),
    cpf: cpfLimpo,
    email: emailLimpo,
    senha: await bcrypt.hash(senha, 10),
    idade: lerIdade(idade),
    telefone,
  });

  return { usuario, token: gerarToken(usuario) };
}

async function entrar({ identificador, senha }) {
  if (!identificador || !senha) throw new ErroHttp(400, 'Informe o CPF ou e-mail e a senha.');

  const filtro = identificador.includes('@')
    ? { email: identificador.toLowerCase().trim() }
    : { cpf: identificador.replace(/\D/g, '') };

  const usuario = await Usuario.findOne(filtro).select('+senha');
  const senhaConfere = usuario && (await bcrypt.compare(senha, usuario.senha));
  if (!senhaConfere) throw new ErroHttp(401, 'CPF/e-mail ou senha incorretos.');

  return { usuario, token: gerarToken(usuario) };
}

module.exports = { cadastrar, entrar };
