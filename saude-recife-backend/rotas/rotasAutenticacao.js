const roteador = require('express').Router();
const controlador = require('../controladores/controladorAutenticacao');
const capturar = require('../utils/capturarErros');

roteador.post('/cadastro', capturar(controlador.cadastrar));
roteador.post('/login', capturar(controlador.entrar));

module.exports = roteador;
