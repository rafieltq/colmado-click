const formularioContacto = document.getElementById("formulario-contacto");

if (formularioContacto) {
  formularioContacto.addEventListener("submit", (evento) => {
    evento.preventDefault();
    console.log("Envío del formulario detectado.");
  });
}
