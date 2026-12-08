const roteador = require('express').Router();
const controlador = require('../controladores/controladorAgendamento');
const { autenticar } = require('../middlewares/autenticacao');
const capturar = require('../utils/capturarErros');

roteador.use(autenticar);

roteador.get('/', capturar(controlador.listar));
roteador.post('/', capturar(controlador.criar));
roteador.patch('/:id/cancelar', capturar(controlador.cancelar));
roteador.patch('/:id/reagendar', capturar(controlador.reagendar));

module.exports = roteador;
