import type { ComponentPropsWithoutRef } from "react";
export function Grid({ className = "", ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={`site-grid ${className}`} {...props} />;
}
