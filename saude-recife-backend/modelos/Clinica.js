const mongoose = require('mongoose');

const clinicaSchema = new mongoose.Schema({
  nome: { type: String, required: true, trim: true },
  endereco: { type: String, required: true, trim: true },
  telefone: { type: String, trim: true },
  especialidades: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Especialidade' }],
});

module.exports = mongoose.model('Clinica', clinicaSchema);
