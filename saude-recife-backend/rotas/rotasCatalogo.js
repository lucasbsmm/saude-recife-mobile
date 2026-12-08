const roteador = require('express').Router();
const consulta = require('../controladores/controladorCatalogo');
const manutencao = require('../controladores/controladorManutencao');
const { autenticar, autorizar } = require('../middlewares/autenticacao');
const capturar = require('../utils/capturarErros');

const soAdmin = [autenticar, autorizar('admin')];

// consulta (qualquer usuario logado)
roteador.get('/especialidades', autenticar, capturar(consulta.listarEspecialidades));
roteador.get('/clinicas', autenticar, capturar(consulta.listarClinicas));
roteador.get('/clinicas/:id', autenticar, capturar(consulta.obterClinica));
roteador.get('/medicos', autenticar, capturar(consulta.listarMedicos));
roteador.get('/medicos/:id', autenticar, capturar(consulta.obterMedico));
roteador.get('/medicos/:id/horarios', autenticar, capturar(consulta.horariosDoMedico));

// manutencao (so admin)
roteador.post('/especialidades', ...soAdmin, capturar(manutencao.criarEspecialidade));
roteador.post('/clinicas', ...soAdmin, capturar(manutencao.criarClinica));
roteador.put('/clinicas/:id', ...soAdmin, capturar(manutencao.atualizarClinica));
roteador.delete('/clinicas/:id', ...soAdmin, capturar(manutencao.removerClinica));
roteador.post('/medicos', ...soAdmin, capturar(manutencao.criarMedico));
roteador.put('/medicos/:id', ...soAdmin, capturar(manutencao.atualizarMedico));
roteador.delete('/medicos/:id', ...soAdmin, capturar(manutencao.removerMedico));

module.exports = roteador;
