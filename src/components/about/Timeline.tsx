"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";

interface Milestone {
  year: number;
  title: string;
  description: string;
}

/** Photographs attached to selected milestones. */
const milestoneImages: Record<number, { src: string; alt: string }> = {
  2008: { src: "/images/photos/tablets-blue.webp", alt: "White tablets on a blue surface" },
  2014: { src: "/images/photos/bottling-line.webp", alt: "Bottles moving along an automated production line" },
  2017: { src: "/images/photos/research-analytical.webp", alt: "Analyst preparing samples in an analytical laboratory" },
};

const EASE = [0.16, 1, 0.3, 1] as const;

/** Editorial milestone timeline whose connecting line fills as the reader scrolls. */
export default function Timeline({ items }: { items: Milestone[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <ol ref={ref} className="relative mt-20 max-w-5xl mx-auto">
      <span className="absolute left-[15px] md:left-1/2 top-2 bottom-2 w-px bg-white/10" aria-hidden="true" />
      <motion.span
        style={{ scaleY: progress }}
        className="absolute left-[15px] md:left-1/2 top-2 bottom-2 w-px origin-top bg-gradient-to-b from-[#5EB0FF] via-teal-300 to-teal-300"
        aria-hidden="true"
      />
      {items.map((m, i) => {
        const left = i % 2 === 0;
        const img = milestoneImages[m.year];
        return (
          <li key={m.year} className="relative pl-12 md:pl-0 pb-16 last:pb-0 md:grid md:grid-cols-2 md:gap-16">
            {/* Marker */}
            <motion.span
              className="absolute left-[8px] md:left-1/2 md:-translate-x-1/2 top-4 w-[15px] h-[15px] rounded-full border-2 border-white/25 bg-navy"
              initial={{ scale: 0.6 }}
              whileInView={{ scale: 1, borderColor: "#2DD4BF", backgroundColor: "#0D9488", boxShadow: "0 0 0 6px rgba(45,212,191,0.15)" }}
              viewport={{ once: true, margin: "-45% 0px -45% 0px" }}
              transition={{ duration: 0.5, ease: EASE }}
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, x: left ? -28 : 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: EASE }}
              className={left ? "md:col-start-1 md:text-right md:pr-4" : "md:col-start-2 md:pl-4"}
            >
              <p className="text-6xl sm:text-7xl font-extrabold tracking-[-0.05em] leading-none text-gradient-light tabular-nums">{m.year}</p>
              <h3 className="mt-4 text-xl sm:text-2xl font-bold tracking-tight text-white">{m.title}</h3>
              <p className={`mt-3 text-[15px] leading-[1.75] text-slate-300 max-w-md ${left ? "md:ml-auto" : ""}`}>{m.description}</p>
            </motion.div>
            {img && (
              <motion.div
                initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1, delay: 0.15, ease: EASE }}
                className={`relative mt-6 md:mt-2 aspect-[16/10] rounded-3xl overflow-hidden border border-white/10 ${
                  left ? "md:col-start-2 md:row-start-1" : "md:col-start-1 md:row-start-1"
                }`}
              >
                <Image src={img.src} alt={img.alt} fill sizes="(max-width: 768px) 90vw, 40vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
              </motion.div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
