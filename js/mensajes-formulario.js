// Muestra un mensaje de error junto al campo indicado.
function mostrarError(idCampo, mensaje) {
  var campo = document.getElementById(idCampo);
  var error = document.getElementById('error-' + idCampo);
  if (!campo || !error) return;

  error.textContent = mensaje;
  campo.classList.add('campo-invalido');
  campo.setAttribute('aria-invalid', 'true');
}

// Limpia el error de UN solo campo, sin afectar a los demás.
function limpiarError(idCampo) {
  var campo = document.getElementById(idCampo);
  var error = document.getElementById('error-' + idCampo);
  if (!campo || !error) return;

  error.textContent = '';
  campo.classList.remove('campo-invalido');
  campo.removeAttribute('aria-invalid');
}