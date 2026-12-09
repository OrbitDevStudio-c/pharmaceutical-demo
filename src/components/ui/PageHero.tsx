import React from "react";
import Image from "next/image";
import Container from "./Container";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description: React.ReactNode;
  breadcrumbs: Crumb[];
  /** "image": full-bleed photograph; "dark": deep navy; "light": soft slate. */
  variant?: "image" | "dark" | "light";
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
}

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  variant = "light",
  image,
  imageAlt = "",
  children,
}: PageHeroProps) {
  const isDark = variant !== "light";

  return (
    <section
      className={`relative overflow-hidden pt-36 pb-20 sm:pt-40 sm:pb-24 ${
        variant === "light" ? "bg-slate-50" : "bg-slate-950"
      }`}
    >
      {variant === "image" && image && (
        <>
          <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
        </>
      )}
      {variant === "dark" && (
        <>
          <div className="absolute inset-0 bg-dot-grid-dark opacity-40" />
          <div className="absolute -top-40 right-[-10%] w-[520px] h-[520px] rounded-full bg-primary/25 blur-[140px]" />
          <div className="absolute bottom-[-30%] left-[-10%] w-[420px] h-[420px] rounded-full bg-teal-accent/15 blur-[140px]" />
        </>
      )}
      {variant === "light" && (
        <>
          <div className="absolute inset-0 bg-dot-grid opacity-50" />
          <div className="absolute -top-32 right-[-5%] w-[460px] h-[460px] rounded-full bg-primary/10 blur-[120px]" />
        </>
      )}

      <Container className="relative z-10">
        <Breadcrumbs items={breadcrumbs} tone={isDark ? "dark" : "light"} />
        <div className="mt-8 max-w-3xl">
          <span
            className={`inline-block text-[11px] font-bold uppercase tracking-[0.14em] mb-5 px-3.5 py-1.5 rounded-full ${
              isDark ? "text-teal-300 bg-white/5 border border-white/10" : "text-primary bg-primary-light"
            }`}
          >
            {eyebrow}
          </span>
          <h1
            className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            {title}
          </h1>
          <p className={`mt-6 text-base sm:text-lg leading-relaxed max-w-2xl ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            {description}
          </p>
        </div>
        {children && <div className="mt-10">{children}</div>}
      </Container>
    </section>
  );
}
