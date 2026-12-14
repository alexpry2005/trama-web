export function filtrar(productos, texto = "", categoria = "") {
  const t = texto.trim().toLowerCase();
  return productos.filter(p => p.nombre.toLowerCase().includes(t) && (!categoria || p.categoria === categoria));
}
export function calcularTotal(items) {
  return items.reduce((suma, i) => suma + i.precio * i.cantidad, 0);
}
