const roteador = require('express').Router();
const controlador = require('../controladores/controladorTriagem');
const { autenticar } = require('../middlewares/autenticacao');
const capturar = require('../utils/capturarErros');

roteador.use(autenticar);

roteador.get('/sintomas', capturar(controlador.listarSintomas));
roteador.get('/', capturar(controlador.listar));
roteador.post('/', capturar(controlador.criar));
roteador.get('/:id', capturar(controlador.obter));

module.exports = roteador;
