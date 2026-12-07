"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function MobileMenu({ children, openLabel, closeLabel }: {
  children: ReactNode;
  openLabel: string;
  closeLabel: string;
}) {
  const details = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const menu = details.current;
    const summary = menu?.querySelector("summary");
    if (!menu || !summary) return;

    const onToggle = () => {
      summary.setAttribute("aria-label", menu.open ? closeLabel : openLabel);
    };
    const closeOnOutside = (event: PointerEvent) => {
      if (menu.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.open) {
        menu.open = false;
        summary.focus();
      }
    };

    menu.addEventListener("toggle", onToggle);
    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      menu.removeEventListener("toggle", onToggle);
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [openLabel, closeLabel]);

  return (
    <details
      className="xmas-mobile-menu"
      ref={details}
      onClick={event => {
        if (event.target instanceof Element && event.target.closest("a")) event.currentTarget.open = false;
      }}
    >
      <summary aria-label={openLabel}><span /><span /><span /></summary>
      <div>{children}</div>
    </details>
  );
}
