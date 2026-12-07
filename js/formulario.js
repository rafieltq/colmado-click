const formularioContacto = document.getElementById("formulario-contacto");

if (formularioContacto) {
  formularioContacto.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const campos = ["nombre", "colmado", "telefono", "correo", "mensaje"];
    const confirmacion = document.getElementById("confirmacion-formulario");
    let valido = true;
    confirmacion.textContent = "";

    campos.forEach((idCampo) => {
      limpiarError(idCampo);
      if (estaVacio(document.getElementById(idCampo).value)) {
        mostrarError(idCampo, "Este campo es obligatorio.");
        valido = false;
      }
    });

    const correo = document.getElementById("correo").value;
    if (!estaVacio(correo) && !esCorreoValido(correo)) {
      mostrarError("correo", "Escribe un correo válido, como nombre@ejemplo.com.");
      valido = false;
    }

    if (valido) {
      confirmacion.textContent = "Datos validados. La solicitud está lista para revisión.";
    }
  });
}
