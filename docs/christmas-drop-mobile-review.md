# Christmas Drop — auditoría móvil

Fecha: 6 de diciembre de 2026. Alcance exclusivo: composición e interacción de la campaña navideña entre 320 y 768 px. No cambiaron secciones, proyectos, precios, condiciones comerciales, rendimiento general ni SEO.

## Hallazgos y ajustes

| Hallazgo | Ajuste móvil |
| --- | --- |
| Una regla posterior reducía el contenedor del arte del hero; el oso medía solo 140 px a 390 px. | El contenedor ocupa el ancho móvil y el oso mide 227 px a 390 px. Queda 47 px debajo de los CTA; a 768 px se separó del texto. |
| El regalo del CTA final invadía el título y el botón de WhatsApp se recortaba 14 px a 320 px. | El regalo queda abajo a la derecha y detrás del contenido. El botón completo termina en x=277 px a 320 px. |
| El menú mostraba cinco destinos y el selector de idioma tenía zonas de 26 px. | El menú muestra ocho destinos en una cuadrícula de enlaces de 48 px, se cierra con Escape, toque exterior o navegación; los enlaces de idioma tienen al menos 44 px. |
| Los metadatos y algunas zonas de toque eran pequeños. | Se ajustaron tamaños de texto, separación, tarjetas, botones y enlaces de portafolio dentro de los cortes móviles. |
| El parallax de escritorio seguía calculándose en pantallas pequeñas. | Se detiene a 900 px o menos; la nieve y el movimiento del oso son más lentos bajo 700 px. `prefers-reduced-motion` sigue desactivando el movimiento decorativo. |

## Playwright

Se utilizó Playwright Core temporalmente, fuera de las dependencias del proyecto, con Chrome local sobre `next start`.

| Ancho | Desbordamiento horizontal | Imágenes fallidas | Menú: Escape / exterior / enlace | WhatsApp |
| ---: | ---: | ---: | --- | --- |
| 320 px | 0 px | 0 | Correcto | Número correcto; botón final completo |
| 375 px | 0 px | 0 | Correcto | Número correcto |
| 390 px | 0 px | 0 | Correcto | Número correcto |
| 430 px | 0 px | 0 | Correcto | Número correcto |
| 768 px | 0 px | 0 | Correcto | Número correcto |

Los cinco anchos mostraron ocho enlaces de menú, navegación correcta a `#services` y cero errores de consola. En 390 px el parallax del hero no se ejecuta y la nieve usa una duración de 45 s; en escritorio conserva la duración de 30 s y el parallax. La captura de escritorio final conserva 1440 × 7071 px y su composición anterior; no se añadieron reglas fuera de los cortes móviles.

Capturas completas finales: [390 px](../artifacts/christmas-drop/v3/mobile-refined-390.png) y [430 px](../artifacts/christmas-drop/v3/mobile-refined-430.png).

`npm run lint`, `npm run typecheck` y `npm run build` pasaron. No hay script de pruebas automatizadas en el repositorio. No se desplegó a producción.
