# PetCare — Maqueta visual HTML, CSS y JavaScript

Maqueta académica estática del MVP de **PetCare**, basada en la identidad y wireframes construidos en Figma.

## Abrir

1. Descomprime `petcare.zip`.
2. Abre `index.html` en un navegador moderno. No necesita servidor, instalación, compilación ni dependencias JavaScript.
3. Navega mediante los enlaces a las páginas dentro de `pages/`.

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
│   ├── servicios.js
│   ├── mis-solicitudes.js
│   └── solicitud.js
├── assets/
│   ├── hero-pets.svg
│   ├── service-vet.svg
│   ├── service-groom.svg
│   └── service-walk.svg
└── README.md
```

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
| RF-05: enviar solicitud | `solicitud.html` (fecha mínima: hoy, según la fecha local del navegador) |
| RF-06: estado inicial Pendiente | `solicitud.html`, `mis-solicitudes.html` |
| RF-07: aceptar/rechazar como proveedor | `proveedor.html` (controles ilustrativos) |
| RF-08: historial y estados | `mis-solicitudes.html` (filtrado por estado) |
| RF-09: moderación | Mencionada como regla en `editar-servicio.html`; **no se ha diseñado una pantalla de administración**. |

## Alcance técnico y limitaciones

- Maqueta con JavaScript vanilla, sin backend, persistencia ni autenticación. Los filtros actúan sobre los datos de ejemplo y el campo de fecha establece el día actual como mínimo.
- Los controles de formulario no guardan información; los enlaces identificados como “demostración” llevan a pantallas con datos predefinidos.
- No se manejan pagos, reseñas, GPS en vivo, historiales médicos ni sincronización de calendarios.
- El contenido de establecimientos, fechas, mascotas y solicitudes es **ficticio**.
- Las pantallas son responsive a anchos móviles, pero se requiere evaluación de accesibilidad y pruebas manuales antes de declarar conformidad WCAG 2.2 AA.
- No se realizaron pruebas de usabilidad reales como parte de esta maqueta: cualquier iteración descrita en el documento académico debe diferenciarse de resultados observados.

## Referencia Figma

[PetCare — Identidad visual, UIKit y wireframes](https://www.figma.com/design/keGCOrGQcU0b1EUvRFGeXA)

Este código es la interpretación estática de la propuesta. La implementación HTML/CSS se refinó respecto a los wireframes; las mejoras no están sincronizadas automáticamente con el archivo de Figma.
