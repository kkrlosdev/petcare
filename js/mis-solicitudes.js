const filtrosEstado = document.querySelectorAll("[data-filter]");
const listaSolicitudes = document.querySelector("#solicitudes");
const plantillaSolicitud = document.querySelector("#tarjeta-solicitud");
const mensajeVacio = document.querySelector("#sin-solicitudes");

const etiquetasEstado = {
    pending: "Pendiente",
    accepted: "Aceptada",
    rejected: "Rechazada",
};

let registros;
try {
    registros = recuperarSolicitudes();
    if (registros.length === 0) {
        mensajeVacio.textContent = "Aún no tienes solicitudes registradas.";
    }
} catch {
    registros = [];
    mensajeVacio.textContent = "No se pudo leer el historial en este navegador.";
}

const solicitudes = registros.map((solicitud) => {
    const tarjeta = plantillaSolicitud.content.firstElementChild.cloneNode(true);
    tarjeta.dataset.status = solicitud.estado;
    tarjeta.querySelector("h3").textContent = solicitud.proveedor ?? solicitud.servicio;
    if (solicitud.proveedor) {
        const servicio = tarjeta.querySelector("[data-servicio]");
        servicio.textContent = solicitud.servicio;
        servicio.hidden = false;
    }
    const nota = tarjeta.querySelector("[data-nota]");
    nota.textContent = solicitud.nota;
    nota.hidden = !solicitud.nota;

    const [anio, mes, dia] = solicitud.fecha.split("-");
    tarjeta.querySelector("[data-mascota]").textContent = solicitud.mascota;
    tarjeta.querySelector("[data-fecha-hora]").textContent = `${dia}/${mes}/${anio} · ${solicitud.hora}`;
    const estado = tarjeta.querySelector(".status");
    estado.classList.add(`status--${solicitud.estado}`);
    estado.textContent = etiquetasEstado[solicitud.estado];

    listaSolicitudes.append(tarjeta);
    return tarjeta;
});

mensajeVacio.hidden = solicitudes.length > 0;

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
