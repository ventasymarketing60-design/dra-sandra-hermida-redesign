# Propuesta de rediseño · Dra. Sandra Hermida

> **Aviso importante:** se trata de una **propuesta conceptual de diseño y frontend**, no de la web oficial de la clínica. Se ha desarrollado en una carpeta independiente sin modificar el proyecto original.

## Estructura

```text
index.html              · 11 secciones, SEO básico, datos estructurados, navegación y WhatsApp flotante
assets/css/main.css     · sistema de diseño cálido, composiciones editoriales, animaciones y responsive
assets/js/main.js       · revelados progresivos, parallax, filtros, menú móvil y formulario a WhatsApp
assets/img/             · imágenes optimizadas en WebP (hero, doctora, equipo y editorial)
```

## Fuentes de contenido

- **Servicios, precios, equipo y datos de contacto:** reproducidos de `doctorasandrahermida.com` (inicio, `/sobre-nosotros/`, `/contacto/` y `/precios/`), consultados para esta propuesta. No se han inventado procedimientos ni tarifas.
- **Opiniones:** cuatro reseñas literales publicadas en Google y reproducidas en la web oficial de la clínica (María José Pérez Bravo, Pilar Anoz, Thalia Pi Perez y Susa Hristiva), con enlace a la valoración global `https://share.google/kBkV3AVh8rvNfn5BF`. No se han redactado testimonios nuevos.
- **Resultados:** no se incrustan fotografías de pacientes. El bloque enlaza a las galerías oficiales publicadas y deja constancia de que cualquier caso futuro requiere autorización expresa.

## Origen y licencias de las imágenes

| Archivo | Origen | Licencia / uso |
| --- | --- | --- |
| `logo.webp`, `dra-sandra.webp`, `equipo/*`, `editorial/{armonizacion-facial,labios,hifu,neuroskin,capilar,contacto,resultados-ambiente}.webp` | Imágenes publicadas por la propia clínica en `doctorasandrahermida.com` | Material propio de la clínica; requiere autorización de la clínica para publicación definitiva |
| `hero-beauty.webp` | Unsplash, `photo-1616394584738-fc6e612e71b9`, *Beauty Center*, de engin akyurt | Unsplash License (uso comercial permitido, sin atribución obligatoria) |
| `og-image.jpg` | Recorte 1200×630 derivado de `hero-beauty.webp` para Open Graph / Twitter Card | Misma licencia que el origen |
| `editorial/filosofia.webp` | StockSnap, código `JF6DZWDDO3` (vía Openverse) | CC0 |
| `editorial/capilar-ambiente.webp` | StockSnap, código `PBIACLTCLJ` (vía Openverse) | CC0 |

Todas las imágenes se han convertido a WebP y se sirven con `loading="lazy"` (excepto el hero, con `fetchpriority="high"`) y dimensiones declaradas.

## Contacto integrado

- WhatsApp: `https://wa.me/34613648547` (botón flotante verde, botones de reserva y formulario que abre el mensaje en WhatsApp).
- Teléfono: `tel:+34613648547` · Correo: `drsandrahermida@gmail.com`
- Dirección: Calle del General Díaz Porlier, 9, Barrio de Salamanca, 28001 Madrid.

## Nota de verificación

El contenido textual y los enlaces se contrastaron con la web oficial. El contenido visual de las fotografías no pudo revisarse de forma humana en este entorno, por lo que se recomienda una revisión visual final antes de aprobar la publicación, especialmente de las imágenes de stock CC0 y de `resultados-ambiente.webp`.
