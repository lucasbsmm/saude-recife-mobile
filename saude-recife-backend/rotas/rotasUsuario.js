const roteador = require('express').Router();
const controlador = require('../controladores/controladorUsuario');
const { autenticar } = require('../middlewares/autenticacao');
const capturar = require('../utils/capturarErros');

roteador.get('/eu', autenticar, capturar(controlador.obter));
roteador.put('/eu', autenticar, capturar(controlador.atualizar));

module.exports = roteador;
