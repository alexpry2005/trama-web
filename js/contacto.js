import { urlWhatsApp } from "./config.js";

const form = document.getElementById("contacto");
const estado = document.getElementById("estado");
const aviso = document.getElementById("confirmacion");

form.addEventListener("input", () => { aviso.hidden = true; estado.textContent = ""; });
form.addEventListener("submit", e => {
  e.preventDefault();
  const { nombre, email, mensaje } = Object.fromEntries(new FormData(form));
  if (nombre.trim().length < 3 || mensaje.trim().length < 10) {
    estado.textContent = "El nombre necesita 3 letras y el mensaje 10 caracteres.";
    return;
  }
  document.getElementById("enviar").href = urlWhatsApp(`Consulta de ${nombre} (${email}): ${mensaje}`);
  aviso.hidden = false;
});
