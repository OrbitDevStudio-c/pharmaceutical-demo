"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { pipeline, pipelineStages } from "@/data/research";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Pipeline visualised as a stage chart: gridlines per stage, animated progress bars, expandable details. */
export default function PipelineChart() {
  const [open, setOpen] = useState<string | null>(pipeline[0]?.code ?? null);
  const stageCount = pipelineStages.length;

  return (
    <div className="rounded-[32px] bg-white border border-slate-200/70 shadow-[0_30px_70px_-45px_rgba(7,27,54,0.45)] overflow-hidden">
      {/* Stage header */}
      <div className="hidden md:grid grid-cols-[240px_1fr] border-b border-slate-200/80 bg-slate-50/80">
        <span className="px-7 py-4 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Programme</span>
        <div className="grid" style={{ gridTemplateColumns: `repeat(${stageCount}, minmax(0, 1fr))` }}>
          {pipelineStages.map((s, i) => (
            <span key={s} className="px-3 py-4 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 border-l border-slate-200/80">
              <span className="text-primary tabular-nums mr-1.5">{i + 1}</span>
              {s}
            </span>
          ))}
        </div>
      </div>

      <ul>
        {pipeline.map((p, row) => {
          const stageIndex = pipelineStages.indexOf(p.stage);
          const pct = ((stageIndex + 1) / stageCount) * 100;
          const isOpen = open === p.code;
          return (
            <li key={p.code} className="border-b border-slate-100 last:border-b-0">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : p.code)}
                aria-expanded={isOpen}
                aria-controls={`pl-${p.code}`}
                className="group w-full grid grid-cols-1 md:grid-cols-[240px_1fr] text-left cursor-pointer hover:bg-slate-50/70 transition-colors"
              >
                <span className="px-6 md:px-7 pt-5 md:py-5 flex items-start justify-between gap-3">
                  <span>
                    <span className="block text-sm font-extrabold text-primary tabular-nums">{p.code}</span>
                    <span className="block mt-1 font-bold text-navy leading-snug">{p.area}</span>
                    <span className="block text-xs text-slate-500 mt-0.5 leading-snug">{p.dosageForm}</span>
                  </span>
                  <ChevronDown className={`md:hidden w-4 h-4 mt-1 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </span>
                <span className="relative block px-6 md:px-0 py-5">
                  {/* Stage gridlines */}
                  <span className="hidden md:grid absolute inset-0" style={{ gridTemplateColumns: `repeat(${stageCount}, minmax(0, 1fr))` }} aria-hidden="true">
                    {pipelineStages.map((s) => (
                      <span key={s} className="border-l border-slate-200/70" />
                    ))}
                  </span>
                  <span
                    className="relative flex items-center h-full md:px-3"
                    role="img"
                    aria-label={`Current stage: ${p.stage} (${stageIndex + 1} of ${stageCount})`}
                  >
                    <span className="relative w-full h-3 md:h-3.5 rounded-full bg-slate-100 md:bg-transparent">
                      <motion.span
                        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-primary via-blue-2 to-teal-accent shadow-[0_6px_16px_-6px_rgba(10,102,194,0.6)]"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 1.2, delay: 0.1 + row * 0.08, ease: EASE }}
                      >
                        <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-5 h-5 rounded-full bg-white border-[3px] border-teal-accent" />
                      </motion.span>
                    </span>
                  </span>
                  <span className="md:hidden mt-2 block text-[11px] font-bold uppercase tracking-[0.12em] text-teal-dark">{p.stage}</span>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`pl-${p.code}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 md:pl-[268px] md:pr-8 pb-6 flex flex-col md:flex-row md:items-start gap-3 md:gap-6">
                      <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.12em] text-teal-dark bg-teal-light px-2.5 py-1 rounded-full w-fit">
                        {p.stage}
                      </span>
                      <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">{p.description}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
