import type { Messages } from "./index";
import { homeEs } from './home-es';

export const es: Messages = {
  home: homeEs,
  navigation: { label: "Navegación principal", home: "Inicio de MatosDev", work: "Proyectos", services: "Servicios", studio: "Estudio", lab: "Lab", resources: "Recursos", call: "Agendar llamada", start: "Iniciar proyecto", menu: "Menú" },
  controls: { language: "Idioma", theme: "Cambiar tema claro / noche", skip: "Saltar al contenido" },
  hero: { headline: "De la idea a lo digital.", first: "DE LA IDEA", second: ["A LO", "DIGITAL"], description: ["Diseño, desarrollo y sistemas", "para marcas que quieren moverse distinto."], start: "Iniciar proyecto", work: "Ver proyectos", available: "Disponible", scroll: "Scroll", established: "Est. 2026" },
  building: "En desarrollo",
  analytics: {
    enable: "Permitir analítica",
    disable: "Desactivar analítica",
    enabled: "Analítica activada.",
    disabled: "Analítica desactivada.",
    blocked: "La preferencia de privacidad de tu navegador desactiva la analítica.",
    unavailable: "Tu navegador no permite guardar preferencias de analítica.",
  },
  seo: { title: "Diseño y desarrollo web en Panamá | MatosDev", description: "MatosDev es un estudio creativo en Panamá. Diseñamos y desarrollamos sitios web, tiendas en línea e identidades visuales para marcas y negocios." },
};
