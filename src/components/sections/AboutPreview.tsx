import React from "react";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import Gradient from "../ui/Gradient";
import Reveal from "../ui/Reveal";
import RevealImage from "../ui/RevealImage";
import ArrowLink from "../ui/ArrowLink";
import { companyStats, mission, vision } from "@/data/company";

const pillars = [
  { title: "Scientific integrity", desc: "Complete, reviewable records for every experiment." },
  { title: "Quality by design", desc: "Risk-based development before scale-up." },
  { title: "Formulation science", desc: "Preformulation, delivery and stability expertise." },
];

export default function AboutPreview() {
  return (
    <section id="about" className="relative py-28 sm:py-36 bg-white overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          {/* Image composition */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative pr-10 sm:pr-16 pb-16">
              <RevealImage
                src="/images/photos/hq-facade.webp"
                alt="Glass facade of a modern corporate office building"
                sizes="(max-width: 1024px) 80vw, 32vw"
                parallax
                className="aspect-[4/5] rounded-[32px]"
              />
              <RevealImage
                src="/images/photos/research-pipette.webp"
                alt="Scientist pipetting samples in a laboratory"
                sizes="(max-width: 1024px) 50vw, 20vw"
                from="left"
                className="absolute right-0 bottom-0 w-[58%] aspect-[4/3] rounded-[28px] border-8 border-white shadow-[0_30px_60px_-24px_rgba(7,27,54,0.45)]"
              />
              <Reveal delay={0.4} className="absolute -left-4 sm:-left-8 top-10 rounded-3xl bg-navy text-white px-6 py-5 shadow-[0_24px_50px_-20px_rgba(7,27,54,0.6)]">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-300">Established</p>
                <p className="text-5xl font-extrabold tracking-[-0.04em] leading-none mt-1">2008</p>
                <p className="mt-2 text-xs text-slate-300">Ahmedabad, India</p>
              </Reveal>
            </div>
          </div>

          {/* Copy */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <Reveal y={18}>
              <Eyebrow index="01" className="mb-6">Company overview</Eyebrow>
              <h2 className="text-[2.1rem] sm:text-5xl lg:text-[3.3rem] font-extrabold tracking-[-0.035em] leading-[1.04] text-navy">
                Formulation science, <Gradient>built on quality</Gradient>.
              </h2>
              <p className="mt-7 text-lg sm:text-xl leading-[1.65] text-slate-600 max-w-2xl">
                Founded in Ahmedabad in 2008, NovaCure brings formulation development, analytical science and manufacturing together across{" "}
                <strong className="font-semibold text-navy">{companyStats.facilitiesInIndia} facilities in India</strong>, with offices in London and Boston
                supporting international partners.
              </p>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-10">
              {[
                { label: "Our mission", text: mission },
                { label: "Our vision", text: vision },
              ].map((b, i) => (
                <Reveal key={b.label} delay={0.1 + i * 0.1} className="relative pt-6 border-t-2 border-navy/10">
                  <span className="absolute -top-[2px] left-0 h-[2px] w-14 bg-gradient-to-r from-primary to-teal-accent" aria-hidden="true" />
                  <h3 className="text-[12px] font-bold uppercase tracking-[0.18em] text-primary">{b.label}</h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-ink">{b.text}</p>
                </Reveal>
              ))}
            </div>

            <ol className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {pillars.map((p, i) => (
                <Reveal as="li" key={p.title} delay={0.15 + i * 0.08} className="flex gap-3">
                  <span className="text-sm font-extrabold text-teal-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block text-sm font-bold text-navy">{p.title}</span>
                    <span className="block mt-1 text-[13px] text-slate-500 leading-relaxed">{p.desc}</span>
                  </span>
                </Reveal>
              ))}
            </ol>

            <ArrowLink href="/about" className="mt-12 text-[15px]">
              Discover our company
            </ArrowLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
