"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote } from "lucide-react";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import Reveal from "../ui/Reveal";

const reviews = [
  {
    name: "Dr. Helen Brooks",
    role: "Head of Procurement",
    org: "Meridian Health Distribution",
    text: "The technical documentation package arrived complete and well organised, which made our supplier qualification far simpler than usual.",
  },
  {
    name: "Rahul Verma",
    role: "Director, Supply Chain",
    org: "Lotus Pharmacy Network",
    text: "Clear communication on lead times and a quality team that responds to queries quickly. That reliability is what we value most in a manufacturing partner.",
  },
  {
    name: "Dr. Amara Okafor",
    role: "R&D Partnerships Lead",
    org: "Eastgate Pharmaceuticals",
    text: "Their formulation scientists shared development data openly and explained the reasoning behind each formulation decision. A genuinely collaborative team.",
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const review = reviews[active];

  return (
    <section className="relative py-28 sm:py-36 bg-white overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
          <Reveal y={18} className="lg:col-span-4">
            <Eyebrow index="05" className="mb-6">
              Partner perspectives
            </Eyebrow>
            <h2 className="text-[2.1rem] sm:text-[2.6rem] font-extrabold tracking-[-0.035em] leading-[1.06] text-navy">
              What partners value in NovaCure.
            </h2>
            <p className="mt-5 text-[15px] text-slate-500 leading-relaxed">Illustrative feedback from fictional procurement, supply chain and research partners.</p>

            <ul className="mt-10 border-t border-slate-200" role="tablist" aria-label="Partner perspectives">
              {reviews.map((r, i) => {
                const on = i === active;
                return (
                  <li key={r.name} className="border-b border-slate-200">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={on}
                      aria-controls="testimonial-panel"
                      onClick={() => setActive(i)}
                      className="relative w-full flex items-center justify-between gap-4 py-4 text-left cursor-pointer group"
                    >
                      {on && (
                        <motion.span
                          layoutId="testimonial-bar"
                          className="absolute -left-4 top-3 bottom-3 w-[3px] rounded-full bg-gradient-to-b from-primary to-teal-accent"
                          transition={{ duration: 0.5, ease: EASE }}
                        />
                      )}
                      <span>
                        <span className={`block text-[15px] font-bold transition-colors ${on ? "text-navy" : "text-slate-500 group-hover:text-navy"}`}>
                          {r.org}
                        </span>
                        <span className="block text-xs text-slate-400 mt-0.5">{r.role}</span>
                      </span>
                      <span className={`text-xs font-bold tabular-nums ${on ? "text-primary" : "text-slate-300"}`}>{String(i + 1).padStart(2, "0")}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <div className="lg:col-span-8">
            <Reveal variant="scale" className="relative h-full rounded-[36px] bg-sky-wash border border-slate-200/70 p-8 sm:p-14 overflow-hidden">
              <div className="absolute inset-0 bg-grid-fine fade-radial opacity-60" aria-hidden="true" />
              <Quote className="relative w-14 h-14 text-primary/15 fill-primary/10" />
              <div id="testimonial-panel" role="tabpanel" className="relative min-h-[260px] sm:min-h-[230px] flex flex-col">
                <AnimatePresence mode="wait">
                  <motion.figure
                    key={active}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="flex flex-col h-full"
                  >
                    <blockquote className="mt-6 text-2xl sm:text-[2rem] font-semibold tracking-[-0.02em] leading-[1.35] text-navy">
                      &ldquo;{review.text}&rdquo;
                    </blockquote>
                    <figcaption className="mt-10 flex items-center gap-4">
                      <span className="w-12 h-12 rounded-full bg-brand-gradient text-white text-sm font-bold flex items-center justify-center">
                        {review.name.replace(/^Dr\.\s*/, "").split(" ").map((p) => p[0]).join("")}
                      </span>
                      <span>
                        <span className="block font-bold text-navy">{review.name}</span>
                        <span className="block text-sm text-slate-500">
                          {review.role}, {review.org}
                        </span>
                      </span>
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
