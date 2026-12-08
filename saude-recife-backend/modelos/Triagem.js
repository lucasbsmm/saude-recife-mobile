const mongoose = require('mongoose');

const triagemSchema = new mongoose.Schema(
  {
    paciente: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
    idadePaciente: { type: Number },
    sintomas: [{ type: String }],
    temperatura: { type: Number },
    observacao: { type: String },
    classificacao: {
      type: String,
      enum: ['baixa', 'moderada', 'prioritario', 'emergencia'],
      required: true,
    },
    resumo: { type: String },
    orientacao: { type: String },
    origem: { type: String, enum: ['ia', 'regras'], default: 'regras' },
    especialidadesRecomendadas: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Especialidade' }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Triagem', triagemSchema);
