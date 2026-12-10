import React from "react";
import { ArrowRight, Award, FlaskConical, Globe, Headset, Microscope, ShieldCheck } from "lucide-react";
import Container from "../ui/Container";
import ButtonLink from "../ui/ButtonLink";
import Eyebrow from "../ui/Eyebrow";
import Gradient from "../ui/Gradient";
import Reveal from "../ui/Reveal";
import RevealImage from "../ui/RevealImage";

const reasons = [
  {
    icon: Microscope,
    title: "Research-led development",
    text: "Preformulation, formulation and analytical scientists at the Hyderabad R&D Centre use risk-based development and designed experiments to build robust formulations that scale reliably to commercial manufacture.",
    tags: ["Preformulation", "Drug delivery", "Stability science"],
  },
  {
    icon: Award,
    title: "GMP-aligned manufacturing",
    text: "Oral solid, liquid and topical production in Vadodara, run under documented practices modelled on WHO GMP principles.",
  },
  {
    icon: Globe,
    title: "Global partner network",
    text: "Supply and licensing partnerships across 25+ markets, supported by temperature-controlled distribution practices.",
  },
  {
    icon: FlaskConical,
    title: "Experienced scientific team",
    text: "More than 120 scientists, led by specialists in formulation, analytical science, stability and quality.",
  },
  {
    icon: ShieldCheck,
    title: "Affordable access",
    text: "Efficient processes and dependable supply that help partners provide quality medicines at accessible prices.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="relative py-28 sm:py-36 bg-navy-glow text-white overflow-hidden">
      <div className="absolute inset-0 bg-grid-fine-dark fade-radial opacity-70" aria-hidden="true" />

      <Container className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal y={18}>
                <Eyebrow index="03" tone="dark" className="mb-6">
                  Why NovaCure
                </Eyebrow>
                <h2 className="text-[2.1rem] sm:text-5xl lg:text-[3.2rem] font-extrabold tracking-[-0.035em] leading-[1.04]">
                  Why partners choose <Gradient tone="dark">NovaCure</Gradient>.
                </h2>
                <p className="mt-6 text-lg leading-[1.7] text-slate-300">
                  Scientific depth in development, disciplined manufacturing and transparent technical documentation.
                </p>
              </Reveal>
              <RevealImage
                src="/images/photos/filling-line.webp"
                alt="Automated filling line in a clean manufacturing area"
                sizes="(max-width: 1024px) 100vw, 38vw"
                parallax
                className="mt-10 aspect-[16/11] rounded-[28px]"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                <p className="absolute left-5 bottom-5 text-[11px] font-bold uppercase tracking-[0.18em] text-teal-200">
                  Vadodara manufacturing facility · Illustrative
                </p>
              </RevealImage>
            </div>
          </div>

          <ol className="lg:col-span-7 border-t border-white/10">
            {reasons.map((r, i) => {
              const Icon = r.icon;
              return (
                <Reveal as="li" key={r.title} delay={i * 0.05} className="group relative border-b border-white/10 py-9 pl-0 sm:pl-2">
                  <span
                    className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-gradient-to-b from-[#5EB0FF] to-teal-300 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                    aria-hidden="true"
                  />
                  <div className="flex gap-6 sm:gap-8 transition-transform duration-500 group-hover:translate-x-3">
                    <span className="text-sm font-bold text-white/35 tabular-nums pt-1.5">{String(i + 1).padStart(2, "0")}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-teal-300" strokeWidth={1.7} />
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight">{r.title}</h3>
                      </div>
                      <p className="mt-3 text-[15px] leading-[1.75] text-slate-300 max-w-xl">{r.text}</p>
                      {r.tags && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {r.tags.map((t) => (
                            <span key={t} className="text-[11px] font-semibold px-3 py-1 rounded-full border border-white/15 text-slate-200">
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>

        <Reveal className="mt-16 rounded-[28px] border border-white/10 bg-white/[0.04] backdrop-blur-sm p-7 sm:p-9 flex flex-col md:flex-row md:items-center gap-6 justify-between">
          <div className="flex gap-5 items-start">
            <span className="w-12 h-12 rounded-2xl bg-brand-gradient flex items-center justify-center shrink-0">
              <Headset className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold">Partner support &amp; technical documentation</h3>
              <p className="mt-1.5 text-sm text-slate-300 leading-relaxed max-w-2xl">
                Business development, quality and pharmacovigilance teams support partners with technical documentation, quality agreements, product queries
                and safety reporting processes.
              </p>
            </div>
          </div>
          <ButtonLink href="/contact" variant="light" className="shrink-0">
            Contact partner support <ArrowRight className="w-4 h-4" />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
