# AGENTS.md - MatosDev Pagina Web

## Contexto del proyecto

Este proyecto es la pagina web oficial de **MatosDev**, un estudio digital con estetica **streetwear / street-tech / editorial / premium**.

La web no debe sentirse como una landing page generica de agencia. Debe sentirse como una marca digital con actitud, similar a una mezcla entre estudio creativo, marca urbana y portafolio premium.

## Identidad visual

La direccion visual es:

* Fondo principal off-white / papel claro.
* Negro como color dominante.
* Rojo MatosDev como acento.
* Estetica streetwear, editorial y tecnica.
* Texturas sutiles tipo papel, grano, stickers, etiquetas, lineas tecnicas, grids suaves y detalles tipo barcode.
* Nada de degradados SaaS genericos.
* Nada de estilos corporativos basicos.
* Nada de apariencia "template".

## Colores base

Usar estos colores como referencia:

* Fondo claro: `#f2f0eb` o similar.
* Negro principal: `#0a0a0a`.
* Gris texto: negro con opacidad 70-80%.
* Rojo MatosDev: `#e32222` o similar.
* Bordes: negro con baja opacidad.

## Tipografia

El sistema tipografico aprobado es:

* Display / titulos grandes: **Anton**.
* Sans / UI / textos generales: **Inter**.
* Mono / tecnico / labels pequenos: **Space Mono**.

Reglas:

* Cargar las fuentes con `next/font/google` si el proyecto usa Next.js App Router.
* Usar `--font-display` para Anton.
* Usar `--font-sans` para Inter.
* Usar `--font-mono` para Space Mono.
* Crear o usar estas clases globales:
  * `.font-display` para Anton.
  * `.font-sans-ui` para Inter.
  * `.font-tech` para Space Mono.
* Anton debe usarse solo en titulos grandes y golpes visuales:
  * MATOSDEV del hero.
  * NO TEMPLATES / NO BASIC BRANDS.
  * Titulos grandes del manifiesto.
  * Titulo grande de proyectos propios.
  * Nombres grandes de trabajos destacados.
  * CTA final.
* Inter es la fuente base del sitio y debe usarse para navbar, parrafos, descripciones, CTAs, cards, footer y textos generales.
* Space Mono debe usarse solo para detalles tecnicos, labels, categorias y microtextos.
* No usar fuentes externas adicionales para reemplazar este sistema.

## Hero principal

El hero debe respetar esta jerarquia:

1. `MATOSDEV®`
2. `DIGITAL STUDIO / STREET TECH` en rojo debajo del titulo.
3. `NO TEMPLATES.`
   `NO BASIC BRANDS.`
4. Texto descriptivo.
5. CTAs editoriales.

Importante:

* No debe haber badge ni linea roja encima de `MATOSDEV`.
* El hero debe iniciar visualmente con `MATOSDEV®`.
* El subtitulo `DIGITAL STUDIO / STREET TECH` va debajo de `MATOSDEV`, en rojo, sin borde, sin fondo y sin linea arriba.
* Los CTAs deben sentirse como enlaces editoriales, no botones grandes de landing.

## Imagen principal del hero

La imagen principal del hero derecho debe usarse como asset completo:

`/assets/matosdev/hero-street-tech.png`

Reglas:

* No reconstruir los stickers con CSS.
* No duplicar etiquetas, barcodes o tapes encima de la imagen.
* La imagen ya contiene el hombre de espalda, stickers y composicion visual.
* Debe mostrarse grande, limpia y bien integrada en desktop.
* En mobile debe aparecer debajo del texto principal.

## Estructura de la homepage

La homepage debe contener:

1. Navbar
2. Hero
3. Barra cultural / marquee
4. Manifiesto
5. Servicios
6. Proyectos propios
7. Trabajos destacados
8. CTA final
9. Footer

## Proyectos propios

Incluir una seccion de proyectos propios con:

### Monexity

Link:
`https://www.monexity-app.com/`

Descripcion:
Plataforma creada por MatosDev para ayudar a pequenos negocios a controlar ventas, gastos, cotizaciones, facturas PDF e inventario desde el celular, sin Excel ni enredos.

### Vibe.X

Link temporal:
`#`

Descripcion:
Proyecto propio de MatosDev enfocado en crear experiencias digitales con identidad, comunidad y una vibra visual moderna.

## Servicios principales

Los servicios base son:

* Web a medida.
* E-commerce.
* Branding digital.
* Automatizacion.
* Contenido digital.
* Desarrollo a medida.

## Navbar

Reglas:

* Debe permanecer fijo arriba al hacer scroll.
* Mantener fondo off-white o ligeramente translucido.
* Usar borde inferior fino.
* Links en uppercase.
* Hover sutil en rojo.
* Selector ES / EN visual, sin funcionalidad obligatoria por ahora.

## Estilo de componentes

* Usar componentes reutilizables.
* Usar arrays de data para servicios, proyectos y trabajos.
* Mantener codigo limpio.
* Evitar componentes innecesariamente complejos.
* No agregar librerias sin necesidad.
* Priorizar Tailwind CSS si el proyecto ya lo usa.

## Responsive

La web debe funcionar bien en:

* Desktop.
* Tablet.
* Mobile.

En mobile:

* El hero debe apilarse.
* El titulo `MATOSDEV` no debe romper el layout.
* La imagen del hero debe verse completa o casi completa.
* Los CTAs pueden apilarse si no caben bien.

## Reglas de trabajo para Codex

* No ejecutar `build`, `lint`, `test` ni screenshots salvo que el usuario lo pida explicitamente.
* No hacer cambios fuera del alcance solicitado.
* No reestructurar todo el proyecto sin permiso.
* No cambiar textos aprobados sin necesidad.
* No reemplazar imagenes aprobadas.
* No inventar assets si ya existe un asset indicado.
* Reportar siempre al final:
  * Archivos creados.
  * Archivos modificados.
  * Resumen breve de cambios.

## Prioridad actual

La prioridad actual es lograr fidelidad visual con el mockup aprobado:

* Estilo street-tech.
* Tipografia correcta.
* Hero limpio.
* Imagen derecha integrada.
* Navbar fijo.
* Fondo claro, no demasiado oscuro.
* Diseno de marca, no landing generica.
