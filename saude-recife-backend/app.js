const express = require('express');
const cors = require('cors');
const rotas = require('./rotas');
const { rotaNaoEncontrada, tratarErros } = require('./middlewares/tratamentoErros');

const app = express();

app.use(cors());
app.use(express.json({ limit: '100kb' }));

app.get('/api/saude', (req, res) => res.json({ situacao: 'ok' }));
app.use('/api', rotas);

app.use(rotaNaoEncontrada);
app.use(tratarErros);

module.exports = app;
