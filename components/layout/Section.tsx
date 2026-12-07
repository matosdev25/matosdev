import type { ComponentPropsWithoutRef } from "react";
export function Section({ className = "", ...props }: ComponentPropsWithoutRef<"section">) {
  return <section className={`site-section ${className}`} {...props} />;
}
