const CLAVE = "trama-carrito";
export function leerCarrito() {
  try { return JSON.parse(localStorage.getItem(CLAVE)) ?? []; }
  catch (error) { console.error(error); return []; }
}
export function guardarCarrito(items) {
  try { localStorage.setItem(CLAVE, JSON.stringify(items)); }
  catch (error) { console.error(error); }
}
