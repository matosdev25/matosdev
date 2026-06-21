const navLinks = [
  { label: "Studio", href: "#studio" },
  { label: "Soluciones", href: "#soluciones" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Recursos", href: "#trabajos" },
  { label: "About", href: "#studio" },
  { label: "Contacto", href: "#contacto" }
];

const services = [
  {
    title: "WEB A MEDIDA",
    text: "Sitios web únicos, rápidos y optimizados para resultados reales.",
    icon: "window"
  },
  {
    title: "E-COMMERCE",
    text: "Tiendas online potentes, seguras y diseñadas para vender.",
    icon: "cart"
  },
  {
    title: "BRANDING DIGITAL",
    text: "Identidades visuales memorables que conectan y posicionan.",
    icon: "mark"
  },
  {
    title: "AUTOMATIZACIÓN",
    text: "Sistemas y flujos que ahorran tiempo, escalan y generan impacto.",
    icon: "flow"
  },
  {
    title: "CONTENIDO DIGITAL",
    text: "Contenido que convierte en redes y campañas con intención.",
    icon: "play"
  },
  {
    title: "DESARROLLO A MEDIDA",
    text: "Soluciones web a medida con código limpio y sin plantillas.",
    icon: "code"
  }
];

const ownedProjects = [
  {
    title: "MONEXITY",
    accent: "bg-[#12a15f]",
    border: "border-[#12a15f]",
    text: "Plataforma creada por MatosDev para ayudar a pequeños negocios a controlar ventas, gastos, cotizaciones, facturas PDF e inventario desde el celular, sin Excel ni enredos.",
    cta: "VER MONEXITY",
    href: "https://www.monexity-app.com/"
  },
  {
    title: "VIBE.X",
    accent: "bg-[#5648ff]",
    border: "border-[#5648ff]",
    text: "Proyecto propio de MatosDev enfocado en crear experiencias digitales con identidad, comunidad y una vibra visual moderna.",
    cta: "VER VIBE.X",
    href: "#"
  }
];

const featuredWork = [
  ["GRAFIK2", "BRAND / PORTFOLIO WEB"],
  ["EUREKA", "SERVICES LANDING"],
  ["ASUMLEX", "LEGAL WEBSITE"],
  ["INFO PLUS", "DIGITAL BRAND"]
];

const footerLinks = {
  Navegación: ["Studio", "Soluciones", "Proyectos", "Recursos"],
  Servicios: ["Web a medida", "E-commerce", "Branding digital", "Automatización"],
  Legal: ["Privacidad", "Términos", "Cookies"],
  Conecta: ["Instagram", "YouTube", "Email", "TikTok"]
};

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none">
      <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function ServiceIcon({ type }: { type: string }) {
  const common = "currentColor";

  if (type === "window") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48" className="h-7 w-7">
        <rect x="8" y="10" width="32" height="28" fill="none" stroke={common} strokeWidth="3" />
        <path d="M8 18h32M17 10v8" stroke={common} strokeWidth="3" />
      </svg>
    );
  }

  if (type === "cart") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48" className="h-7 w-7">
        <path d="M8 10h5l5 22h18l4-15H17" fill="none" stroke={common} strokeWidth="3" />
        <circle cx="21" cy="39" r="2.5" fill={common} />
        <circle cx="35" cy="39" r="2.5" fill={common} />
      </svg>
    );
  }

  if (type === "mark") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48" className="h-7 w-7">
        <path d="M24 7l15 8v18l-15 8-15-8V15l15-8z" fill="none" stroke={common} strokeWidth="3" />
        <path d="M17 30V18l7 8 7-8v12" fill="none" stroke={common} strokeWidth="3" />
      </svg>
    );
  }

  if (type === "flow") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48" className="h-7 w-7">
        <rect x="7" y="8" width="12" height="12" fill="none" stroke={common} strokeWidth="3" />
        <rect x="29" y="28" width="12" height="12" fill="none" stroke={common} strokeWidth="3" />
        <path d="M19 14h8a8 8 0 018 8v6M29 34h-8a8 8 0 01-8-8v-6" fill="none" stroke={common} strokeWidth="3" />
      </svg>
    );
  }

  if (type === "play") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48" className="h-7 w-7">
        <rect x="7" y="10" width="34" height="28" fill="none" stroke={common} strokeWidth="3" />
        <path d="M21 18l11 6-11 6V18z" fill="none" stroke={common} strokeWidth="3" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="h-7 w-7">
      <path d="M18 15L9 24l9 9M30 15l9 9-9 9M27 10l-6 28" fill="none" stroke={common} strokeWidth="3" />
    </svg>
  );
}

function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-[70] border-b border-ink/20 bg-paper/90 backdrop-blur-md fine-grid">
      <nav className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-4 py-3.5 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <a href="#" className="font-sans-ui text-[1.7rem] font-black leading-none tracking-[-0.03em]">
          MATOSDEV<sup className="text-xs">®</sup>
        </a>
        <div className="font-sans-ui hidden items-center gap-8 text-[11px] font-black uppercase tracking-[0.18em] lg:flex">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="transition-colors hover:text-red">
              {link.label}
            </a>
          ))}
        </div>
        <div className="font-sans-ui flex items-center justify-self-end border border-ink/70 bg-paper/70 text-[11px] font-black uppercase leading-none">
          <span className="bg-ink px-3 py-2.5 text-paper">ES</span>
          <span className="px-3 py-2.5">EN</span>
        </div>
      </nav>
      <div className="font-sans-ui mx-auto flex max-w-7xl gap-5 overflow-x-auto border-t border-ink/10 px-4 py-3 text-[11px] font-black uppercase tracking-[0.14em] sm:px-6 lg:hidden">
        {navLinks.map((link) => (
          <a key={link.label} href={link.href} className="shrink-0 transition-colors hover:text-red">
            {link.label}
          </a>
        ))}
      </div>
    </header>
  );
}

function HeroPoster() {
  return (
    <div className="mx-auto w-full max-w-[620px] lg:mx-0 lg:justify-self-end">
      <img
        src="/assets/matosdev/hero-street-tech.png"
        alt="MatosDev street-tech hero visual"
        className="block h-auto max-h-[620px] w-full object-contain object-top lg:max-h-[690px]"
      />
    </div>
  );
}

function Hero() {
  return (
    <section className="border-b border-line hero-grid">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-8 lg:px-8 lg:pb-12 lg:pt-10">
        <div className="flex flex-col">
          <div>
            <h1 className="font-display text-[clamp(4.2rem,11vw,11rem)] leading-[0.85] tracking-[-0.015em]">
              MATOSDEV<sup className="align-super text-[0.12em] tracking-normal">®</sup>
            </h1>
            <p className="font-sans-ui mt-2 text-[clamp(1.25rem,2.3vw,2rem)] font-black uppercase leading-none tracking-normal text-red">
              Digital Studio / Street Tech
            </p>
            <div className="mt-7 max-w-3xl">
              <p className="font-sans-ui text-[clamp(2.1rem,3.9vw,4.35rem)] font-black uppercase leading-[0.9] tracking-[-0.055em]">
                No templates.
                <br />
                No basic brands.
              </p>
              <p className="font-sans-ui mt-5 max-w-[520px] text-base font-medium leading-relaxed text-ink/75 sm:text-lg">
                Diseñamos marcas digitales con enfoque que quieren más que arte: resultados y actitud.
              </p>
            </div>
          </div>
          <div className="font-sans-ui mt-8 flex flex-wrap gap-x-7 gap-y-4 text-xs font-black uppercase tracking-[0.08em] sm:text-sm">
            <a href="#proyectos" className="group flex items-center gap-2 border-b border-ink/80 pb-2 transition-colors hover:border-red hover:text-red">
              Ver proyectos <ArrowUpRight />
            </a>
            <a href="#studio" className="group flex items-center gap-2 border-b border-ink/80 pb-2 transition-colors hover:border-red hover:text-red">
              Conocer el studio <ArrowUpRight />
            </a>
          </div>
        </div>
        <HeroPoster />
      </div>
    </section>
  );
}

function Marquee() {
  const text = "DIGITAL CULTURE · STREET TECH · DESIGN · CODE · BRANDING · AUTOMATION · DIGITAL GROWTH · STREET TECH · ";
  return (
    <div className="overflow-hidden border-b border-ink bg-red py-4 text-paper">
      <div className="marquee-track font-tech flex w-max whitespace-nowrap text-2xl font-bold sm:text-3xl">
        <span>{text}</span>
        <span>{text}</span>
      </div>
    </div>
  );
}

function Manifesto() {
  return (
    <section id="studio" className="border-b border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_0.72fr] lg:px-8">
        <div>
          <h2 className="font-display text-[clamp(3.8rem,9vw,9rem)]">
            No hacemos
            <br />
            páginas.
            <br />
            Creamos
            <br />
            identidad digital.
          </h2>
        </div>
        <div className="flex flex-col justify-between gap-10">
          <div className="max-w-xl text-xl font-bold leading-relaxed">
            <p>
              En MatosDev, combinamos diseño, código y estrategia para crear experiencias digitales que no solo se ven
              bien, sino que representan quién eres y a dónde estás yendo.
            </p>
            <p className="mt-7">
              Sin humo ni atajos.
              <br />
              Sin plantillas copiadas.
              <br />
              Cada proyecto es 100% personalizado.
            </p>
            <p className="mt-7">
              Tu marca no es todas.
              <br />
              Nosotros tampoco. Esa es la vía como debe.
            </p>
          </div>
          <div className="relative h-56 max-w-sm rotate-[-3deg] border border-ink bg-paper p-6 shadow-sticker fine-grid">
            <div className="absolute right-5 top-5 h-14 w-14 rounded-full border-4 border-red" />
            <p className="font-tech text-xs font-bold text-red">Sticker Pack / 001</p>
            <p className="font-sans-ui mt-8 text-7xl font-black leading-none tracking-[-0.04em]">MDV</p>
            <div className="mt-4 h-10 w-48 barcode" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="soluciones" className="border-b border-line px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="font-tech mb-8 text-sm font-bold text-red">/ Servicios</p>
        <div className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="group min-h-64 bg-paper p-7 transition hover:relative hover:z-10 hover:border hover:border-red hover:shadow-red">
              <div className="mb-12 grid h-12 w-12 place-items-center border border-ink text-xl font-black group-hover:bg-red group-hover:text-paper">
                <ServiceIcon type={service.icon} />
              </div>
              <h3 className="font-sans-ui text-4xl font-black uppercase leading-none tracking-[-0.03em]">{service.title}</h3>
              <p className="font-sans-ui mt-5 max-w-sm font-bold leading-relaxed text-muted">{service.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function OwnedProjects() {
  return (
    <section id="proyectos" className="border-b border-line px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-tech mb-8 text-sm font-bold text-red">/ Proyectos propios</p>
          <h2 className="font-display text-[clamp(3rem,6vw,6.8rem)]">
            No solo trabajamos marcas.
            <br />
            También lanzamos las nuestras.
          </h2>
          <p className="font-sans-ui mt-8 max-w-md text-lg font-bold leading-relaxed text-muted">
            Proyectos propios diseñados con la misma tecnología, diseño y precisión.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {ownedProjects.map((project) => (
            <a
              key={project.title}
              href={project.href}
              className={`group flex min-h-[420px] flex-col justify-between border ${project.border} bg-paper p-7 transition hover:-translate-y-1 hover:shadow-sticker`}
            >
              <div>
                <div className={`mb-8 h-3 w-28 ${project.accent}`} />
                <p className="font-tech text-xs font-bold">Product by MatosDev</p>
                <h3 className="font-sans-ui mt-4 text-7xl font-black uppercase leading-none tracking-[-0.04em]">{project.title}</h3>
              </div>
              <div>
                <p className="font-sans-ui font-bold leading-relaxed text-muted">{project.text}</p>
                <p className="font-sans-ui mt-8 flex items-center gap-2 text-sm font-black uppercase group-hover:text-red">
                  {project.cta} <ArrowUpRight />
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedWork() {
  return (
    <section id="trabajos" className="border-b border-line px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-9 flex items-end justify-between gap-4">
          <p className="font-tech text-sm font-bold text-red">/ Trabajos destacados</p>
          <a href="#" className="font-sans-ui hidden items-center gap-2 border-b-2 border-ink pb-2 text-sm font-black uppercase hover:text-red sm:flex">
            Ver todos los trabajos <ArrowUpRight />
          </a>
        </div>
        <div className="grid gap-4">
          {featuredWork.map(([title, category], index) => (
            <article key={title} className="group grid overflow-hidden border border-ink bg-ink text-paper md:grid-cols-[0.72fr_1.28fr]">
              <div className="relative min-h-56 bg-[#1e1c19] fine-grid">
                <div className="absolute inset-6 border border-paper/25" />
                <div className="absolute bottom-6 left-6 text-8xl font-black text-paper/10">{String(index + 1).padStart(2, "0")}</div>
                <div className="absolute right-6 top-6 h-12 w-28 bg-paper barcode" />
              </div>
              <div className="flex items-center justify-between gap-5 border-t border-paper/20 p-6 md:border-l md:border-t-0 lg:p-9">
                <div>
                  <p className="font-tech mb-4 text-xs font-bold text-red">{category}</p>
                  <h3 className="font-display text-[clamp(3rem,7vw,7.4rem)]">{title}</h3>
                </div>
                <div className="grid h-12 w-12 shrink-0 place-items-center border border-paper transition group-hover:bg-red">
                  <ArrowUpRight />
                </div>
              </div>
            </article>
          ))}
        </div>
        <a href="#" className="font-sans-ui mt-8 flex w-max items-center gap-2 border-b-2 border-ink pb-2 text-sm font-black uppercase hover:text-red sm:hidden">
          Ver todos los trabajos <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="contacto" className="border-b border-ink bg-ink px-4 py-20 text-paper sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <h2 className="font-display text-[clamp(3.5rem,9vw,9rem)]">
          Tu marca ya existe.
          <br />
          Ahora hagamos que se vea
          <br />
          como debe.
        </h2>
        <div className="flex flex-col justify-end">
          <p className="font-sans-ui max-w-md text-xl font-bold leading-relaxed text-paper/75">
            ¿Listo para llevar tu proyecto al siguiente nivel? Hablemos y lo hacemos realidad.
          </p>
          <a
            href="https://wa.me/50761912312"
            className="font-sans-ui mt-8 flex w-max items-center gap-3 border border-paper px-6 py-4 text-sm font-black uppercase transition hover:bg-red"
          >
            Hablemos <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_1.4fr_0.5fr]">
        <div>
          <p className="font-sans-ui text-5xl font-black leading-none tracking-[-0.04em]">
            MATOSDEV<sup className="text-sm">®</sup>
          </p>
          <p className="font-tech mt-5 text-sm font-bold text-muted">
            Digital Studio / Street Tech
            <br />
            Panamá, PA
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {Object.entries(footerLinks).map(([label, links]) => (
            <div key={label}>
              <p className="font-tech mb-4 text-xs font-bold text-red">{label}</p>
              <div className="font-sans-ui grid gap-3 text-sm font-bold text-muted">
                {links.map((link) => (
                  <a key={link} href="#" className="hover:text-ink">
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="grid h-36 w-36 place-items-center rounded-full border-2 border-ink text-center">
          <p className="font-sans-ui text-3xl font-black uppercase leading-none tracking-[-0.04em]">
            MDV
            <br />
            <span className="text-xs">Built Different</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-paper pt-[105px] text-ink fine-grid lg:pt-[65px]">
      <div className="grain" />
      <Navbar />
      <Hero />
      <Marquee />
      <Manifesto />
      <Services />
      <OwnedProjects />
      <FeaturedWork />
      <FinalCta />
      <Footer />
    </main>
  );
}
