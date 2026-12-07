const campoBuscador = document.getElementById("buscar-servicios");

if (campoBuscador) {
  campoBuscador.addEventListener("input", () => {
    let coincidencias = 0;
    document.querySelectorAll(".servicio").forEach((servicio) => {
      const coincide = coincideServicio(servicio.dataset.nombre, campoBuscador.value);
      servicio.hidden = !coincide;
      if (coincide) coincidencias++;
    });
    document.getElementById("sin-resultados").hidden = coincidencias > 0;
  });
}
