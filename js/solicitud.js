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

actualizarFechaMinima();

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    actualizarFechaMinima();
    if (!formulario.reportValidity()) return;

    try {
        guardarSolicitud({
            id: crypto.randomUUID(),
            servicio: "Clínica Huellas",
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
