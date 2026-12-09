"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpenCheck, ClipboardCheck, FileCheck2, ShieldCheck } from "lucide-react";
import Container from "../ui/Container";

const frameworks = [
  {
    name: "WHO GMP",
    desc: "Good manufacturing practice principles",
    icon: ShieldCheck,
    color: "text-blue-600",
    bg: "bg-blue-50/70",
  },
  {
    name: "ICH Q8–Q10",
    desc: "Development, risk & quality systems",
    icon: BookOpenCheck,
    color: "text-teal-600",
    bg: "bg-teal-50/70",
  },
  {
    name: "ISO 9001",
    desc: "Quality management principles",
    icon: ClipboardCheck,
    color: "text-indigo-600",
    bg: "bg-indigo-50/70",
  },
  {
    name: "ALCOA+",
    desc: "Good documentation practices",
    icon: FileCheck2,
    color: "text-sky-600",
    bg: "bg-sky-50/70",
  },
];

export default function TrustedBy() {
  return (
    <section className="py-16 bg-white relative overflow-hidden border-b border-slate-100">
      <div className="absolute inset-0 bg-dot-grid opacity-20" />
      <Container>
        <div className="flex flex-col items-center justify-center text-center mb-10 relative z-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
            Quality frameworks our practices are modelled on
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto relative z-10">
          {frameworks.map((f, index) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl glass-panel border border-slate-200/50 shadow-sm flex flex-col items-center text-center group border-glow"
              >
                <div className={`w-14 h-14 rounded-2xl ${f.bg} ${f.color} flex items-center justify-center mb-4 transition-transform duration-500 group-hover:rotate-6`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 mb-1">{f.name}</h3>
                <p className="text-xs text-slate-500 font-semibold leading-normal">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <p className="relative z-10 mt-8 text-center text-xs text-slate-500">
          Industry frameworks shown for context. NovaCure is a fictional company and holds no certifications.{" "}
          <Link href="/manufacturing#standards" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
            How we describe standards <ArrowRight className="w-3 h-3" />
          </Link>
        </p>
      </Container>
    </section>
  );
}
