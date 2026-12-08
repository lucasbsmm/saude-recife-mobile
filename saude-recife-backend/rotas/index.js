const roteador = require('express').Router();

roteador.use('/auth', require('./rotasAutenticacao'));
roteador.use('/usuarios', require('./rotasUsuario'));
roteador.use('/triagem', require('./rotasTriagem'));
roteador.use('/agendamentos', require('./rotasAgendamento'));
roteador.use('/', require('./rotasCatalogo'));

module.exports = roteador;
