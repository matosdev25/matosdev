# MatosDev — nueva base visual

## Alcance

Home en inglés: Navbar, Hero y solo la introducción de Currently Building.
La nueva dirección solicitada (oscura, Geist Sans y Geist Mono) sustituye las
reglas visuales anteriores de AGENTS.md para esta implementación.

## Arquitectura

- `app/layout.tsx`: fuentes, metadata, navegación global y enlace para saltar al contenido.
- `app/page.tsx`: composición de Home.
- `app/globals.css`: tokens, componentes y estilos responsive, movimiento CSS y reduced motion.
- `components/layout/`: Container, Section, Grid y Navbar.
- `components/ui/`: Button, ButtonLink, Badge y StatusIndicator.
- `components/system/SystemLabel.tsx`: tipografía para metadata.
- `components/home/`: Hero y CurrentlyBuildingIntro.
- `data/site.ts`: navegación pendiente y destinos de contacto centralizados.

Server Components en toda la nueva base. El desplegable móvil utiliza details/summary,
sin JavaScript de aplicación ni librerías de animación. Grid de 12/6/4 columnas;
contenedor de 1440px y token de 1600px para experiencias futuras.

## Archivos conservados

Next.js, TypeScript, PostCSS, dependencias de runtime y configuración Vercel.
La redirección de pago `/yappy` permanece intacta. Todos los assets existentes,
logos y fuentes locales se conservan sin reemplazos. `data/home-content.ts`
mantiene la información real de proyectos y contacto, sin importarse desde Home.
Metadata adaptada al idioma actual; se conserva el dominio y se añade canonical/OG.
Se retiran alternates ES/EN porque ahora no existen dos versiones traducidas.

## Interfaz retirada

Se retiraron de components los antiguos HomePage, ComingSoonPage,
ProductsLabSection, WorkArchiveSection y ThinkingConsole. Sus contenidos locales
completos están en `legacy/components/*.archive`. También se conservó un snapshot
de estilos, layout, páginas, Tailwind y middleware anteriores antes de reemplazarlos.
Las extensiones `.archive` los excluyen de compilación y del escaneo de Tailwind.

`middleware.ts` se retiró: únicamente transmitía el pathname al layout para elegir
idioma y ya no tiene consumidor. Esto permite generar Home estáticamente.
Las tres URLs anteriores `/en`, `/WORK-ARCHIVE` y `/coming-soon` conservan entrypoints
con redirecciones temporales a Home. No se construyó una nueva página Work.

## Pendientes deliberados

- Revisar visualmente Hero y Navbar antes de desarrollar más secciones.
- Work, Services, Studio, Lab y Resources están deshabilitados semánticamente;
  View Work incluye un aviso visible Coming soon. No se enlazan rutas inexistentes.
- Start Project abre el correo real existente. Book a call solicita la llamada
  por correo: falta definir un proveedor/URL de reservas y los flujos dedicados.
- No se implementaron checkout, internacionalización ni plataforma de clientes.
- La revisión de responsive es de código hasta realizar la revisión en navegador.
- Las fuentes next/font/google necesitan acceso a Google durante el build.
- El repositorio ya contenía cambios locales, archivos AppleDouble `._*` y assets
  borrados antes de esta tarea; no se restauraron ni limpiaron indiscriminadamente.
- AGENTS.md todavía documenta la identidad antigua; debe actualizarse cuando se
  apruebe esta dirección visual.
- `npm audit` reportó 6 paquetes vulnerables: Next.js (critical), PostCSS, sharp,
  browserslist y nanoid (high), baseline-browser-mapping (moderate). Queda pendiente
  una actualización de mantenimiento del stack existente, fuera de la reconstrucción visual.
  ESLint 9 también avisa fin de soporte; se mantuvo esta versión por compatibilidad
  con eslint-config-next 15.5.19 y el Next.js instalado.

## Verificación

`npm run lint`, `npm run typecheck`, `npm run build`.
ESLint se configura explícitamente porque el proyecto tenía `next lint` sin
configuración ni dependencias. Nuevas dependencias solo de desarrollo: eslint,
eslint-config-next y @eslint/eslintrc. No se añadió ninguna dependencia de runtime.

Resultados de esta tarea:

- Lint: correcto, sin warnings ni errores.
- TypeScript: correcto.
- Build: bloqueado por el entorno de archivos Windows. Webpack recibe EISDIR al
  ejecutar readlink sobre `node_modules/next/dist/pages/_app.js`. Se reprodujo con
  una salida limpia independiente y se confirmó que readlink también devuelve
  EISDIR para el archivo regular `package.json`. No se modificó Webpack para ocultar
  este problema. La configuración Next.js original queda intacta.
- No se ejecutaron screenshots ni se afirma validación visual en navegador.

Archivos modificados: app/layout.tsx, app/page.tsx, app/globals.css,
app/en/page.tsx, app/WORK-ARCHIVE/page.tsx, app/coming-soon/page.tsx,
tailwind.config.ts, package.json, package-lock.json y .gitignore.
Archivos nuevos: los componentes de la arquitectura anterior, data/site.ts,
eslint.config.mjs, este documento y los snapshots/documentación en legacy/.
