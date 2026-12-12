const ficha = obtenerServicioSeleccionado();

if (!ficha) {
    window.location.replace("../index.html#servicios");
} else {
    document.title = `${ficha.nombre} · PetCare`;
    document.querySelectorAll("[data-ficha]").forEach((elemento) => {
        elemento.textContent = ficha[elemento.dataset.ficha];
    });

    const imagen = document.querySelector(".detail-cover img");
    imagen.src = `../assets/${ficha.imagen}`;
    imagen.alt = `Ilustración de ${ficha.servicio.toLowerCase()}`;
    document.querySelector("#enlace-solicitud").search = window.location.search;
}
