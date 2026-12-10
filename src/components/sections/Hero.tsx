"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, FlaskConical, Globe, Package, Pill } from "lucide-react";
import Container from "../ui/Container";
import ButtonLink from "../ui/ButtonLink";
import AnimatedHeadline from "../ui/AnimatedHeadline";
import CountUp from "../ui/CountUp";
import { Helix, Molecule, Orbit, Waves } from "./HeroArt";
import { companyStats } from "@/data/company";
import { lifecycle, pipeline, researchTherapeuticAreas } from "@/data/research";

const EASE = [0.16, 1, 0.3, 1] as const;

const fadeUp = (delay: number, y = 22) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
});

const pad = (n: number) => String(n).padStart(2, "0");

const overview = [
  { value: pad(lifecycle.length), label: "Development Stages" },
  { value: pad(researchTherapeuticAreas.length), label: "Therapeutic Areas" },
  { value: pad(pipeline.length), label: "Pipeline Programmes" },
];

const stats = [
  { icon: FlaskConical, value: companyStats.yearsOfOperation, suffix: "+", label: "Years of formulation science" },
  { icon: Package, value: companyStats.formulationsDeveloped, suffix: "+", label: "Formulations developed" },
  { icon: Globe, value: companyStats.partnerMarkets, suffix: "+", label: "Partner markets" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#F5FAFF_0%,#EDF5FD_55%,#E6F1FB_100%)] pt-32 sm:pt-40 lg:pt-36 pb-24 sm:pb-28"
    >
      {/* Backdrop */}
      <div className="absolute -top-48 right-[-12%] w-[860px] h-[860px] rounded-full bg-[radial-gradient(circle,rgba(22,119,216,0.14),transparent_62%)]" aria-hidden="true" />
      <div className="absolute top-[30%] -left-40 w-[620px] h-[620px] rounded-full bg-[radial-gradient(circle,rgba(125,195,240,0.18),transparent_65%)]" aria-hidden="true" />
      <Molecule id="hero-mol-a" variant={1} className="hidden md:block absolute -left-16 top-[14%] w-[150px] opacity-40 blur-[2px]" />
      <Molecule id="hero-mol-b" className="hidden md:block absolute -left-24 bottom-[14%] w-[240px] opacity-70 blur-[1.5px]" />
      <Helix className="hidden lg:block absolute -right-10 bottom-[4%] h-[72%] rotate-[16deg] opacity-80" />
      <Waves className="absolute inset-x-0 bottom-0 h-[150px] sm:h-[200px] w-full" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-6 items-center">
          {/* Copy */}
          <div className="lg:col-span-7 xl:pr-4">
            <motion.p
              {...fadeUp(0, 14)}
              className="inline-flex items-center gap-2.5 rounded-full border border-primary/15 bg-[#E3EFFC]/90 px-4 py-2 text-[13px] sm:text-sm font-semibold text-primary shadow-[0_6px_20px_-12px_rgba(10,102,194,0.5)]"
            >
              <span className="relative flex w-2 h-2" aria-hidden="true">
                <span className="absolute inset-0 rounded-full bg-primary/60 motion-safe:animate-ping" />
                <span className="relative w-2 h-2 rounded-full bg-primary" />
              </span>
              Innovating for a Healthier Tomorrow
            </motion.p>

            <AnimatedHeadline
              className="mt-7 text-[2.3rem] min-[400px]:text-[2.6rem] sm:text-6xl lg:text-[3.35rem] xl:text-[3.85rem] font-extrabold tracking-[-0.04em] leading-[1.04] text-navy"
              lines={[
                "Engineering the Future",
                <span key="g">
                  of{" "}
                  <span className="bg-[linear-gradient(95deg,#7EA6F7_0%,#3B82F6_28%,#1677D8_55%,#0D9488_100%)] bg-clip-text text-transparent">
                    Pharmaceutical
                  </span>
                </span>,
                "Science.",
              ]}
            />

            <motion.p {...fadeUp(0.5)} className="mt-7 text-lg sm:text-xl text-slate-600 leading-[1.6] max-w-xl">
              Research-driven formulations. Responsible manufacturing. Healthcare possibilities without boundaries.
            </motion.p>

            <motion.div {...fadeUp(0.65)} className="mt-10 flex flex-col sm:flex-row gap-4">
              <ButtonLink href="/products" variant="gradient" size="lg" className="font-bold">
                Explore Our Portfolio <ArrowRight className="w-4 h-4" />
              </ButtonLink>
              <ButtonLink href="/about" variant="outline" size="lg" className="font-bold pl-3!">
                <span className="w-7 h-7 rounded-full bg-brand-gradient text-white flex items-center justify-center" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                Discover Our Story
              </ButtonLink>
            </motion.div>
          </div>

          {/* Image composition */}
          <div className="lg:col-span-5 lg:-mr-6 xl:-mr-14">
            <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none aspect-[1.02/1]">
              <Orbit layer="back" className="absolute -inset-[8%] w-[116%] h-[116%]" />

              {/* Main photograph */}
              <motion.div
                initial={{ clipPath: "inset(0 0 0 100%)" }}
                animate={{ clipPath: "inset(0 0 0 0%)" }}
                transition={{ duration: 1.4, delay: 0.25, ease: EASE }}
                className="absolute left-[5%] right-0 top-0 bottom-[5%] overflow-hidden shadow-[0_40px_90px_-40px_rgba(10,60,120,0.55)]"
                style={{ borderRadius: "36% 96px 64px 72px / 64% 96px 64px 72px" }}
              >
                <motion.div className="absolute inset-0" initial={{ scale: 1.14 }} animate={{ scale: 1 }} transition={{ duration: 2, delay: 0.25, ease: EASE }}>
                  <Image
                    src="/images/photos/lab-scientists.webp"
                    alt="Scientists working in a bright research laboratory"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 46vw"
                    className="object-cover object-[60%_50%]"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-[linear-gradient(200deg,rgba(255,255,255,0)_45%,rgba(214,234,252,0.35)_100%)]" />
                <div className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/60" />
              </motion.div>

              <Orbit layer="front" className="absolute -inset-[8%] w-[116%] h-[116%] pointer-events-none" />

              {/* R&D overview card */}
              <motion.div
                {...fadeUp(0.95, 18)}
                className="absolute left-0 top-[5%] w-[74%] sm:w-[340px] rounded-[24px] bg-white/80 backdrop-blur-xl border border-white p-4 sm:p-5 shadow-[0_24px_60px_-28px_rgba(10,60,120,0.45)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="flex items-center gap-2 text-[15px] sm:text-base font-bold text-navy">
                    <FlaskConical className="w-5 h-5 text-primary" aria-hidden="true" />
                    R&amp;D Overview
                  </p>
                  <span className="text-[10px] sm:text-[11px] font-semibold text-white bg-[#5B9BEF] px-2.5 py-1 rounded-full">Illustrative</span>
                </div>
                <dl className="mt-3 sm:mt-4 grid grid-cols-3 divide-x divide-slate-200">
                  {overview.map((o) => (
                    <div key={o.label} className="flex flex-col-reverse items-center text-center px-1">
                      <dt className="mt-1 text-[10px] sm:text-[11px] leading-tight text-slate-600">{o.label}</dt>
                      <dd className="text-2xl sm:text-[2rem] font-extrabold tracking-[-0.02em] text-navy leading-none tabular-nums">{o.value}</dd>
                    </div>
                  ))}
                </dl>
              </motion.div>

              {/* Secondary photograph */}
              <motion.div
                initial={{ opacity: 0, y: 26, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1, delay: 1.05, ease: EASE }}
                className="absolute left-0 bottom-0 w-[42%] aspect-[1.2/1] rounded-[26px] overflow-hidden border-[5px] border-white shadow-[0_28px_60px_-24px_rgba(10,60,120,0.55)]"
              >
                <Image src="/images/photos/tablets-blue.webp" alt="" fill sizes="(max-width: 1024px) 40vw, 240px" className="object-cover object-[70%_40%]" />
                <span className="absolute left-3 top-3 w-10 h-10 rounded-xl bg-primary/75 backdrop-blur-md text-white flex items-center justify-center ring-1 ring-white/50" aria-hidden="true">
                  <Pill className="w-5 h-5" />
                </span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <motion.div {...fadeUp(1.1, 28)} className="relative mt-16 lg:mt-14">
          <dl className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80 rounded-[28px] bg-white/75 backdrop-blur-xl border border-white px-6 sm:px-4 lg:px-10 py-3 sm:py-7 shadow-[0_30px_80px_-44px_rgba(10,60,120,0.45)]">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="flex items-center gap-4 lg:gap-5 py-4 sm:py-0 sm:px-5 lg:px-8 sm:justify-center">
                  <span className="w-14 h-14 lg:w-16 lg:h-16 shrink-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFFFFF_0%,#E3F0FC_60%,#CFE5FA_100%)] shadow-[inset_0_-4px_10px_rgba(22,119,216,0.12),0_8px_20px_-12px_rgba(22,119,216,0.5)] flex items-center justify-center">
                    <Icon className="w-7 h-7 lg:w-8 lg:h-8 text-primary" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div className="flex flex-col-reverse">
                    <dt className="mt-1 text-sm lg:text-[15px] text-slate-600 leading-snug">{s.label}</dt>
                    <dd className="text-3xl lg:text-[2.6rem] font-extrabold tracking-[-0.03em] text-navy leading-none">
                      <CountUp value={s.value} suffix={s.suffix} />
                    </dd>
                  </div>
                </div>
              );
            })}
          </dl>
          <p className="mt-4 text-center text-xs text-slate-500">Fictional demonstration company · Illustrative content only</p>
        </motion.div>
      </Container>
    </section>
  );
}
