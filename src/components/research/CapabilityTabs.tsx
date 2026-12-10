"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Beaker, FlaskConical, Gauge, Layers, ThermometerSun } from "lucide-react";
import { capabilities } from "@/data/research";

const icons = {
  formulation: FlaskConical,
  analytical: Beaker,
  delivery: Layers,
  process: Gauge,
  stability: ThermometerSun,
} as const;

const images: Record<keyof typeof icons, { src: string; alt: string }> = {
  formulation: { src: "/images/photos/tablets-blue.webp", alt: "White tablets on a blue surface" },
  analytical: { src: "/images/photos/research-analytical.webp", alt: "Researcher preparing samples in an analytical laboratory" },
  delivery: { src: "/images/photos/capsules.webp", alt: "Two-tone capsules" },
  process: { src: "/images/photos/bottling-line.webp", alt: "Automated bottle line in a production area" },
  stability: { src: "/images/photos/microscope-qc.webp", alt: "Microscope examination of a sample" },
};

export default function CapabilityTabs() {
  const [activeId, setActiveId] = useState(capabilities[0].id);
  const active = capabilities.find((c) => c.id === activeId) ?? capabilities[0];

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = capabilities[(index + dir + capabilities.length) % capabilities.length];
    setActiveId(next.id);
    document.getElementById(`cap-tab-${next.id}`)?.focus();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div role="tablist" aria-orientation="vertical" aria-label="Research capabilities" className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
        {capabilities.map((c, i) => {
          const Icon = icons[c.id as keyof typeof icons];
          const selected = c.id === activeId;
          return (
            <button
              key={c.id}
              id={`cap-tab-${c.id}`}
              role="tab"
              aria-selected={selected}
              aria-controls={`cap-panel-${c.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(c.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`shrink-0 flex items-center gap-3 rounded-2xl px-4 py-3.5 text-left transition-colors cursor-pointer border ${
                selected
                  ? "bg-white text-slate-950 border-white shadow-lg"
                  : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${selected ? "bg-brand-gradient text-white" : "bg-white/10"}`}>
                <Icon className="w-4.5 h-4.5" />
              </span>
              <span className="text-sm font-semibold whitespace-nowrap">{c.title}</span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            id={`cap-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`cap-tab-${active.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="h-full rounded-[28px] bg-white/[0.04] border border-white/10 overflow-hidden"
          >
            <div className="relative aspect-[21/8] overflow-hidden">
              <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}>
                <Image
                  src={images[active.id as keyof typeof images].src}
                  alt={images[active.id as keyof typeof images].alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
            </div>
            <div className="p-7 sm:p-9 -mt-10 relative">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-300">{active.lead}</p>
            <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{active.title}</h3>
            <p className="mt-4 text-slate-300 leading-relaxed">{active.description}</p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400 mb-3">Key activities</p>
                <ul className="space-y-2.5">
                  {active.activities.map((a) => (
                    <li key={a} className="flex gap-2.5 text-sm text-slate-200">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0" /> {a}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400 mb-3">Techniques & conditions</p>
                <ul className="flex flex-wrap gap-2">
                  {active.techniques.map((t) => (
                    <li key={t} className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/10 text-slate-100 border border-white/10">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
