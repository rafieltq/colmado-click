// John: esCorreoValido(correo).
function esCorreoValido(correo) {
  if (typeof correo !== "string") return false;
  const patron = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
  return patron.test(correo);
}


function esCorreoValido(correo) {
  if (typeof correo !== "string") return false;
  const limpio = correo.trim();
  const patron = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
  return patron.test(limpio);
}