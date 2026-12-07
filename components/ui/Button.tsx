import type { ComponentPropsWithoutRef } from "react";
type Variant = "primary" | "secondary";
const variants: Record<Variant, string> = {
  primary: "button--primary",
  secondary: "button--secondary",
};
type ButtonProps = ComponentPropsWithoutRef<"button"> & { variant?: Variant };
type ButtonLinkProps = ComponentPropsWithoutRef<"a"> & { variant?: Variant };
export function Button({ variant = "primary", className = "", type = "button", ...props }: ButtonProps) {
  return <button type={type} className={`button ${variants[variant]} ${className}`} {...props} />;
}
export function ButtonLink({ variant = "primary", className = "", ...props }: ButtonLinkProps) {
  return <a className={`button ${variants[variant]} ${className}`} {...props} />;
}
