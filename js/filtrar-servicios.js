// Anaury: coincideServicio(nombre, busqueda).

function coincideServicio(nombre, busqueda) {
  const textoBuscado = (busqueda || "").trim().toLowerCase();

  if (textoBuscado === "") {
    return true;
  }

  const tituloServicio = (nombre || "").trim().toLowerCase();
  return tituloServicio.includes(textoBuscado);
}