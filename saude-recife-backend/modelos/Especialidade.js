const mongoose = require('mongoose');

const especialidadeSchema = new mongoose.Schema({
  nome: { type: String, required: true, unique: true, trim: true },
  descricao: { type: String, trim: true },
});

module.exports = mongoose.model('Especialidade', especialidadeSchema);
