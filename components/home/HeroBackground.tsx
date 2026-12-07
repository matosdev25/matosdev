"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

const LiquidEther = dynamic(() => import("@/components/backgrounds/LiquidEther"), { ssr: false });
const nightColors = ["#050505", "#180404", "#4A0909", "#8F1515", "#FF3131"];
const lightColors = ["#F2F1ED", "#F2DADA", "#E5A7A7", "#D65A62", "#C9202E"];

function subscribe(callback: () => void) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  motion.addEventListener("change", callback);
  return () => { observer.disconnect(); motion.removeEventListener("change", callback); };
}
function getSnapshot() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return "reduced";
  return document.documentElement.dataset.theme === "light" ? "light" : "night";
}
function getServerSnapshot() { return "pending"; }

export function HeroBackground() {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const enabled = mode === "light" || mode === "night";
  // Portaled to body so .page-enter's transform does not become its containing block.
  if (mode === "pending") return null;
  return createPortal(
    <div className="hero-liquid-ether" aria-hidden="true">
      {enabled && <LiquidEther
        colors={mode === "night" ? nightColors : lightColors}
        mouseForce={12}
        cursorSize={140}
        isViscous
        viscous={24}
        iterationsViscous={8}
        iterationsPoisson={12}
        resolution={0.3}
        dt={0.014}
        BFECC={false}
        autoDemo
        autoSpeed={0.22}
        autoIntensity={1.6}
        takeoverDuration={0.7}
        autoResumeDelay={1800}
        autoRampDuration={1.5}
        lightMode={mode === "light"}
        backgroundColor={mode === "light" ? "#F2F1ED" : "#050505"}
      />}
    </div>,
    document.body
  );
}
