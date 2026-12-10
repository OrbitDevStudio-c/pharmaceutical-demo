import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Droplet, FlaskRound, Layers, Leaf, Pill, Pipette, Syringe } from "lucide-react";
import Container from "../ui/Container";
import ButtonLink from "../ui/ButtonLink";
import SectionHeading from "../ui/SectionHeading";
import Gradient from "../ui/Gradient";
import Reveal from "../ui/Reveal";
import { productCategories, productsInCategory, type CategorySlug } from "@/data/products";

const icons: Record<CategorySlug, typeof Pill> = {
  tablets: Pill,
  capsules: Layers,
  "oral-liquids": Droplet,
  injectables: Syringe,
  topicals: Pipette,
  nutraceuticals: Leaf,
  intermediates: FlaskRound,
};

/** Bento placement and imagery for each category. */
const layout: Record<CategorySlug, { span: string; image?: string; alt?: string }> = {
  tablets: { span: "sm:col-span-2 lg:col-span-2 lg:row-span-2", image: "/images/photos/tablets-blue.webp", alt: "White tablets on a blue surface" },
  capsules: { span: "lg:row-span-2", image: "/images/photos/capsules.webp", alt: "Two-tone capsules" },
  "oral-liquids": { span: "" },
  injectables: { span: "" },
  topicals: { span: "" },
  nutraceuticals: { span: "sm:col-span-2 lg:col-span-2", image: "/images/photos/softgels.webp", alt: "Softgel capsules in a glass bowl" },
  intermediates: { span: "" },
};

export default function ProductCategories() {
  return (
    <section id="products" className="relative py-28 sm:py-36 bg-slate-50 overflow-hidden">
      <div className="absolute inset-0 bg-grid-fine fade-radial opacity-70" aria-hidden="true" />
      <Container className="relative">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <SectionHeading
            eyebrow="Products & portfolio"
            index="02"
            title={
              <>
                A portfolio across <Gradient>seven categories</Gradient>.
              </>
            }
            description="Finished formulations and pharmaceutical intermediates for licensing, contract manufacturing and distribution partners, each with a downloadable technical datasheet."
          />
          <ButtonLink href="/products" variant="primary" className="shrink-0">
            View full catalogue <ArrowRight className="w-4 h-4" />
          </ButtonLink>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[230px] gap-5">
          {productCategories.map((cat, i) => {
            const Icon = icons[cat.slug];
            const { span, image, alt } = layout[cat.slug];
            const count = productsInCategory(cat.slug).length;
            const label = `${count} product${count === 1 ? "" : "s"}`;
            return (
              <Reveal key={cat.slug} delay={(i % 4) * 0.06} variant="scale" className={span}>
                {image ? (
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="group relative flex h-full min-h-[260px] overflow-hidden rounded-[28px] bg-navy"
                  >
                    <Image
                      src={image}
                      alt={alt ?? ""}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/0" />
                    <div className="relative mt-auto p-7 w-full">
                      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-teal-200">
                        <Icon className="w-4 h-4" /> {label}
                      </div>
                      <div className="mt-2 flex items-end justify-between gap-4">
                        <div>
                          <h3 className="text-2xl font-extrabold tracking-tight text-white">{cat.name}</h3>
                          <p className="mt-2 text-sm text-slate-200/90 leading-relaxed max-w-md">{cat.description}</p>
                        </div>
                        <span className="shrink-0 w-11 h-11 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white transition-all duration-500 group-hover:bg-white group-hover:text-navy">
                          <ArrowUpRight className="w-5 h-5 transition-transform duration-500 group-hover:rotate-45" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ) : (
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="group gradient-ring relative flex flex-col h-full rounded-[28px] bg-white border border-slate-200/70 p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(7,27,54,0.35)]"
                  >
                    <div className="flex items-start justify-between">
                      <span className="w-12 h-12 rounded-2xl bg-primary-light text-primary flex items-center justify-center transition-colors duration-500 group-hover:bg-primary group-hover:text-white">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">{label}</span>
                    </div>
                    <h3 className="mt-auto pt-6 text-xl font-extrabold tracking-tight text-navy">{cat.name}</h3>
                    <p className="mt-1.5 text-[13px] text-slate-500 leading-relaxed line-clamp-2">{cat.description}</p>
                  </Link>
                )}
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
