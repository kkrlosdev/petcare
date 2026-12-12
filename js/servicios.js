const filtroCategoria = document.querySelector('#categoria');
const filtroZona = document.querySelector('#zona');
const tarjetasServicio = document.querySelectorAll('#resultados [data-category]');
const mensajeSinResultados = document.querySelector('#sin-resultados');

const filtrarServicios = () => {
    const categoriaSeleccionada = filtroCategoria.value;
    const zonaSeleccionada = filtroZona.value;
    let serviciosVisibles = 0;

    tarjetasServicio.forEach((tarjeta) => {
        const coincideCategoria = categoriaSeleccionada === 'all' || tarjeta.dataset.category === categoriaSeleccionada;
        const coincideZona = zonaSeleccionada === 'all' || tarjeta.dataset.zone === zonaSeleccionada;
        const mostrar = coincideCategoria && coincideZona;
        tarjeta.hidden = !mostrar;
        if (mostrar) serviciosVisibles += 1;
    });

    mensajeSinResultados.hidden = serviciosVisibles > 0;
};

filtroCategoria.addEventListener('change', filtrarServicios);
filtroZona.addEventListener('change', filtrarServicios);
