"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Dna, FlaskConical, Microscope } from "lucide-react";
import Container from "../ui/Container";
import ButtonLink from "../ui/ButtonLink";
import { companyStats } from "@/data/company";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { type: "spring" as const, stiffness: 90, damping: 20 },
    },
  };

  const stats = [
    { label: "Years of Formulation Science", value: `${companyStats.yearsOfOperation}` },
    { label: "Formulations Developed", value: `${companyStats.formulationsDeveloped}+` },
    { label: "Partner Markets", value: `${companyStats.partnerMarkets}+` },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-16 bg-slate-50/50">
      {/* Background Image & Overlay Gradients */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <Image
          src="/images/photos/lab-cleanroom.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85 blur-[1px]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/10 z-10" />
        <div className="absolute inset-0 bg-dot-grid opacity-50 z-10" />
      </div>

      {/* Ambient glow */}
      <div className="absolute top-[20%] right-[10%] w-[350px] h-[350px] bg-primary/10 rounded-full blur-[100px] z-20 pointer-events-none animate-pulse-subtle" />
      <div className="absolute bottom-[10%] left-[5%] w-[300px] h-[300px] bg-teal-accent/10 rounded-full blur-[100px] z-20 pointer-events-none animate-pulse-subtle" />

      {/* Floating scientific elements (restrained) */}
      <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden select-none" aria-hidden="true">
        <motion.div
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[22%] right-[9%] w-15 h-15 rounded-[20px] glass-panel hidden md:flex items-center justify-center shadow-xl border border-white/60"
        >
          <Dna className="w-7 h-7 text-primary" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 16, 0], rotate: [-4, 4, -4] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[18%] right-[16%] w-14 h-14 rounded-2xl glass-panel hidden lg:flex items-center justify-center shadow-lg border border-white/60"
        >
          <FlaskConical className="w-6 h-6 text-teal-accent" />
        </motion.div>
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[46%] right-[4%] w-13 h-13 rounded-2xl glass-panel hidden xl:flex items-center justify-center shadow-md border border-white/60"
        >
          <Microscope className="w-6 h-6 text-primary" />
        </motion.div>
      </div>

      {/* Hero Content */}
      <Container className="relative z-30 pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-9 xl:col-span-8 flex flex-col items-start"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/5 backdrop-blur-md border border-slate-900/10 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-teal-accent animate-pulse" />
              <span className="text-[11px] font-bold text-slate-800 tracking-[0.14em] uppercase">
                Headquartered in Ahmedabad, India
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight text-slate-950 leading-[1.05] mb-6"
            >
              Advancing Pharmaceutical Science.{" "}
              <span className="bg-gradient-to-r from-primary via-primary to-teal-accent bg-clip-text text-transparent">
                Delivering Healthcare Possibilities.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed mb-10 max-w-2xl"
            >
              NovaCure Pharma develops and manufactures oral, liquid and topical formulations, combining
              research-led product development, quality-driven manufacturing and international partnerships.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-14 w-full sm:w-auto">
              <ButtonLink href="/products" variant="primary" size="lg" className="w-full sm:w-auto font-bold shadow-lg shadow-primary/20">
                Explore Portfolio <ArrowRight className="w-4 h-4" />
              </ButtonLink>
              <ButtonLink href="/contact" variant="glass" size="lg" className="w-full sm:w-auto font-bold">
                Partner With Us
              </ButtonLink>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 sm:gap-10 pt-8 border-t border-slate-200/60 w-full max-w-xl"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">{stat.value}</span>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mt-1.5">{stat.label}</span>
                </div>
              ))}
            </motion.div>

            <motion.p variants={itemVariants} className="mt-8 text-[11px] text-slate-500">
              Fictional demonstration company · Illustrative content only
            </motion.p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
