"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import Container from "../ui/Container";
import ButtonLink from "../ui/ButtonLink";
import Eyebrow from "../ui/Eyebrow";
import AnimatedHeadline from "../ui/AnimatedHeadline";
import CountUp from "../ui/CountUp";
import { companyStats } from "@/data/company";

const EASE = [0.16, 1, 0.3, 1] as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
});

const stats = [
  { value: companyStats.yearsOfOperation, suffix: "", label: "Years of formulation science" },
  { value: companyStats.formulationsDeveloped, suffix: "+", label: "Formulations developed" },
  { value: companyStats.partnerMarkets, suffix: "+", label: "Partner markets" },
];

/** Illustrative dissolution curve drawn in the floating data card. */
const CURVE = "M0 58 C 14 56, 22 30, 38 20 S 70 8, 100 6";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-sky-wash pt-36 pb-20 sm:pt-44 lg:pb-28 min-h-[100svh] flex items-center">
      <div className="absolute inset-0 bg-grid-fine fade-radial opacity-80" aria-hidden="true" />
      <div className="absolute -top-40 -right-40 w-[720px] h-[720px] rounded-full bg-[radial-gradient(circle,rgba(22,119,216,0.16),transparent_65%)]" aria-hidden="true" />
      <div className="absolute -bottom-48 -left-32 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(13,148,136,0.12),transparent_65%)]" aria-hidden="true" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-10 xl:gap-16 items-center">
          {/* Copy */}
          <div className="lg:col-span-7">
            <motion.div {...fadeUp(0)}>
              <Eyebrow className="mb-7">Ahmedabad, India · Since 2008</Eyebrow>
            </motion.div>

            <AnimatedHeadline
              className="text-[3rem] sm:text-7xl lg:text-[4.1rem] xl:text-[5.1rem] font-extrabold tracking-[-0.045em] leading-[0.98] text-navy"
              lines={["Advancing", <span key="g1" className="text-gradient">Pharmaceutical</span>, <span key="g2" className="text-gradient">Science.</span>]}
            />

            <motion.p {...fadeUp(0.45)} className="mt-8 text-xl sm:text-2xl font-semibold tracking-tight text-ink">
              Delivering healthcare possibilities.
            </motion.p>
            <motion.p {...fadeUp(0.55)} className="mt-4 text-[17px] sm:text-lg text-slate-600 leading-[1.7] max-w-xl">
              NovaCure Pharma develops and manufactures oral, liquid and topical formulations, combining research-led product development,
              quality-driven manufacturing and international partnerships.
            </motion.p>

            <motion.div {...fadeUp(0.65)} className="mt-10 flex flex-col sm:flex-row gap-3.5">
              <ButtonLink href="/products" variant="gradient" size="lg" className="font-bold">
                Explore Portfolio <ArrowRight className="w-4 h-4" />
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline" size="lg" className="font-bold">
                Partner With Us
              </ButtonLink>
            </motion.div>

            <motion.dl {...fadeUp(0.8)} className="mt-14 grid grid-cols-3 max-w-xl divide-x divide-slate-200">
              {stats.map((s, i) => (
                <div key={s.label} className={`flex flex-col-reverse ${i === 0 ? "pr-4" : "px-4 sm:px-6"}`}>
                  <dt className="mt-2 text-xs sm:text-[13px] font-medium text-slate-500 leading-snug">{s.label}</dt>
                  <dd className="text-3xl sm:text-[2.5rem] font-extrabold tracking-[-0.03em] text-navy leading-none">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </dd>
                </div>
              ))}
            </motion.dl>

            <motion.p {...fadeUp(0.9)} className="mt-8 text-xs text-slate-500">
              Fictional demonstration company · Illustrative content only
            </motion.p>
          </div>

          {/* Image composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[480px] lg:max-w-none">
              <motion.div
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                animate={{ clipPath: "inset(0% 0 0 0)" }}
                transition={{ duration: 1.3, delay: 0.25, ease: EASE }}
                className="relative aspect-[4/5] rounded-[36px] overflow-hidden shadow-[0_40px_90px_-30px_rgba(7,27,54,0.45)]"
              >
                <motion.div className="absolute inset-0" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.8, delay: 0.25, ease: EASE }}>
                  <Image
                    src="/images/photos/lab-scientists.webp"
                    alt="Scientists working with a microscope in a research laboratory"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    className="object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent" />
              </motion.div>

              {/* Secondary image */}
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1, delay: 0.9, ease: EASE }}
                className="absolute -left-2 sm:-left-14 -bottom-10 w-32 sm:w-48 aspect-square rounded-[28px] overflow-hidden ring-[6px] ring-white shadow-[0_24px_50px_-20px_rgba(7,27,54,0.45)]"
              >
                <Image src="/images/photos/tablets-blue.webp" alt="" fill sizes="200px" className="object-cover" />
              </motion.div>

              {/* Floating data card */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 1.05, ease: EASE }}
                className="absolute right-3 sm:-right-8 top-6 sm:top-10 w-48 sm:w-60 rounded-3xl glass-panel bg-white/95 p-4 shadow-[0_24px_60px_-24px_rgba(7,27,54,0.35)]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">Dissolution profile</p>
                  <span className="text-[10px] font-semibold text-teal-dark bg-teal-light px-2 py-0.5 rounded-full">Illustrative</span>
                </div>
                <svg viewBox="0 0 100 64" className="mt-3 w-full h-16" aria-hidden="true">
                  {[16, 32, 48].map((y) => (
                    <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="#E2E8F0" strokeWidth="0.6" strokeDasharray="2 2" />
                  ))}
                  <defs>
                    <linearGradient id="hero-curve" x1="0" x2="1">
                      <stop offset="0%" stopColor="#0A66C2" />
                      <stop offset="100%" stopColor="#0D9488" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d={CURVE}
                    fill="none"
                    stroke="url(#hero-curve)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.6, delay: 1.4, ease: "easeInOut" }}
                  />
                </svg>
                <p className="mt-1 text-[22px] font-extrabold text-navy tracking-tight leading-none">
                  94%<span className="ml-1.5 text-[11px] font-semibold text-slate-500">released at 30 min</span>
                </p>
              </motion.div>

              {/* Location chip */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 1.2, ease: EASE }}
                className="absolute right-4 sm:right-8 -bottom-6 flex items-center gap-3 rounded-2xl bg-navy text-white pl-3 pr-4 py-3 shadow-[0_20px_40px_-16px_rgba(7,27,54,0.6)]"
              >
                <span className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-teal-300" />
                </span>
                <span>
                  <span className="block text-sm font-bold leading-tight">{companyStats.facilitiesInIndia} facilities in India</span>
                  <span className="block text-[11px] text-slate-300">Offices in London &amp; Boston</span>
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
