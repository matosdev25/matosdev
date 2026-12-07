# Christmas Drop V3 — revisión local

Fecha: 6 de diciembre de 2026. La V3 usa la V2 como base y conserva sus nueve secciones, logo oficial, mascota y proyectos reales. No se desplegó.

## Comparación visual con V2

| Área | V2 | V3 |
| --- | --- | --- |
| Hero | Composición aprobada, estática | Misma composición con parallax independiente de oso, monograma, regalo y decoración; dos planos de nieve y luz ambiental suave. El CTA permanece por encima del arte. |
| Promociones | Tarjetas liquid glass con precios y alcance | Reflejo especular y luz bajo el cursor con menos desenfoque; fecha de finalización visible y semántica. |
| Servicios | Bento con iconos | Mismo Bento, con cuatro piezas tridimensionales construidas con CSS y los iconos existentes. Se ajustó el espacio de lectura en tablet y móvil. |
| Portafolio | Capturas reales y escala al pasar el cursor | Las mismas capturas, ampliación localizada por puntero, profundidad y pista táctil con enlace siempre visible. |
| Proceso | Línea y acordeones nativos | Etapas con más presencia visual y línea que progresa con el desplazamiento, horizontal en escritorio y vertical en móvil. |

Capturas completas: [V2 escritorio](../artifacts/christmas-drop/v2-desktop.png), [V2 móvil](../artifacts/christmas-drop/v2-mobile.png), [V3 escritorio](../artifacts/christmas-drop/v3/desktop.png), [V3 tablet](../artifacts/christmas-drop/v3/tablet.png), [V3 móvil](../artifacts/christmas-drop/v3/mobile.png).

## Validación

- `npm run lint`, `npm run typecheck` y `npm run build`: correctos. No hay script de pruebas automatizadas en `package.json`.
- Chrome con Puppeteer sobre `next start` local: `/es` a 1440, 768, 390 y 320 px; `/en` a 390 px. Ningún error de consola, imagen fallida ni desbordamiento horizontal en esos tamaños.
- FAQ y etapas del proceso abren por clic; FAQ abre con Enter. La línea de proceso progresa de escala 0 a 1 al hacer scroll en escritorio y móvil. `prefers-reduced-motion: reduce` desactiva la nieve y los movimientos decorativos.
- Los 50 enlaces de la página no contienen anclas internas sin destino. Las seis rutas internas únicas probadas respondieron HTTP 200. Los seis proyectos, WhatsApp y tres redes sociales respondieron HTTP 200 en la comprobación local del 6 de diciembre de 2026.
- La fecha de la promoción se presenta con `<time dateTime="2027-01-05">`. Los dos botones de oferta y cuatro enlaces de servicio generan mensajes de WhatsApp distintos.

## Métricas de laboratorio

Chrome local, compilación de producción, caché desactivada para la carga inicial. Una muestra por tamaño; estas cifras no sustituyen datos de usuarios reales.

| Tamaño | FCP | LCP | CLS | Recursos iniciales | Transferencia inicial |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1440 × 900 | 468 ms | 468 ms | 0 | 17 | 809 KiB |
| 390 × 900 | 332 ms | 332 ms | 0 | 16 | 302 KiB |

La ruta principal ocupa 115 kB de JavaScript inicial según `next build`. Las capturas de proyecto WebP pesan entre 28 y 76 KiB cada una y se cargan de forma diferida. Las imágenes con dimensiones declaradas no provocaron desplazamiento de contenido en estas pruebas.

## Pendiente

- INP y Core Web Vitals de campo requieren tráfico real; no se pueden inferir de estas pruebas locales.
- Falta revisión manual en dispositivos físicos. No hay bloqueos funcionales conocidos en los tamaños y navegadores probados.
- La campaña no cambia sola al vencer: hay que seleccionar `MATOSDEV_SEASON=usual` al terminar el 5 de enero de 2027 para retirar precios y temática.
- La publicación en producción queda pendiente de aprobación.
