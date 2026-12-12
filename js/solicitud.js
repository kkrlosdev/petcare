const campoFecha = document.querySelector("#fecha");
const hoy = new Date();
const fechaLocal = new Date(hoy.getTime() - hoy.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
campoFecha.min = fechaLocal;
