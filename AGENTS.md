# MATOSDEV — Engineering Rules

## Token Efficiency

- Priorizar el mínimo consumo de tokens sin sacrificar calidad.
- Inspeccionar únicamente archivos relevantes.
- Utilizar búsquedas específicas antes de leer archivos completos.
- Evitar lecturas, auditorías y validaciones redundantes.
- No generar documentación innecesaria.
- No incluir código completo en las respuestas.
- Resolver tareas directamente, sin narrar cada acción.

## Development

- Mantener Next.js, React, TypeScript y Tailwind CSS.
- Reutilizar componentes y dependencias existentes.
- Preferir soluciones nativas, simples y eficientes.
- Evitar sobreingeniería y refactorizaciones fuera del alcance.
- No instalar dependencias sin justificación técnica.
- No modificar funcionalidades aprobadas innecesariamente.

## Design

- Preservar la identidad visual de MatosDev.
- Mantener el diseño responsive aprobado.
- No sustituir recursos gráficos oficiales.
- Mantener la temática navideña desacoplada de la estructura permanente.

## Performance

- Priorizar la experiencia móvil.
- Minimizar JavaScript en el cliente.
- Optimizar imágenes, fuentes y animaciones.
- Realizar cambios basados en métricas, no suposiciones.

## Validation

- Ejecutar únicamente las pruebas relevantes.
- No repetir validaciones exitosas sin cambios que lo justifiquen.
- Corregir errores introducidos por la tarea.
- No desplegar sin autorización explícita.

## Communication

- Responder en español.
- Ser breve y directo.
- Reportar únicamente cambios, resultados y bloqueos.
- Utilizar un máximo de 150 palabras en los informes finales, salvo que la tarea requiera más detalle.

# MatosDev.xyz — Repository Instructions

## Project
MatosDev.xyz is the main website and digital platform of MatosDev, a creative development studio established in January 2026.
This is a growing multi-page website, not a landing page: Work, Services, Studio, Lab, Resources, Start Project, Booking, Checkout and future client functionality.

## Stack
- Next.js 15 App Router, TypeScript, Vercel.
- Server Components by default; Client Components only for interaction.
- Existing Tailwind and CSS tokens; no unnecessary production dependencies.

## Working style
- Inspect the existing implementation; make the smallest coherent change.
- Stay within scope. Do not refactor unrelated files or develop extra sections.
- Reuse existing components, utilities and tokens.
- Prefer CSS and native browser features for simple interactions.
- Never invent brand/client assets or project information.
- Founding year: 2026 (EST. 2026 or EST. JAN 2026).

## Context efficiency
- Read only task-relevant files. Prefer targeted rg/import searches.
- Avoid lockfiles, generated output, .next, build artifacts and large assets unless needed.
- Do not reread understood files unless changed, or rewrite files for small edits.
- Keep progress updates brief. Final: changed files, important decisions, validation.
- Stop when the requested task is complete.

## Design system
Street Culture × Creative Development × Premium Software UI.
Function first; controlled chaos; digital native; different, not difficult; motion has meaning.
- Geist Sans; Geist Mono for metadata, system labels and code.
- Signature Night: background #050505; surfaces #0B0B0B/#111111/#181818;
  foreground #F5F5F5; muted #989898; subtle #656565; white border at 10%.
- Red #FF3131 (hover #FF4A4A) is an accent, never a dominant background.
- Success #49D17D; warning #FFB84D. Theme-specific adjustments are allowed for contrast.
- Avoid generic SaaS visuals, excessive neon/glow, particles, needless cards,
  giant gradients, clutter and generic stock assets.
- Preserve approved composition and assets unless the task changes them.

## Responsive and accessibility
- Desktop 12 columns, tablet 6, mobile 4.
- Recompose mobile; no horizontal overflow.
- Semantic HTML, visible focus, keyboard support, touch targets around 44px.
- Essential interactions cannot depend on hover.
- Respect prefers-reduced-motion and usable contrast in both themes.

## Internationalization
- Spanish es and English en, with /es and /en locale-prefixed public routes.
- i18n/config.ts owns locale validation, paths and initial language resolution.
- app/(entry)/ redirects / using explicit cookie preference, then browser language.
- messages/ contains typed dictionaries. Reusable components receive translated copy.
- app/layout.tsx owns the only html/body document; middleware.ts supplies its validated route locale.
- app/[locale]/ owns localized content and pages; every new public page supports both locales.
- i18n/metadata.ts generates localized canonical and alternate URLs.
- Language switching preserves the current route and explicit preference.

## Themes
- light and night via html data-theme and semantic CSS tokens in app/globals.css.
- Use --background, --foreground, surface, border and effect tokens; avoid hardcoded night colors.
- Night is the signature presentation; Light is intentional, warm/editorial and fully usable.
- lib/theme.ts owns the pre-paint script and preference cookie.
- ThemeSwitcher persists explicit choice; first visit follows prefers-color-scheme.
- Do not scatter theme ternaries through components.

## Validation
- Run relevant checks for meaningful changes: npm run lint, npm run typecheck,
  and npm run build when appropriate.
- Verify locale/theme combinations and responsive behavior for UI changes.
- Fix errors caused by the task; leave unrelated legacy issues alone unless blocking.
- Report environmental blockers accurately; never claim checks passed without evidence.
- legacy/ is an inactive snapshot, not application source.
