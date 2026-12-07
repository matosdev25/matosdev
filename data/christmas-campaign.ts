import type { Locale } from "@/i18n/config";
import { christmasImages } from "@/lib/season";
import { siteEmail } from "./site";

export const christmasCampaign = {
  year: 2026,
  id: "christmas_drop_2026",
  endsAt: "2027-01-05",
  phoneDisplay: "+507 6191-2312",
  phoneE164: "50761912312",
  email: siteEmail,
  socials: [
    { name: "Instagram", href: "https://www.instagram.com/ofmartiin/" },
    { name: "TikTok", href: "https://www.tiktok.com/@matosdev25" },
    { name: "YouTube", href: "https://www.youtube.com/@ofmartiin" },
  ],
  images: christmasImages,
  offers: [
    { id: "website", service: "web_development", price: "$84.99", icon: "website" },
    { id: "redesign", service: "web_redesign", price: "$49.99", icon: "redesign" },
  ],
  projects: [
    { name: "CTRLB", image: "/assets/projects/ctrlb/site-preview.webp", url: "https://www.ctrlb.net/", type: { es: "Estudio audiovisual", en: "Audiovisual studio" } },
    { name: "Teddy Barber Studio", image: "/assets/projects/teddy-barber-studio/site-preview.webp", url: "https://www.teddybarberstudio.xyz/", type: { es: "Barbería", en: "Barber studio" } },
    { name: "Grafik2.es", image: "/assets/projects/grafik2/site-preview.webp", url: "https://grafik2.es/", type: { es: "Estudio creativo", en: "Creative studio" } },
    { name: "Eureka Servicios", image: "/assets/projects/eureka/site-preview.webp", url: "https://www.eurekaservicios.com/", type: { es: "Servicios", en: "Services" } },
    { name: "Monexity", image: "/assets/projects/monexity/site-preview.webp", url: "https://www.monexity-app.com/", type: { es: "Producto propio", en: "In-house product" } },
    { name: "MatosDev Links", image: "/assets/projects/matosdev-links/site-preview.webp", url: "https://links.matosdev.xyz/", type: { es: "Hub digital", en: "Digital hub" } },
  ],
} as const;

const copy = {
  es: {
    navigation: { home: "Inicio", promotion: "Promociones", benefits: "Beneficios", services: "Servicios", portfolio: "Portafolio", studio: "Estudio", process: "Proceso", faq: "Preguntas", contact: "Contacto" },
    whatsapp: "Hablemos por WhatsApp",
    whatsappMessage: "Hola, quiero conocer la promoción Christmas Drop 2026 de MatosDev.",
    drop: "Christmas Drop — 2026",
    hero: { first: "Esta Navidad,", second: "tu negocio", third: "merece estar", highlight: "en internet.", description: "Diseño web profesional, moderno y listo para hacer crecer tu marca.", primary: "Quiero aprovechar la promoción", secondary: "Ver portafolio" },
    promotionLabel: "Promociones navideñas",
    promotionTitle: "Tu siguiente paso empieza aquí.",
    promotionIntro: "Dos maneras de poner tu presencia digital en movimiento esta Navidad.",
    promotionEnds: "Promoción válida hasta el 5 de enero de 2027",
    offerButton: "Solicitar esta oferta",
    offerScope: "El alcance definitivo se acuerda con cada cliente por WhatsApp.",
    offers: {
      website: { title: "Tu página web", description: "Una landing page diseñada para que tu negocio tenga presencia propia.", note: "$42.50 al iniciar · $42.49 al finalizar", includes: ["Diseño y desarrollo de una landing page", "Adaptada a computadora, tablet y celular", "Diseño según la identidad del negocio", "Contacto directo por WhatsApp"] },
      redesign: { title: "Rediseño web", description: "Una nueva dirección para una página que ya existe.", note: "Sujeto a evaluación de la web actual", includes: ["Renovación visual de la página existente", "Diseño e identidad visual modernizados", "Mejoras de navegación", "Mejoras de experiencia de usuario"] },
    },
    benefits: [
      { title: "Diseño moderno", description: "Visual, rápido y adaptable." },
      { title: "Contacto directo", description: "Convierte visitas en clientes reales." },
      { title: "Más confianza", description: "Una marca sólida que inspira." },
      { title: "Escalable", description: "Lista para crecer contigo." },
    ],
    services: {
      label: "Nuestros servicios", title: "Ideas que se ven.\nSistemas que funcionan.", intro: "Diseño, desarrollo y contenido con una misma dirección: hacer que tu marca se sienta propia en cada pantalla.", action: "Hablemos de esto",
      items: [
        { id: "web_development", title: "Desarrollo web", text: "Sitios y experiencias digitales con estructura clara, personalidad y atención a cada pantalla.", meta: "Diseño / Código / Responsive" },
        { id: "branding", title: "Branding e identidad visual", text: "Una dirección visual reconocible que conecta lo que dices con cómo te ven.", meta: "Concepto / Identidad / Sistema" },
        { id: "audiovisual_production", title: "Producción audiovisual", text: "Imagen y movimiento para contar lo que hace única a tu marca.", meta: "Dirección / Video / Fotografía" },
        { id: "social_media_management", title: "Gestión de redes sociales", text: "Contenido y consistencia visual para que cada publicación sea parte de una historia mayor.", meta: "Contenido / Diseño / Canales" },
      ],
    },
    portfolio: { label: "Portafolio", titleFirst: "Proyectos", titleAccent: "reales.", description: "Una selección de sitios y productos que puedes abrir, recorrer y comprobar por ti mismo.", link: "Visitar proyecto" },
    studio: { label: "Somos MatosDev", titleFirst: "Diferente,", titleSecond: "sin ser difícil.", lead: "Somos un estudio creativo digital panameño. Mezclamos diseño, desarrollo y sistemas para dar forma a ideas con identidad propia.", detail: "Nos importa cómo se ve una web, cómo se siente al usarla y lo que permite hacer después. Por eso cada decisión visual tiene una función.", mark: "EST. JAN 2026", place: "Panamá / Estudio independiente" },
    process: { label: "Así trabajamos", title: "De la primera charla\nal último detalle.", intro: "Un proceso claro deja espacio para hacer mejor trabajo.", steps: [
      { title: "Contacto", text: "Cuéntanos qué necesitas y qué quieres lograr. Empezamos por entender el contexto." },
      { title: "Diseño", text: "Definimos dirección, estructura y lenguaje visual antes de construir." },
      { title: "Desarrollo", text: "Llevamos el diseño a una experiencia adaptable y usable." },
      { title: "Entrega", text: "Revisamos el resultado y acordamos contigo los detalles para publicarlo." },
    ] },
    faq: { label: "Preguntas frecuentes", title: "Antes de empezar.", intro: "Respuestas claras para tu primera conversación con nosotros.", items: [
      { question: "¿Qué métodos y facilidades de pago ofrecen?", answer: "La landing page de $84.99 se paga en dos partes: $42.50 al iniciar y $42.49 al finalizar. El método de pago y otras facilidades se confirman por WhatsApp y por escrito antes de comenzar." },
      { question: "¿Cuánto tarda la entrega?", answer: "El tiempo depende del alcance y de los materiales disponibles. La fecha y los entregables se confirman por escrito antes de comenzar." },
      { question: "¿El dominio y el hosting están incluidos?", answer: "La titularidad, renovación, proveedor y costos de dominio y hosting se definen en cada propuesta. Te lo aclaramos antes de iniciar." },
      { question: "¿Ofrecen mantenimiento y actualizaciones?", answer: "El soporte después de la entrega depende del alcance contratado. Podemos definirlo contigo en la propuesta." },
    ] },
    final: { eyebrow: "¿Listo para tu web?", first: "Construyamos", second: "algo", accent: "brutal." },
    footer: { place: "Panamá", tagline: "Diseño, desarrollo y sistemas para marcas que quieren moverse distinto.", navigation: "Explora", contact: "Hablemos", social: "Redes", legal: "Legal", email: "Correo", whatsapp: "WhatsApp" },
    seo: { title: "Diseño web en Panamá | MatosDev Christmas Drop 2026", description: "Christmas Drop 2026 de MatosDev en Panamá. Diseño y desarrollo de landing pages y rediseño de sitios web. Promoción hasta el 5 de enero de 2027." },
  },
  en: {
    navigation: { home: "Home", promotion: "Offers", benefits: "Benefits", services: "Services", portfolio: "Portfolio", studio: "Studio", process: "Process", faq: "FAQ", contact: "Contact" },
    whatsapp: "Talk to us on WhatsApp",
    whatsappMessage: "Hi, I would like to learn about MatosDev's Christmas Drop 2026 promotion.",
    drop: "Christmas Drop — 2026",
    hero: { first: "This Christmas,", second: "your business", third: "deserves to be", highlight: "online.", description: "Professional, modern web design built to help your brand grow.", primary: "Claim the promotion", secondary: "View portfolio" },
    promotionLabel: "Christmas offers",
    promotionTitle: "Your next step starts here.",
    promotionIntro: "Two ways to get your digital presence moving this Christmas.",
    promotionEnds: "Offer valid through January 5, 2027",
    offerButton: "Request this offer",
    offerScope: "The final scope is agreed with each client on WhatsApp.",
    offers: {
      website: { title: "Your website", description: "A landing page designed to give your business its own presence.", note: "$42.50 to start · $42.49 on completion", includes: ["Landing page design and development", "Adapted for desktop, tablet and mobile", "Design tailored to your business identity", "Direct WhatsApp contact"] },
      redesign: { title: "Website redesign", description: "A new direction for a page you already have.", note: "Subject to evaluation of your current site", includes: ["Visual refresh of your existing page", "Modernized design and visual identity", "Navigation improvements", "User experience improvements"] },
    },
    benefits: [
      { title: "Modern design", description: "Visual, fast and responsive." },
      { title: "Direct contact", description: "Turn visits into real clients." },
      { title: "More trust", description: "A strong brand that inspires." },
      { title: "Scalable", description: "Ready to grow with you." },
    ],
    services: {
      label: "Our services", title: "Ideas you can see.\nSystems that work.", intro: "Design, development and content moving in one direction: making your brand feel like itself on every screen.", action: "Let's talk about it",
      items: [
        { id: "web_development", title: "Web development", text: "Sites and digital experiences with clear structure, personality and care for every screen.", meta: "Design / Code / Responsive" },
        { id: "branding", title: "Branding and visual identity", text: "A recognizable visual direction that connects what you say with how people see you.", meta: "Concept / Identity / System" },
        { id: "audiovisual_production", title: "Audiovisual production", text: "Image and motion to show what makes your brand distinct.", meta: "Direction / Video / Photography" },
        { id: "social_media_management", title: "Social media management", text: "Content and visual consistency so every post belongs to a larger story.", meta: "Content / Design / Channels" },
      ],
    },
    portfolio: { label: "Portfolio", titleFirst: "Real", titleAccent: "projects.", description: "A selection of sites and products you can open, explore and check for yourself.", link: "Visit project" },
    studio: { label: "We are MatosDev", titleFirst: "Different,", titleSecond: "without the friction.", lead: "We are a digital creative studio from Panama. We bring design, development and systems together to shape ideas with their own identity.", detail: "We care about how a website looks, how it feels to use and what it helps you do next. Every visual decision has a job.", mark: "EST. JAN 2026", place: "Panama / Independent studio" },
    process: { label: "How we work", title: "From the first conversation\nto the last detail.", intro: "A clear process makes room for better work.", steps: [
      { title: "Contact", text: "Tell us what you need and what you want to achieve. We start with the context." },
      { title: "Design", text: "We define direction, structure and visual language before building." },
      { title: "Development", text: "We turn the design into an adaptable, usable experience." },
      { title: "Delivery", text: "We review the result and agree on the details for publishing it." },
    ] },
    faq: { label: "Frequently asked", title: "Before we begin.", intro: "Clear answers for your first conversation with us.", items: [
      { question: "What payment methods and options are available?", answer: "The $84.99 landing page is paid in two parts: $42.50 to start and $42.49 on completion. The payment method and other options are confirmed on WhatsApp and in writing before work begins." },
      { question: "How long does delivery take?", answer: "Timing depends on the scope and available materials. Dates and deliverables are confirmed in writing before work begins." },
      { question: "Are domain and hosting included?", answer: "Ownership, renewal, provider and costs for domain and hosting are defined in each proposal. We clarify them before starting." },
      { question: "Do you provide maintenance and updates?", answer: "Support after delivery depends on the contracted scope. We can define it with you in the proposal." },
    ] },
    final: { eyebrow: "Ready for your website?", first: "Let's build", second: "something", accent: "bold." },
    footer: { place: "Panama", tagline: "Design, development and systems for brands that want to move differently.", navigation: "Explore", contact: "Let's talk", social: "Social", legal: "Legal", email: "Email", whatsapp: "WhatsApp" },
    seo: { title: "Web Design in Panama | MatosDev Christmas Drop 2026", description: "MatosDev Christmas Drop 2026 in Panama. Landing page design and development, plus website redesign. Offer valid through January 5, 2027." },
  },
} as const;

export function christmasCopy(locale: Locale) { return copy[locale]; }
export function christmasWhatsApp(locale: Locale) {
  return `https://wa.me/${christmasCampaign.phoneE164}?text=${encodeURIComponent(copy[locale].whatsappMessage)}`;
}

export function christmasOfferWhatsApp(locale: Locale, offer: "website" | "redesign") {
  const title = copy[locale].offers[offer].title;
  const message = locale === "es" ? `Hola, quiero solicitar la promoción Christmas Drop 2026: ${title}.` : `Hi, I would like to request the Christmas Drop 2026 offer: ${title}.`;
  return `https://wa.me/${christmasCampaign.phoneE164}?text=${encodeURIComponent(message)}`;
}

export function christmasServiceWhatsApp(locale: Locale, serviceIndex: number) {
  const title = copy[locale].services.items[serviceIndex]?.title;
  const message = locale === "es" ? `Hola, quiero conversar sobre el servicio de ${title} de MatosDev.` : `Hi, I would like to talk about MatosDev's ${title} service.`;
  return `https://wa.me/${christmasCampaign.phoneE164}?text=${encodeURIComponent(message)}`;
}
