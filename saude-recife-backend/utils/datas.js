const FUSO = 'America/Recife';

// devolve a data e a hora de agora no horario de Recife
function agoraRecife() {
  const texto = new Date().toLocaleString('sv-SE', { timeZone: FUSO }); // 2026-09-21 14:30:00
  return { data: texto.slice(0, 10), hora: texto.slice(11, 16) };
}

function dataValida(data) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data || '')) return false;
  const [ano, mes, dia] = data.split('-').map(Number);
  const teste = new Date(Date.UTC(ano, mes - 1, dia));
  return teste.getUTCFullYear() === ano && teste.getUTCMonth() === mes - 1 && teste.getUTCDate() === dia;
}

function horaValida(hora) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(hora || '');
}

function diaDaSemana(data) {
  const [ano, mes, dia] = data.split('-').map(Number);
  return new Date(Date.UTC(ano, mes - 1, dia)).getUTCDay();
}

function jaPassou(data, hora) {
  const agora = agoraRecife();
  return data < agora.data || (data === agora.data && hora <= agora.hora);
}

module.exports = { agoraRecife, dataValida, horaValida, diaDaSemana, jaPassou };
