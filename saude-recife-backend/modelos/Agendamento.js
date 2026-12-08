const mongoose = require('mongoose');

const agendamentoSchema = new mongoose.Schema(
  {
    paciente: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
    medico: { type: mongoose.Schema.Types.ObjectId, ref: 'Medico', required: true },
    clinica: { type: mongoose.Schema.Types.ObjectId, ref: 'Clinica', required: true },
    triagem: { type: mongoose.Schema.Types.ObjectId, ref: 'Triagem' },
    data: { type: String, required: true }, // AAAA-MM-DD
    horario: { type: String, required: true }, // HH:MM
    situacao: { type: String, enum: ['agendado', 'cancelado', 'concluido'], default: 'agendado' },
  },
  { timestamps: true }
);

agendamentoSchema.index({ medico: 1, data: 1, horario: 1 });
agendamentoSchema.index({ paciente: 1, situacao: 1 });

module.exports = mongoose.model('Agendamento', agendamentoSchema);
