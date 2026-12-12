const formulario = document.querySelector("#form-solicitud");
const campoMascota = document.querySelector("#mascota");
const campoFecha = document.querySelector("#fecha");
const campoHora = document.querySelector("#hora");
const campoNota = document.querySelector("#nota");
const mensajeError = document.querySelector("#error-solicitud");

function actualizarFechaMinima() {
    const hoy = new Date();
    campoFecha.min = new Date(hoy.getTime() - hoy.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

const seleccion = obtenerServicioSeleccionado();

if (!seleccion) {
    window.location.replace("../index.html#servicios");
} else {
    const enlaceFicha = document.querySelector("#enlace-ficha");
    enlaceFicha.textContent = seleccion.nombre;
    enlaceFicha.search = window.location.search;
    document.querySelector("#resumen-proveedor").textContent = seleccion.nombre;
    document.querySelector("#resumen-descripcion").textContent = seleccion.resumen;
    document.querySelector("#resumen-servicio").textContent = `${seleccion.categoria} · ${seleccion.servicio}`;
    document.querySelector("#resumen-zona").textContent = `Barranquilla · ${seleccion.zona}`;

    actualizarFechaMinima();

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        actualizarFechaMinima();
        if (!formulario.reportValidity()) return;

        try {
            guardarSolicitud({
                id: crypto.randomUUID(),
                proveedor: seleccion.nombre,
                servicio: seleccion.servicio,
                mascota: campoMascota.value,
                fecha: campoFecha.value,
                hora: campoHora.value,
                nota: campoNota.value,
                estado: "pending",
            });
        } catch {
            mensajeError.textContent = "No se pudo guardar la solicitud en este navegador.";
            return;
        }

        window.location.assign("mis-solicitudes.html");
    });
}
