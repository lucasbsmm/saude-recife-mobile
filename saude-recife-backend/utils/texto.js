// tira acento e deixa minusculo, pra busca funcionar com "clinica" ou "Clínica"
const normalizar = (texto) =>
  String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

function filtrarPorBusca(lista, busca, pegarCampos) {
  const termo = normalizar(busca);
  if (!termo) return lista;
  return lista.filter((item) =>
    pegarCampos(item).filter(Boolean).some((campo) => normalizar(campo).includes(termo))
  );
}

module.exports = { normalizar, filtrarPorBusca };
