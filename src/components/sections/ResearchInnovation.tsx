"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BarChart2 } from "lucide-react";
import Container from "../ui/Container";
import ButtonLink from "../ui/ButtonLink";
import Eyebrow from "../ui/Eyebrow";
import Gradient from "../ui/Gradient";
import Reveal from "../ui/Reveal";
import RevealImage from "../ui/RevealImage";

const steps = [
  {
    phase: "Preformulation & design",
    desc: "Characterising solubility, solid form, particle properties and excipient compatibility before formulation begins.",
    detail: "Thermal analysis, X-ray powder diffraction and stress-stability screens flag risks early.",
  },
  {
    phase: "Formulation development",
    desc: "Designing prototype formulations and processes, then defining robust ranges with designed experiments.",
    detail: "Critical quality attributes such as dissolution, hardness and content uniformity guide every decision.",
  },
  {
    phase: "Analytical & stability evaluation",
    desc: "Validated stability-indicating methods and ICH-based stability studies support shelf life and packaging.",
    detail: "Long-term, intermediate and accelerated conditions cover markets across multiple climatic zones.",
  },
  {
    phase: "Technology transfer",
    desc: "Scale-up through the Hyderabad pilot plant and transfer to commercial manufacturing in Vadodara.",
    detail: "Transfer packages define critical process parameters, equipment equivalence and acceptance criteria.",
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ResearchInnovation() {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <section id="research" className="relative py-28 sm:py-36 bg-sky-wash overflow-hidden">
      <div className="absolute inset-0 bg-grid-fine fade-radial opacity-60" aria-hidden="true" />
      <Container className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          {/* Copy + stepper */}
          <div className="lg:col-span-7">
            <Reveal y={18}>
              <Eyebrow index="04" className="mb-6">
                Research &amp; development
              </Eyebrow>
              <h2 className="text-[2.1rem] sm:text-5xl lg:text-[3.3rem] font-extrabold tracking-[-0.035em] leading-[1.04] text-navy">
                Research that moves <Gradient>healthcare forward</Gradient>.
              </h2>
              <p className="mt-6 text-lg leading-[1.7] text-slate-600 max-w-2xl">
                A structured development lifecycle takes each product from preformulation through formulation, analytical evaluation and stability
                assessment to commercial readiness.
              </p>
            </Reveal>

            <div className="mt-12" role="tablist" aria-label="Development lifecycle">
              <div className="relative grid grid-cols-4 gap-3 sm:gap-2">
                <span className="absolute left-0 right-0 top-[19px] h-px bg-slate-200" aria-hidden="true" />
                <motion.span
                  className="absolute left-0 top-[19px] h-px bg-gradient-to-r from-primary to-teal-accent"
                  animate={{ width: `${(active / (steps.length - 1)) * 100}%` }}
                  transition={{ duration: 0.7, ease: EASE }}
                  aria-hidden="true"
                />
                {steps.map((s, i) => {
                  const on = i === active;
                  const done = i < active;
                  return (
                    <button
                      key={s.phase}
                      type="button"
                      role="tab"
                      id={`ri-tab-${i}`}
                      aria-selected={on}
                      aria-controls="ri-panel"
                      onClick={() => setActive(i)}
                      className="relative flex flex-col items-start gap-3 text-left cursor-pointer group focus-visible:outline-none"
                    >
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-500 group-focus-visible:ring-2 group-focus-visible:ring-primary/40 ${
                          on
                            ? "bg-navy text-white shadow-[0_10px_24px_-8px_rgba(7,27,54,0.6)] scale-110"
                            : done
                              ? "bg-primary text-white"
                              : "bg-white border border-slate-300 text-slate-500 group-hover:border-primary group-hover:text-primary"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className={`text-[11px] sm:text-sm font-bold leading-snug break-words hyphens-auto transition-colors ${on ? "text-navy" : "text-slate-500 group-hover:text-navy"}`}>
                        {s.phase}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div id="ri-panel" role="tabpanel" aria-labelledby={`ri-tab-${active}`} className="mt-8 min-h-[150px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="rounded-3xl bg-white border border-slate-200/70 p-6 sm:p-7 shadow-[0_20px_50px_-30px_rgba(7,27,54,0.3)]"
                  >
                    <p className="text-[17px] text-ink leading-[1.7]">{step.desc}</p>
                    <p className="mt-4 pt-4 border-t border-slate-100 text-sm text-slate-500 leading-relaxed">{step.detail}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <ButtonLink href="/research" variant="outline" className="mt-10">
              Explore research &amp; development <ArrowRight className="w-4 h-4" />
            </ButtonLink>
          </div>

          {/* Image + chart */}
          <div className="lg:col-span-5 relative pb-24 sm:pb-20">
            <RevealImage
              src="/images/photos/research-analytical.webp"
              alt="Researcher preparing samples in an analytical development laboratory"
              sizes="(max-width: 1024px) 100vw, 40vw"
              parallax
              className="aspect-[4/5] rounded-[32px] shadow-[0_40px_80px_-40px_rgba(7,27,54,0.5)]"
            />
            <Reveal delay={0.3} className="absolute left-3 sm:-left-10 right-3 sm:right-16 bottom-0 rounded-3xl bg-navy text-white p-5 sm:p-6 shadow-[0_30px_60px_-24px_rgba(7,27,54,0.7)]">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 flex items-center gap-2">
                  <BarChart2 className="w-4 h-4 text-teal-300" /> Illustrative dissolution profile
                </span>
                <span className="text-[10px] font-bold text-teal-300 bg-teal-300/10 px-2 py-0.5 rounded">NCR-211</span>
              </div>
              <svg className="mt-3 w-full h-24 overflow-visible" viewBox="0 0 100 40" aria-hidden="true">
                {[10, 20, 30].map((y) => (
                  <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="rgba(255,255,255,0.07)" strokeWidth="0.3" />
                ))}
                <defs>
                  <linearGradient id="ri-grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#5EB0FF" />
                    <stop offset="100%" stopColor="#2DD4BF" />
                  </linearGradient>
                  <linearGradient id="ri-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M 0,38 C 18,30 32,12 55,7 S 85,4 100,4 L 100,40 L 0,40 Z"
                  fill="url(#ri-fill)"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 1 }}
                />
                <motion.path
                  d="M 0,38 C 18,30 32,12 55,7 S 85,4 100,4"
                  fill="none"
                  stroke="url(#ri-grad)"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.8, delay: 0.4, ease: "easeInOut" }}
                />
                <circle cx="55" cy="7" r="1.6" fill="#2DD4BF" />
              </svg>
              <div className="mt-2 flex justify-between text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                <span>0 h</span>
                <span>4 h</span>
                <span>8 h</span>
                <span>12 h · % released</span>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
