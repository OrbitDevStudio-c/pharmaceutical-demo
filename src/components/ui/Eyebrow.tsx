import React from "react";

interface EyebrowProps {
  children: React.ReactNode;
  index?: string;
  tone?: "light" | "dark";
  className?: string;
}

/** Editorial section label: hairline, optional index number, tracked uppercase text. */
export default function Eyebrow({ children, index, tone = "light", className = "" }: EyebrowProps) {
  const dark = tone === "dark";
  return (
    <span
      className={`inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.18em] ${
        dark ? "text-teal-300" : "text-primary"
      } ${className}`}
    >
      <span className={`h-px w-8 ${dark ? "bg-teal-300/60" : "bg-gradient-to-r from-primary to-teal-accent"}`} aria-hidden="true" />
      {index && <span className={dark ? "text-white/50" : "text-slate-400"}>{index}</span>}
      {children}
    </span>
  );
}
