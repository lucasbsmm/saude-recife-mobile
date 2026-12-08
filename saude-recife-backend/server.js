require('dotenv').config();
const app = require('./app');
const conectarBanco = require('./configuracao/banco');

if (!process.env.CHAVE_JWT) {
  console.error('Defina CHAVE_JWT no arquivo .env');
  process.exit(1);
}

const PORTA = process.env.PORT || process.env.PORTA || 3000;

conectarBanco().then(() => {
  app.listen(PORTA, '0.0.0.0', () => {
    console.log(`API rodando na porta ${PORTA}`);
  });
});