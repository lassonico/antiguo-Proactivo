# Proactivo Soluciones Financieras — Sitio Web (v1, 2021)

> **Primera versión del sitio web de Proactivo Soluciones Financieras, publicada en 2021.**
> Créditos de libranza para pensionados y empleados públicos.

Sitio corporativo de una sola página (landing page) con formulario de solicitud de
crédito, sección de convenios, testimonios, información institucional y política de
privacidad.

## Tecnologías

- **HTML5** — estructura del sitio (`index.html`, `Politica.html`).
- **CSS3** — estilos en `styles/` y `css/` (incluye hoja responsive).
- **JavaScript (vanilla)** — menú móvil, navegación suave, validación y envío del formulario.
- **Bootstrap 5** — componentes (carrusel, modales, acordeón, formularios).
- **SweetAlert2** — alertas y mensajes de validación.
- **PHP** — backend del formulario (`formulario.php`) que envía la solicitud por correo.
- **Apache / .htaccess** — reescritura de URLs y protección de listado de directorios.

## Estructura del proyecto

```
proyecto/
├── index.html            # Landing page principal
├── Politica.html         # Política de privacidad
├── formulario.php        # Procesamiento del formulario de solicitud (envío por email)
├── .htaccess             # Configuración Apache
├── css/
│   └── customMin.css     # Estilos personalizados / utilidades
├── styles/
│   ├── stilosMin.css     # Estilos principales
│   ├── responsiveMin.css # Estilos responsive (media queries)
│   ├── politica.css      # Estilos de la página de privacidad
│   └── iconsBMin.css     # Iconografía
├── js/
│   ├── nav.js            # Menú móvil y navegación de la landing
│   ├── nav.policita.js   # Menú móvil de la página de privacidad
│   ├── appform.js        # Lógica y validación del formulario
│   ├── warning.js        # Aviso de consola para desarrolladores
│   ├── sweet.js          # SweetAlert2
│   └── bootstrap.min.js  # Bootstrap 5
└── assets/
    └── img/              # Logos, ilustraciones, imágenes de slider y testimonios
```

## Secciones principales

- **Hero** — presentación y llamado a la acción.
- **Presentación** — descripción del servicio.
- **Servicios / Convenios** — carrusel de convenios para pensionados y empleados.
- **Testimonios** — opiniones de clientes.
- **Sobre nosotros** — información institucional (acordeón: misión, visión, etc.).
- **Contacto** — formulario de solicitud de crédito.
- **Footer** — navegación, contacto y redes sociales.

## Requisitos para ejecutar

- Un servidor web con **PHP** (por ejemplo Apache, XAMPP, Laragon o similar).
- El formulario requiere configuración de correo en el servidor para el envío.

> Abrir `index.html` directamente con `file://` permite ver la página, pero el
> formulario **no** funcionará sin PHP.

## Notas de la versión

- **v1 — 2021:** primera versión publicada del sitio web de Proactivo.
- La navegación de la landing usa *scroll suave* y limpia el hash (`#seccion`) de
  la URL para mantenerla limpia.

---

© Proactivo Soluciones Financieras.
