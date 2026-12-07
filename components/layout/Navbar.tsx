"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container } from "./Container";
import { ButtonLink } from "@/components/ui/Button";
import { contact, navigation } from "@/data/site";
import { localePath, type Locale } from "@/i18n/config";
import type { Messages } from "@/messages";
import { LanguageSwitcher } from "@/components/system/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/system/ThemeSwitcher";

function NavigationItems({ locale, content, close }: { locale: Locale; content: Messages["navigation"]; close: () => void }) {
  return navigation.map(({ key, hash }) => (
    <li key={key}>
      <Link className="nav-link" href={`${localePath(locale)}#${hash}`} onClick={close}>{content[key]}</Link>
    </li>
  ));
}
export function Navbar({ locale, messages }: { locale: Locale; messages: Pick<Messages, 'navigation' | 'controls'> }) {
  const content = messages.navigation;
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 64);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMenuOpen(false); menuButtonRef.current?.focus(); }
    };
    const keepFocusInside = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !navRef.current) return;
      const focusable = [...navRef.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled])')].filter(item => item.offsetParent !== null);
      const first = focusable[0]; const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const desktop = matchMedia("(min-width: 1251px)");
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("keydown", keepFocusInside);
    document.addEventListener("pointerdown", closeOutside);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("keydown", keepFocusInside);
      document.removeEventListener("pointerdown", closeOutside);
      desktop.removeEventListener("change", closeOnDesktop);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);
  return (
    <header className="site-header" data-scrolled={scrolled}>
      <Container>
        <nav ref={navRef} className="navbar" aria-label={content.label}>
          <Link className="wordmark" href={localePath(locale)} aria-label={content.home}>MATOSDEV<sup>®</sup></Link>
          <div id="navbar-menu" className="navbar-menu" data-open={menuOpen} role={menuOpen ? "dialog" : undefined} aria-modal={menuOpen ? true : undefined} aria-label={menuOpen ? content.menu : undefined}>
            <span className="mobile-menu-label system-label">MENU_01</span>
            <ul className="desktop-nav"><NavigationItems locale={locale} content={content} close={() => setMenuOpen(false)} /></ul>
            <div className="desktop-actions">
              <a className="call-link" href={contact.call}>{content.call}</a>
              <ButtonLink href={contact.project}>{content.start} <span aria-hidden="true">→</span></ButtonLink>
            </div>
            <div className="mobile-menu-socials system-label"><a href="https://www.instagram.com/ofmartiin/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.tiktok.com/@matosdev25" target="_blank" rel="noreferrer">TikTok ↗</a><a href="https://www.youtube.com/@ofmartiin" target="_blank" rel="noreferrer">YouTube ↗</a></div>
          </div>
          <div className="navbar-preferences">
            <LanguageSwitcher locale={locale} label={messages.controls.language} />
            <ThemeSwitcher label={messages.controls.theme} />
          </div>
          <button ref={menuButtonRef} className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="navbar-menu" onClick={() => setMenuOpen(!menuOpen)}>
            {content.menu} <span className="menu-symbol" aria-hidden="true">+</span>
          </button>
        </nav>
      </Container>
    </header>
  );
}
