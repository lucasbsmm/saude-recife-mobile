const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema(
  {
    nome: { type: String, required: true, trim: true },
    cpf: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    senha: { type: String, required: true, select: false },
    idade: { type: Number, min: 0, max: 120 },
    telefone: { type: String, trim: true },
    perfil: { type: String, enum: ['paciente', 'admin'], default: 'paciente' },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        delete ret.senha;
        delete ret.__v;
        return ret;
      },
    },
  }
);

module.exports = mongoose.model('Usuario', usuarioSchema);
