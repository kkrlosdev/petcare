const filtrosEstado = document.querySelectorAll("[data-filter]");
const solicitudes = document.querySelectorAll("#solicitudes [data-status]");
const mensajeVacio = document.querySelector("#sin-solicitudes");

filtrosEstado.forEach((filtro) => {
    filtro.addEventListener("click", (evento) => {
        evento.preventDefault();
        const estadoSeleccionado = filtro.dataset.filter;
        let visibles = 0;

        filtrosEstado.forEach((opcion) => {
            const activo = opcion === filtro;
            opcion.classList.toggle("active", activo);
            opcion.setAttribute("aria-pressed", String(activo));
        });

        solicitudes.forEach((solicitud) => {
            const mostrar = estadoSeleccionado === "all" || solicitud.dataset.status === estadoSeleccionado;
            solicitud.hidden = !mostrar;
            if (mostrar) visibles += 1;
        });

        mensajeVacio.hidden = visibles > 0;
    });
});
