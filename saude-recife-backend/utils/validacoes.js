const ErroHttp = require('./ErroHttp');

function lerIdade(valor) {
  if (valor === undefined || valor === null || valor === '') return undefined;
  const idade = Number(valor);
  if (!Number.isInteger(idade) || idade < 0 || idade > 120) {
    throw new ErroHttp(400, 'Idade inválida.');
  }
  return idade;
}

function lerTemperatura(valor) {
  if (valor === undefined || valor === null || valor === '') return undefined;
  const temperatura = Number(String(valor).replace(',', '.'));
  if (Number.isNaN(temperatura) || temperatura < 30 || temperatura > 45) {
    throw new ErroHttp(400, 'Temperatura inválida. Use um valor entre 30 e 45.');
  }
  return temperatura;
}

module.exports = { lerIdade, lerTemperatura };
