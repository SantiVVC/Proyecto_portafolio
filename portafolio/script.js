// Menú hamburguesa
const hamburguesa = document.getElementById("hamburguesa");
const navLinks = document.getElementById("navLinks");

hamburguesa.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});



const form = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const mensaje = document.getElementById("mensaje");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  
  if (nombre.value.trim() === "") {
    alert("Por favor, ingresa tu nombre.");
    return;
  }
  if (!validarEmail(email.value)) {
    alert("Por favor, ingresa un email válido.");
    return;
  }
  if (mensaje.value.trim() === "") {
    alert("Por favor, ingresa un mensaje.");
    return;
  }
  
  alert("Mensaje enviado con éxito.");
  form.reset();
});

function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}