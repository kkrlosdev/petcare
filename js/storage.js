const claveSolicitudes = "petcare.solicitudes";

function recuperarSolicitudes() {
    return JSON.parse(localStorage.getItem(claveSolicitudes) ?? "[]");
}

function guardarSolicitud(solicitud) {
    const solicitudes = recuperarSolicitudes();
    solicitudes.unshift(solicitud);
    localStorage.setItem(claveSolicitudes, JSON.stringify(solicitudes));
}
