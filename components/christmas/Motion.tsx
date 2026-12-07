"use client";

import { useEffect } from "react";

export function ChristmasMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".xmas-landing");
    const hero = root?.querySelector<HTMLElement>(".xmas-hero");
    if (!root || !hero) return;

    const motion = matchMedia("(min-width: 901px) and (prefers-reduced-motion: no-preference)");
    const finePointer = matchMedia("(pointer: fine)");
    let frame = 0;
    let pointer: PointerEvent | undefined;
    let heroMoving = false;

    const paint = () => {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      const target = pointer?.target;
      const card = target instanceof Element ? target.closest<HTMLElement>(".xmas-offer, .xmas-service, .xmas-project") : null;
      const box = card?.getBoundingClientRect();
      const heroPointer = pointer && pointer.clientY >= rect.top && pointer.clientY <= rect.bottom ? pointer : undefined;
      const x = heroPointer ? (heroPointer.clientX / innerWidth - 0.5) * 2 : 0;
      const y = heroPointer ? ((heroPointer.clientY - rect.top) / rect.height - 0.5) * 2 : 0;
      if (heroMoving || (rect.bottom > 0 && rect.top < innerHeight)) {
        const progress = Math.min(1, Math.max(0, -rect.top / rect.height));
        hero.style.setProperty("--hero-light-x", `${72 + x * 4}%`);
        hero.style.setProperty("--hero-light-y", `${42 + y * 4}%`);
        hero.style.setProperty("--hero-aura-x", `${x * 8}px`);
        hero.style.setProperty("--hero-aura-y", `${y * 5}px`);
        hero.style.setProperty("--hero-mono-x", `${x * -12}px`);
        hero.style.setProperty("--hero-mono-y", `${progress * -18 + y * -8}px`);
        hero.style.setProperty("--hero-bear-x", `${x * 8}px`);
        hero.style.setProperty("--hero-bear-y", `${progress * -9 + y * 5}px`);
        hero.style.setProperty("--hero-gift-x", `${x * 15}px`);
        hero.style.setProperty("--hero-gift-y", `${progress * -28 + y * 10}px`);
        hero.style.setProperty("--hero-snow-y", `${progress * -12}px`);
        heroMoving = rect.bottom > 0;
      }

      if (card && box && pointer) {
        const lightX = `${((pointer.clientX - box.left) / box.width * 100).toFixed(1)}%`;
        const lightY = `${((pointer.clientY - box.top) / box.height * 100).toFixed(1)}%`;
        card.style.setProperty("--light-x", lightX);
        card.style.setProperty("--light-y", lightY);
        if (card.classList.contains("xmas-project")) {
          card.style.setProperty("--project-x", lightX);
          card.style.setProperty("--project-y", lightY);
        }
      }
    };

    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const onPointerMove = (event: PointerEvent) => {
      if (!finePointer.matches) return;
      pointer = event;
      schedule();
    };
    const onPointerLeave = () => {
      pointer = undefined;
      schedule();
    };
    const stop = () => {
      window.removeEventListener("scroll", schedule);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", onPointerLeave);
      cancelAnimationFrame(frame);
      frame = 0;
      pointer = undefined;
    };
    const update = () => {
      stop();
      if (!motion.matches) return;
      window.addEventListener("scroll", schedule, { passive: true });
      root.addEventListener("pointermove", onPointerMove, { passive: true });
      root.addEventListener("pointerleave", onPointerLeave);
      if (scrollY) schedule();
    };

    update();
    motion.addEventListener("change", update);
    return () => {
      stop();
      motion.removeEventListener("change", update);
    };
  }, []);
  return null;
}
