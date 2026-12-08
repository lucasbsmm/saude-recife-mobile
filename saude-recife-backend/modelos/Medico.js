const mongoose = require('mongoose');

const medicoSchema = new mongoose.Schema({
  nome: { type: String, required: true, trim: true },
  crm: { type: String, required: true, trim: true },
  especialidade: { type: mongoose.Schema.Types.ObjectId, ref: 'Especialidade', required: true },
  clinica: { type: mongoose.Schema.Types.ObjectId, ref: 'Clinica', required: true },
  foto: { type: String },
  avaliacaoMedia: { type: Number, default: 0 },
  totalAvaliacoes: { type: Number, default: 0 },
  // diaSemana: 0 = domingo ... 6 = sabado
  agenda: [
    {
      _id: false,
      diaSemana: { type: Number, min: 0, max: 6, required: true },
      horarios: [{ type: String }],
    },
  ],
});

module.exports = mongoose.model('Medico', medicoSchema);
