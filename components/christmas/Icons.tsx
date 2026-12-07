import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function ArrowIcon(props: IconProps) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M5 19 19 5M8 5h11v11" /></svg>;
}

export function WhatsAppIcon(props: IconProps) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20.4 11.8a8.4 8.4 0 0 1-12.5 7.3L3 20.5l1.5-4.7a8.4 8.4 0 1 1 15.9-4Z" /><path d="M8.4 8.1c-.4.5-.6 1-.5 1.6.4 2.4 2.4 4.5 4.8 5.2.6.2 1.2 0 1.7-.4l.9-.9-2.2-1.1-.8.8a7.2 7.2 0 0 1-2.4-2.4l.7-.8-1.1-2.2Z" /></svg>;
}

export function OfferIcon({ kind, ...props }: IconProps & { kind: "website" | "redesign" }) {
  return kind === "website"
    ? <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="5" y="8" width="38" height="32" rx="4" /><path d="M5 16h38M11 12h1M17 12h1M11 24h12M11 30h25" /></svg>
    : <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M40 19a17 17 0 0 0-29-7l-4 4M8 29a17 17 0 0 0 29 7l4-4" /><path d="M7 7v9h9M41 41v-9h-9" /></svg>;
}

export function BenefitIcon({ index, ...props }: IconProps & { index: number }) {
  const paths = [
    <path key="speed" d="m24 3-15 23h12l-3 19 21-27H26l5-15Z" />,
    <path key="chat" d="M24 6a18 18 0 0 0-15 28l-3 8 9-3A18 18 0 1 0 24 6ZM17 24h14M24 17v14" />,
    <g key="growth"><path d="M7 41V28h7v13M20 41V22h7v19M33 41V15h7v26M5 21l13-8 8 4L42 6M33 6h9v9" /></g>,
    <g key="layers"><path d="m24 4 19 10-19 10L5 14 24 4ZM5 23l19 10 19-10M5 32l19 10 19-10" /></g>,
  ];
  return <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...props}>{paths[index]}</svg>;
}

export function ServiceIcon({ index, ...props }: IconProps & { index: number }) {
  const paths = [
    <g key="web"><rect x="4" y="8" width="40" height="31" rx="4" /><path d="M4 16h40m-29 9-5 4 5 4m18-8 5 4-5 4m-5-11-7 15" /></g>,
    <g key="brand"><path d="m24 4 18 11v18L24 44 6 33V15L24 4Zm0 0v40M6 15l18 11 18-11" /></g>,
    <g key="video"><rect x="5" y="10" width="38" height="28" rx="5" /><path d="m20 18 11 6-11 6V18ZM11 5v5m26-5v5M11 38v5m26-5v5" /></g>,
    <g key="social"><path d="M8 35V12a5 5 0 0 1 5-5h22a5 5 0 0 1 5 5v17a5 5 0 0 1-5 5H18l-10 8v-7Z" /><path d="M16 20h16m-16 7h10" /></g>,
  ];
  return <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>{paths[index]}</svg>;
}
