const mongoose = require('mongoose');

async function conectarBanco() {
  try {
    await mongoose.connect(process.env.URI_MONGO);
    console.log('MongoDB conectado');
  } catch (erro) {
    console.error('Erro ao conectar no MongoDB:', erro.message);
    process.exit(1);
  }
}

module.exports = conectarBanco;
