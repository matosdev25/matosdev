import type { Metadata } from "next";
import type { CSSProperties } from "react";

const mobileBackground =
  "/images/backgrounds/matosdev/mobile/ChatGPT Image 20 jun 2026, 01_42_50 p.m. (1).png";
const desktopBackground =
  "/images/backgrounds/matosdev/desktop/ChatGPT Image 20 jun 2026, 01_42_51 p.m. (3).png";

export const metadata: Metadata = {
  title: "MatosDev | Página en construcción",
  description:
    "La nueva web de MatosDev está en construcción. Visita nuestros enlaces oficiales mientras preparamos la nueva experiencia."
};

export default function Page() {
  return (
    <main
      className="construction-page relative min-h-screen overflow-hidden px-5 py-6 text-[#0a0a0a] sm:px-8"
      style={
        {
          "--matosdev-mobile-bg": `url("${mobileBackground}")`,
          "--matosdev-desktop-bg": `url("${desktopBackground}")`
        } as CSSProperties
      }
    >
      <div className="grain" />

      <div className="absolute inset-0 bg-[#f2f0eb]/45" aria-hidden="true" />

      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-48px)] w-full max-w-5xl flex-col items-center justify-center">
        <div className="relative w-full overflow-hidden rounded-[28px] border border-white/45 bg-white/42 px-5 py-10 text-center shadow-[0_24px_90px_rgba(10,10,10,0.16)] backdrop-blur-2xl sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-white/75" />
          <div className="pointer-events-none absolute inset-x-8 top-2 h-14 rounded-full bg-white/18 blur-2xl" />

          <p className="mx-auto mb-5 w-fit font-tech text-[10px] text-[#e32222] sm:text-xs">
            / WEB EN CONSTRUCCIÓN
          </p>

          <h1
            className="font-display mx-auto max-w-4xl text-balance text-5xl uppercase leading-[0.95] text-[#0a0a0a] sm:text-7xl md:text-8xl"
            style={{ letterSpacing: "0" }}
          >
            MatosDev está en construcción
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-balance font-sans-ui text-base leading-7 text-[#0a0a0a]/75 sm:text-lg">
            Estamos preparando una nueva experiencia digital. Mientras tanto,
            puedes ver nuestros enlaces, proyectos y canales oficiales.
          </p>

          <a
            href="https://links.matosdev.xyz"
            className="relative mx-auto mt-8 inline-flex min-h-12 items-center justify-center overflow-hidden rounded-full border border-white/40 bg-[#e32222] px-7 py-3 text-center font-sans-ui text-sm font-bold text-white shadow-[0_18px_46px_rgba(227,34,34,0.36)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-[#d71919] focus:outline-none focus:ring-2 focus:ring-[#e32222] focus:ring-offset-2 focus:ring-offset-[#f2f0eb] sm:min-w-72"
          >
            <span className="pointer-events-none absolute inset-x-4 top-1 h-5 rounded-full bg-white/25 blur-md" />
            <span className="relative">Volver a links.matosdev.xyz</span>
          </a>
        </div>

        <footer className="mt-6 font-tech text-[10px] text-[#0a0a0a]/70 sm:text-xs">
          MATOSDEV · EST. 2026
        </footer>
      </section>
    </main>
  );
}
