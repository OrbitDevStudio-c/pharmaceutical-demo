import React from "react";
import Container from "./Container";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";
import Eyebrow from "./Eyebrow";
import MoleculeArt from "./MoleculeArt";
import HeroImage from "./HeroImage";
import { Stagger, StaggerItem } from "./Stagger";

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description: React.ReactNode;
  breadcrumbs: Crumb[];
  /** "image": full-bleed photograph; "dark": deep navy; "light": white to pale blue. */
  variant?: "image" | "dark" | "light";
  image?: string;
  imageAlt?: string;
  /** Optional right-hand column (an image composition, key facts, etc.). */
  aside?: React.ReactNode;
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
  aside,
  children,
}: PageHeroProps) {
  const isDark = variant !== "light";
  const tone = isDark ? "dark" : "light";

  return (
    <section className={`relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28 ${variant === "light" ? "bg-sky-wash" : "bg-navy-glow"}`}>
      {variant === "image" && image && (
        <>
          <HeroImage src={image} alt={imageAlt} />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/75 to-navy/5" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/30" />
        </>
      )}
      {variant !== "image" && (
        <>
          <div className={`absolute inset-0 fade-radial ${isDark ? "bg-grid-fine-dark" : "bg-grid-fine"}`} />
          {!aside && <MoleculeArt tone={tone} className="hidden lg:block absolute right-[4%] top-1/2 -translate-y-[42%] w-[400px] xl:w-[460px]" />}
        </>
      )}

      <Container className="relative z-10">
        <Breadcrumbs items={breadcrumbs} tone={tone} />
        <div className={aside ? "mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center" : "mt-10"}>
          <Stagger onMount className={aside ? "lg:col-span-7" : "max-w-3xl"}>
            <StaggerItem>
              <Eyebrow tone={tone} className="mb-6">
                {eyebrow}
              </Eyebrow>
            </StaggerItem>
            <StaggerItem>
              <h1
                className={`text-[2.6rem] sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-[-0.035em] leading-[1.02] ${
                  isDark ? "text-white" : "text-navy"
                }`}
              >
                {title}
              </h1>
            </StaggerItem>
            <StaggerItem>
              <p className={`mt-7 text-lg sm:text-xl leading-[1.65] max-w-2xl ${isDark ? "text-slate-300" : "text-slate-600"}`}>{description}</p>
            </StaggerItem>
            {children && <StaggerItem className="mt-10">{children}</StaggerItem>}
          </Stagger>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </Container>
    </section>
  );
}
