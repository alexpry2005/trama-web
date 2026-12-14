import test from "node:test";
import assert from "node:assert/strict";
import { filtrar, calcularTotal } from "../js/logica.js";

test("filtra por texto y categoría", () => {
  const datos = [{ nombre: "Remera", categoria: "remeras" }, { nombre: "Jean", categoria: "pantalones" }];
  assert.deepEqual(filtrar(datos, "REM", "remeras"), [datos[0]]);
});
test("calcula el total del carrito", () => {
  assert.equal(calcularTotal([{ precio: 100, cantidad: 2 }, { precio: 50, cantidad: 1 }]), 250);
});
