"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Droplet, FlaskRound, Layers, Leaf, Pill, Pipette, Syringe } from "lucide-react";
import Container from "../ui/Container";
import ButtonLink from "../ui/ButtonLink";
import { productCategories, productsInCategory, type CategorySlug } from "@/data/products";

const style: Record<CategorySlug, { icon: typeof Pill; color: string; bg: string }> = {
  tablets: { icon: Pill, color: "text-blue-600", bg: "bg-blue-50/70" },
  capsules: { icon: Layers, color: "text-teal-600", bg: "bg-teal-50/70" },
  "oral-liquids": { icon: Droplet, color: "text-sky-600", bg: "bg-sky-50/70" },
  injectables: { icon: Syringe, color: "text-indigo-600", bg: "bg-indigo-50/70" },
  topicals: { icon: Pipette, color: "text-purple-600", bg: "bg-purple-50/70" },
  nutraceuticals: { icon: Leaf, color: "text-emerald-600", bg: "bg-emerald-50/70" },
  intermediates: { icon: FlaskRound, color: "text-slate-700", bg: "bg-slate-100" },
};

export default function ProductCategories() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
  };
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 80, damping: 15 } },
  };

  return (
    <section id="products" className="py-28 bg-slate-50 relative overflow-hidden border-b border-slate-100">
      <div className="absolute inset-0 bg-dot-grid opacity-30 select-none pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-teal-dark mb-4 bg-teal-light px-3.5 py-1.5 rounded-full">
              Products & Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
              A B2B Portfolio Across Seven Product Categories
            </h2>
            <p className="text-slate-600 mt-4 leading-relaxed">
              Finished formulations and pharmaceutical intermediates for licensing, contract manufacturing and
              distribution partners, each with a downloadable technical datasheet.
            </p>
          </div>
          <ButtonLink href="/products" variant="primary" className="shrink-0">
            View full catalogue <ArrowRight className="w-4 h-4" />
          </ButtonLink>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {productCategories.map((cat, i) => {
            const { icon: Icon, color, bg } = style[cat.slug];
            const count = productsInCategory(cat.slug).length;
            return (
              <motion.div key={cat.slug} variants={cardVariants} className={i === 0 ? "lg:col-span-2" : ""}>
                <Link
                  href={`/products?category=${cat.slug}`}
                  className="h-full p-7 bg-white/80 backdrop-blur-md rounded-3xl border border-slate-200/60 shadow-[0_4px_30px_rgba(15,23,42,0.03)] transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:bg-white flex flex-col group border-glow"
                >
                  <div className={`w-12 h-12 rounded-2xl ${bg} ${color} flex items-center justify-center mb-5 transition-transform duration-500 group-hover:rotate-6`}>
                    <Icon className="w-5.5 h-5.5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-2">{cat.name}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">{cat.description}</p>
                  <span className="mt-auto flex items-center justify-between text-sm font-bold text-primary">
                    <span>
                      {count} product{count === 1 ? "" : "s"}
                    </span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
