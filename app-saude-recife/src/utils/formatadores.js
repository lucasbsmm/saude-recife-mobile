const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export function formatarCpf(texto) {
  return texto
    .replace(/\D/g, '')
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

export function formatarDataISO(data) {
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${data.getFullYear()}-${mes}-${dia}`;
}

export function formatarDataBR(iso) {
  const [ano, mes, dia] = iso.split('-');
  return `${dia}/${mes}/${ano}`;
}

export function diaDaSemanaDe(iso) {
  const [ano, mes, dia] = iso.split('-').map(Number);
  return DIAS[new Date(ano, mes - 1, dia).getDay()];
}

export const primeiroNome = (nome = '') => nome.trim().split(' ')[0];

export function proximosDias(quantidade = 14) {
  const hoje = new Date();
  return Array.from({ length: quantidade }, (_, i) => {
    const dia = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + i);
    return {
      data: formatarDataISO(dia),
      diaSemana: DIAS[dia.getDay()],
      numero: dia.getDate(),
      mes: String(dia.getMonth() + 1).padStart(2, '0'),
    };
  });
}
