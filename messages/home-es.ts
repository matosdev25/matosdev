import type { homeEn } from './home-en';

export const homeEs: typeof homeEn = {
  building: { label: 'Currently building', title: 'EN QUÉ ESTAMOS\nTRABAJANDO.', items: [
    { name: 'Monexity', type: 'PRODUCT', status: 'LIVE', text: 'Ventas, gastos, cotizaciones e inventario. Una forma más simple de llevar un pequeño negocio desde el celular.' },
    { name: 'MatosDev.xyz', type: 'INTERNAL', status: 'BUILDING', text: 'Nuestro espacio para el trabajo, los experimentos y todo lo que viene.' },
    { name: 'MatosDev Automation', type: 'INTERNAL SYSTEM', status: 'ACTIVE', text: 'Sistemas internos que conectan tareas y dejan más espacio para el trabajo creativo.' },
  ] },
  work: { label: 'Proyectos seleccionados', title: 'ALGUNAS COSAS\nQUE HEMOS HECHO.', cta: 'Ver todos los proyectos', view: 'Ver proyecto', featured: 'Destacado', items: [
    { slug: 'ctrlb', name: 'CTRLB', category: 'WEB / AUDIOVISUAL', text: 'Presencia digital para un estudio audiovisual. Contenido, servicios y un portafolio con ritmo propio.' },
    { slug: 'teddy-barber-studio', name: 'Teddy Barber Studio', category: 'WEB / MARCA', text: 'La identidad de una barbería llevada a la web, con información esencial y una sensibilidad urbana.' },
    { slug: 'grafik2', name: 'Grafik2.es', category: 'WEB', text: 'Portafolio web con interfaces limpias, fotografía y presentación editorial.' },
  ] },
  capabilities: { label: 'Capacidades', title: 'DEL PRIMER BOCETO\nAL SISTEMA FUNCIONAL.', tools: 'Herramientas', related: 'Proyecto relacionado', items: [
    { name: 'Desarrollo creativo', text: 'Ideas convertidas en experiencias digitales expresivas y útiles.', tools: 'React / TypeScript / CSS', related: 'CTRLB' },
    { name: 'Diseño web', text: 'Estructura, jerarquía y dirección visual para que tu web se sienta como tu marca.', tools: 'Composición / Prototipos / Sistemas de diseño', related: '' },
    { name: 'Frontend', text: 'Interfaces adaptables a pantallas, contenido y personas reales.', tools: 'Next.js / React / Accesibilidad', related: 'MatosDev.xyz' },
    { name: 'Sistemas de marca', text: 'Un lenguaje visual consistente en cada punto de contacto digital.', tools: 'Tipografía / Color / Componentes', related: '' },
    { name: 'Contenido', text: 'Contenido digital con un mensaje claro y una voz visual reconocible.', tools: 'Dirección de arte / Editorial / Redes', related: '' },
    { name: 'Automatización', text: 'Conectar tareas recurrentes para concentrarse en el trabajo que importa.', tools: 'Flujos / Eventos / Integraciones', related: 'MatosDev Automation' },
    { name: 'Desarrollo de producto', text: 'De un problema concreto a un producto que se puede usar todos los días.', tools: 'Prototipos / Interfaces / Iteración', related: 'Monexity' },
    { name: 'API / Integraciones', text: 'Hacer que herramientas separadas funcionen como un sistema conectado.', tools: 'HTTP / APIs / Webhooks', related: '' },
  ] },
  services: { label: 'Servicios', title: 'FORMAS EN LAS QUE\nPODEMOS TRABAJAR JUNTOS.', cta: 'Hablemos de tu proyecto', from: 'Desde $150', custom: 'A medida', discuss: 'Hablemos de este servicio', items: [
    { name: 'Landing Pages', text: 'Una página enfocada en un objetivo claro.' },
    { name: 'Sitios web de negocios', text: 'Un espacio digital completo para tu negocio, sus servicios y su marca.' },
    { name: 'E-commerce', text: 'Una experiencia de compra que conecta tus productos con tus clientes.' },
    { name: 'Branding', text: 'Una identidad visual con un sistema detrás.' },
    { name: 'Redes sociales', text: 'Una presencia coherente en los canales que usa tu audiencia.' },
    { name: 'Contenido', text: 'Material visual y editorial pensado para tu presencia digital.' },
    { name: 'Automatización', text: 'Flujos conectados para las tareas repetitivas de tu operación.' },
  ] },
  console: { label: 'Sistema', title: 'MENOS FRICCIÓN.\nMÁS CREACIÓN.', text: 'El estudio, en unos cuantos comandos.', accessible: 'Consola del estudio' },
  lab: { label: 'Lab', title: 'TAMBIÉN CONSTRUIMOS\nNUESTRAS PROPIAS COSAS.', cta: 'Entrar al lab', items: [
    { name: 'Monexity', type: 'PRODUCT / LIVE', text: 'Un producto para el trabajo cotidiano de llevar un pequeño negocio.' },
    { name: 'Automatización interna', type: 'INTERNAL TOOL', text: 'Herramientas para nuestros propios procesos. Su funcionamiento se queda en el estudio.' },
    { name: 'Experimentos', type: 'EXPERIMENTAL', text: 'Un espacio para explorar interfaces, movimiento y nuevas formas de construir.' },
  ] },
  thinking: { label: 'Cómo pensamos', title: 'EL BUEN TRABAJO\nTIENE UN PROCESO.', steps: [
    { name: 'Entender', text: 'Empezar por el problema. Preguntar qué necesita cambiar, para quién y qué significa hacerlo bien.' },
    { name: 'Construir', text: 'Darle estructura a la idea. Conectar diseño y desarrollo, probar y afinar lo que importa.' },
    { name: 'Lanzar', text: 'Ponerlo en el mundo. Aprender del uso real y seguir mejorando.' },
  ], problem: 'Problema', people: 'Personas', direction: 'Dirección', interface: 'Interfaz', system: 'Sistema', code: 'Ejemplo del proceso de desarrollo' },
  studio: { label: 'Estudio', title: 'EQUIPO PEQUEÑO.\nIDEAS GRANDES.', text: 'MatosDev es un estudio independiente de desarrollo creativo en Panamá. Unimos diseño, desarrollo y sistemas para marcas que quieren moverse distinto. Fundado en enero de 2026.', cta: 'Hablemos de tu idea' },
  whatWeDo: { label: 'Qué hacemos', capabilities: 'Capacidades', capabilitiesNote: 'Lo que sabemos hacer', services: 'Servicios', servicesNote: 'Lo que puedes contratar' },
  whatWeBuild: { label: 'Lo que estamos construyendo' },
  howWeWork: { label: 'Cómo trabajamos' },
  notes: { label: 'Notas', title: 'COSAS QUE HEMOS\nAPRENDIDO CONSTRUYENDO.', preview: 'Avance de tema', cta: 'Explorar recursos', items: [
    { title: '¿Landing page o página web completa?', text: 'Un objetivo o una presencia más amplia: elegir la estructura según lo que necesita tu negocio.' },
    { title: 'Anatomía de un e-commerce', text: 'Catálogo, producto, carrito y pago. Las piezas que forman una experiencia de compra.' },
    { title: '¿Qué hace que una web se sienta profesional?', text: 'Jerarquía, consistencia y cuidado en los detalles, más allá de una buena primera impresión.' },
  ] },
  final: { title: '¿TIENES ALGO\nEN MENTE?', line: 'HAGÁMOSLO REALIDAD.' },
  footer: { navigation: 'Explorar', connect: 'Conectar', socialPending: 'Perfiles sociales — enlaces próximamente', operational: 'Todos los sistemas operativos', email: 'Correo' },
};
