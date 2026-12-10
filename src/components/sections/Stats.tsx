import React from "react";
import Image from "next/image";
import Container from "../ui/Container";
import CountUp from "../ui/CountUp";
import Reveal from "../ui/Reveal";
import { companyStats } from "@/data/company";

const stats = [
  { value: companyStats.yearsOfOperation, suffix: "", label: "Years since 2008", note: "Formulation science from Ahmedabad" },
  { value: companyStats.formulationsDeveloped, suffix: "+", label: "Formulations developed", note: "Oral, liquid and topical" },
  { value: companyStats.partnerMarkets, suffix: "+", label: "Partner markets", note: "Across five continents" },
  { value: companyStats.employees, suffix: "+", label: "Team members", note: `${companyStats.scientists}+ of them scientists` },
];

export default function Stats() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-32 text-white">
      <Image src="/images/photos/microscope-qc.webp" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-navy/90" />
      <div className="absolute inset-0 bg-navy-glow opacity-70" />
      <div className="absolute inset-0 bg-grid-fine-dark fade-radial opacity-60" aria-hidden="true" />

      <Container className="relative">
        <Reveal y={16} className="max-w-2xl">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-teal-300">NovaCure in numbers</p>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-tight">
            Eighteen years of disciplined pharmaceutical work.
          </h2>
        </Reveal>
        <dl className="mt-14 grid grid-cols-2 lg:grid-cols-4 border-t border-white/15">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className={`pt-8 pb-2 pr-4 flex flex-col-reverse ${i > 0 ? "lg:pl-8 lg:border-l lg:border-white/15" : ""} ${i % 2 === 1 ? "pl-6 border-l border-white/15 lg:pl-8" : ""}`}
            >
              <dt className="mt-3">
                <span className="block text-sm font-bold text-white">{s.label}</span>
                <span className="block mt-1 text-xs text-slate-400">{s.note}</span>
              </dt>
              <dd className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.05em] leading-none text-gradient-light">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
            </Reveal>
          ))}
        </dl>
        <p className="mt-12 text-[11px] text-slate-400">Illustrative figures for a fictional demonstration company.</p>
      </Container>
    </section>
  );
}
