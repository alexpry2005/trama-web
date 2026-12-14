import { filtrar, calcularTotal } from "./logica.js";
import { leerCarrito, guardarCarrito } from "./storage.js";
import { urlWhatsApp } from "./config.js";

const $ = id => document.getElementById(id);
const pesos = n => "$" + n.toLocaleString("es-AR");
let productos = [];
let carrito = leerCarrito();

function mostrarProductos() {
  const lista = filtrar(productos, $("buscar").value, $("categoria").value);
  $("estado").textContent = lista.length ? "" : "No hay prendas con ese filtro. Probá con otra búsqueda.";
  $("productos").innerHTML = lista.map(p => `
    <li class="producto">
      <img src="${p.imagen}" alt="${p.nombre}">
      <h2>${p.nombre}</h2><p>${pesos(p.precio)}</p>
      <button class="btn" data-id="${p.id}">Agregar al carrito</button>
    </li>`).join("");
}

function mostrarCarrito() {
  $("items").innerHTML = carrito.map(i => `
    <li>${i.nombre} x ${i.cantidad}: ${pesos(i.precio * i.cantidad)}
      <button data-id="${i.id}" data-cambio="1" aria-label="Sumar ${i.nombre}">+</button>
      <button data-id="${i.id}" data-cambio="-1" aria-label="Restar ${i.nombre}">−</button>
    </li>`).join("") || "<li>Todavía no agregaste prendas.</li>";
  $("total").textContent = pesos(calcularTotal(carrito));
  $("confirmacion").hidden = true;
}

function cambiar(id, cambio) {
  const item = carrito.find(i => i.id === id);
  if (item) item.cantidad += cambio;
  else carrito.push({ ...productos.find(p => p.id === id), cantidad: 1 });
  carrito = carrito.filter(i => i.cantidad > 0);
  guardarCarrito(carrito);
  mostrarCarrito();
}

$("buscar").addEventListener("input", mostrarProductos);
$("categoria").addEventListener("change", mostrarProductos);
$("productos").addEventListener("click", e => {
  if (e.target.dataset.id) cambiar(Number(e.target.dataset.id), 1);
});
$("items").addEventListener("click", e => {
  const { id, cambio } = e.target.dataset;
  if (id) cambiar(Number(id), Number(cambio));
});
$("pedido").addEventListener("submit", e => {
  e.preventDefault();
  const datos = new FormData(e.target);
  const nombre = datos.get("nombre").trim();
  const direccion = datos.get("direccion").trim();
  if (!carrito.length || nombre.length < 3 || direccion.length < 5) {
    $("estado").textContent = "Agregá al menos una prenda y completá nombre y dirección.";
    $("estado").scrollIntoView();
    return;
  }
  const detalle = carrito.map(i => `- ${i.nombre} x ${i.cantidad}`).join("\n");
  $("enviar").href = urlWhatsApp(`Pedido de ${nombre}\n${detalle}\nTotal: ${pesos(calcularTotal(carrito))}\nEntrega: ${direccion}`);
  $("confirmacion").hidden = false;
});
$("enviar").addEventListener("click", () => {
  setTimeout(() => {
    carrito = [];
    guardarCarrito(carrito);
    mostrarCarrito();
    $("pedido").reset();
    $("estado").textContent = "Se abrió WhatsApp. Enviá el mensaje para completar el pedido.";
    $("estado").scrollIntoView();
  });
});

async function iniciar() {
  mostrarCarrito();
  try {
    const respuesta = await fetch("data/productos.json");
    if (!respuesta.ok) throw new Error(respuesta.status);
    productos = await respuesta.json();
    for (const c of new Set(productos.map(p => p.categoria))) $("categoria").add(new Option(c, c));
    mostrarProductos();
  } catch (error) {
    console.error(error);
    $("estado").textContent = "No se pudo cargar el catálogo. Recargá la página.";
  }
}
iniciar();
