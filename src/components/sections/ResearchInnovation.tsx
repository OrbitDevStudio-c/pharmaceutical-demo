"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, ArrowRight, BarChart2 } from "lucide-react";
import Container from "../ui/Container";
import ButtonLink from "../ui/ButtonLink";

export default function ResearchInnovation() {
  const [activeStep, setActiveStep] = useState(0);


  const timelineSteps = [
    {
      phase: "Preformulation & Design",
      desc: "Characterising solubility, solid form, particle properties and excipient compatibility before formulation begins.",
      detail: "Thermal analysis, X-ray powder diffraction and stress-stability screens flag risks early.",
    },
    {
      phase: "Formulation Development",
      desc: "Designing prototype formulations and processes, then defining robust ranges with designed experiments.",
      detail: "Critical quality attributes such as dissolution, hardness and content uniformity guide every decision.",
    },
    {
      phase: "Analytical & Stability Evaluation",
      desc: "Validated stability-indicating methods and ICH-based stability studies support shelf life and packaging.",
      detail: "Long-term, intermediate and accelerated conditions cover markets across multiple climatic zones.",
    },
    {
      phase: "Technology Transfer",
      desc: "Scale-up through the Hyderabad pilot plant and transfer to commercial manufacturing in Vadodara.",
      detail: "Transfer packages define critical process parameters, equipment equivalence and acceptance criteria.",
    },
  ];

  return (
    <section id="research" className="py-32 bg-white overflow-hidden relative border-b border-slate-100">
      <div className="absolute inset-0 bg-dot-grid opacity-30 select-none pointer-events-none" />
      
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Image, Stats, & SVG Scientific Graph */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col gap-8"
          >
            {/* Laboratory Image with absolute glow layer */}
            <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden shadow-2xl border border-slate-200/50 group">
              <Image
                src="/images/photos/research-analytical.webp"
                alt="Analytical development laboratory"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-transform duration-700 group-hover:scale-103"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent" />
            </div>

            {/* Scientific Visualization Chart: Drug Stability Graph */}
            <div className="p-6 bg-slate-950 text-white rounded-3xl border border-slate-800 shadow-xl flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                  <BarChart2 className="w-4 h-4 text-teal-accent" />
                  Illustrative dissolution profile
                </span>
                <span className="text-[9px] font-bold text-teal-accent bg-teal-accent/10 px-2 py-0.5 rounded">
                  Programme NCR-211
                </span>
              </div>
              
              {/* Vector graph layout */}
              <div className="h-32 relative flex items-end">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40">
                  {/* Grid Lines */}
                  <line x1="0" y1="10" x2="100" y2="10" stroke="rgba(255,255,255,0.05)" strokeWidth="0.2" />
                  <line x1="0" y1="20" x2="100" y2="20" stroke="rgba(255,255,255,0.05)" strokeWidth="0.2" />
                  <line x1="0" y1="30" x2="100" y2="30" stroke="rgba(255,255,255,0.05)" strokeWidth="0.2" />
                  
                  {/* Curve path representing bioavailability rise/fall */}
                  <motion.path
                    d="M 0,38 C 18,30 32,12 55,7 S 85,4 100,4"
                    fill="none"
                    stroke="url(#grad)"
                    strokeWidth="1.2"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                  />

                  {/* Pulsing coordinate circle on graph */}
                  <circle cx="55" cy="7" r="1.5" fill="#0d9488" />
                  <circle cx="55" cy="7" r="3" fill="none" stroke="#0d9488" strokeWidth="0.5" />

                  <defs>
                    <linearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#0A66C2" />
                      <stop offset="50%" stopColor="#0D9488" />
                      <stop offset="100%" stopColor="#6366F1" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="flex justify-between text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                <span>0 h</span>
                <span>4 h</span>
                <span>8 h</span>
                <span>12 h · % released</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Dynamic Timeline Explorer */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-teal-accent mb-3 bg-teal-light px-3.5 py-1.5 rounded-full">
              Development Lifecycle
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight mb-6">
              From Molecule to Manufacturable Medicine
            </h2>
            <p className="text-slate-600 font-medium leading-relaxed mb-8 max-w-xl">
              A structured development lifecycle takes each product from preformulation through formulation, analytical evaluation and stability assessment to commercial readiness.
            </p>

            {/* Timeline selector layout */}
            <div className="flex flex-col gap-4 w-full">
              {timelineSteps.map((step, index) => {
                const isActive = activeStep === index;
                return (
                  <button
                    type="button"
                    key={step.phase}
                    onClick={() => setActiveStep(index)}
                    aria-expanded={isActive}
                    className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex gap-4 text-left w-full ${
                      isActive
                        ? "bg-slate-50 border-slate-200 shadow-sm"
                        : "bg-transparent border-transparent hover:bg-slate-50/50"
                    }`}
                  >
                    <span className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 text-sm font-bold transition-colors ${
                      isActive ? "bg-primary border-primary text-white" : "border-slate-300 text-slate-400"
                    }`}>
                      {index + 1}
                    </span>
                    
                    <span className="flex-1 block">
                      <span className="text-sm font-extrabold text-slate-900 mb-1 flex items-center gap-2">
                        {step.phase}
                        {isActive && <Activity className="w-3.5 h-3.5 text-primary" />}
                      </span>
                      <span className="block text-sm text-slate-600 leading-relaxed">
                        {step.desc}
                      </span>
                      
                      {/* Expanded Active Detail */}
                      <AnimatePresence>
                        {isActive && (
                          <motion.span
                            initial={{ height: 0, opacity: 0, marginTop: 0 }}
                            animate={{ height: "auto", opacity: 1, marginTop: 12 }}
                            exit={{ height: 0, opacity: 0, marginTop: 0 }}
                            transition={{ duration: 0.2 }}
                            className="block overflow-hidden border-t border-slate-200/60 pt-3"
                          >
                            <span className="block text-xs text-slate-600 leading-relaxed">
                              {step.detail}
                            </span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                  </button>
                );
              })}
            </div>

            <ButtonLink href="/research" variant="outline" className="mt-8">
              Explore research & development <ArrowRight className="w-4 h-4" />
            </ButtonLink>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
