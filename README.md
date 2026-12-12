# PetCare — Maqueta visual HTML, CSS y JavaScript

Prototipo académico del MVP de **PetCare**, basado en la identidad y wireframes construidos en Figma.

## Abrir

1. Desde la raíz del proyecto, inicia el servidor estático de Python.

   ```sh
   python3 -m http.server 8000
   ```

2. Abre `http://localhost:8000` en un navegador moderno.
3. En el catálogo, elige Clínica Huellas, Patitas & Estilo o Rutas con Cola. Revisa su ficha, elige «Enviar solicitud» y completa el formulario para Luna. Al guardar, «Mis solicitudes» muestra el establecimiento y el servicio elegidos.

> Las fuentes **Manrope** e **Inter** se solicitan a Google Fonts. Si no hay conexión, se utilizan fuentes alternativas del sistema. Todos los demás recursos son locales.

## Estructura

```text
petcare/
├── index.html
├── pages/
│   ├── login.html
│   ├── registro.html
│   ├── servicio.html
│   ├── solicitud.html
│   ├── mis-solicitudes.html
│   ├── mis-mascotas.html
│   ├── proveedor.html
│   └── editar-servicio.html
├── css/
│   ├── tokens.css
│   ├── components.css
│   └── styles.css
├── js/
│   ├── catalogo.js
│   ├── servicio.js
│   ├── servicios.js
│   ├── mis-solicitudes.js
│   ├── solicitud.js
│   └── storage.js
├── assets/
│   ├── hero-pets.svg
│   ├── service-vet.svg
│   ├── service-groom.svg
│   └── service-walk.svg
└── README.md
```

## Segunda iteración

- Cada tarjeta abre su propia ficha, con especialidades y procedimientos, modalidad, profesionales, mascotas admitidas, condiciones y duración aproximada.
- La ficha y el formulario comparten el parámetro `servicio` de la URL. Si falta o es inválido, se vuelve al catálogo para elegir un servicio.
- Los nuevos registros conservan el nombre del establecimiento y del servicio. El historial sigue mostrando los registros de la primera iteración con los datos que se guardaron entonces.

## Identidad visual

- **Primario:** verde bosque `#245C50`; profundo `#173F38`.
- **Secundario:** salvia `#A8C8B5` y marfil `#F7F3EA`.
- **Acento:** terracota `#C57C56`.
- **Texto:** grafito `#24332F`; secundario `#66736E`.
- **Tipografía:** Manrope (títulos); Inter (cuerpo y controles).
- **Estados:** Pendiente (ámbar), Aceptada (verde), Rechazada (rojo); cada estado incluye etiqueta textual.
- **Unidad de espaciado:** base 4 px; radios de 8, 12, 20 y 28 px.

Las variables se definen en `css/tokens.css`, los componentes en `css/components.css` y las plantillas/responsive en `css/styles.css`.

## Cobertura de requisitos MVP

| Requisito | Pantalla / representación |
|---|---|
| RF-01: registro y acceso por rol | `registro.html`, `login.html` |
| RF-02: perfiles de mascotas | `mis-mascotas.html` |
| RF-03: publicar/editar servicios | `proveedor.html`, `editar-servicio.html` (vista de edición) |
| RF-04: explorar y filtrar | `index.html` (filtrado por categoría y zona) |
| RF-05: enviar solicitud | `solicitud.html` (validación y guardado local) |
| RF-06: estado inicial Pendiente | `solicitud.html`, `mis-solicitudes.html` |
| RF-07: aceptar/rechazar como proveedor | `proveedor.html` (controles ilustrativos) |
| RF-08: historial y estados | `mis-solicitudes.html` (historial local con las más recientes primero y filtrado por estado) |
| RF-09: moderación | Mencionada como regla en `editar-servicio.html`; **no se ha diseñado una pantalla de administración**. |

## Alcance técnico y limitaciones

- El formulario requiere mascota, fecha y hora. Permite una nota opcional y acepta fechas desde el día actual según la fecha local del navegador.
- Las solicitudes se guardan como JSON en `localStorage` con estado inicial Pendiente. El historial conserva los registros al recargar y los filtra por estado.
- Los datos se mantienen en el mismo navegador, perfil y origen. Si se borra el almacenamiento del sitio, se pierde el historial. Mantén la misma dirección y puerto al volver a abrir el proyecto.
- El proyecto usa HTML, CSS y JavaScript vanilla. La demostración usa a Luna como mascota predefinida y funciona sin backend, cuentas ni envío a proveedores. Los controles del proveedor son ilustrativos.
- No se manejan pagos, reseñas, GPS en vivo, historiales médicos ni sincronización de calendarios.
- Los establecimientos y las mascotas de la demostración son ficticios.
- Las pantallas son responsive a anchos móviles, pero se requiere evaluación de accesibilidad y pruebas manuales antes de declarar conformidad WCAG 2.2 AA.
- La segunda iteración incorpora los hallazgos de las pruebas exploratorias sobre la información de las fichas y la correspondencia entre cada tarjeta y su establecimiento.

## Referencia Figma

[PetCare — Identidad visual, UIKit y wireframes](https://www.figma.com/design/keGCOrGQcU0b1EUvRFGeXA)

Este código es la implementación de la propuesta. La implementación HTML/CSS se refinó respecto a los wireframes; las mejoras no están sincronizadas automáticamente con el archivo de Figma.
