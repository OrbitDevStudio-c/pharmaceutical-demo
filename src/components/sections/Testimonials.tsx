"use client";

import React from "react";
import { Star, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import Container from "../ui/Container";

export default function Testimonials() {
  const reviews = [
    {
      name: "Dr. Helen Brooks",
      role: "Head of Procurement",
      org: "Meridian Health Distribution",
      text: "The technical documentation package arrived complete and well organised, which made our supplier qualification far simpler than usual.",
      initials: "HB",
      border: "hover:border-blue-300/40",
      glow: "hover:shadow-blue-500/5",
    },
    {
      name: "Rahul Verma",
      role: "Director, Supply Chain",
      org: "Lotus Pharmacy Network",
      text: "Clear communication on lead times and a quality team that responds to queries quickly. That reliability is what we value most in a manufacturing partner.",
      initials: "RV",
      border: "hover:border-teal-300/40",
      glow: "hover:shadow-teal-500/5",
    },
    {
      name: "Dr. Amara Okafor",
      role: "R&D Partnerships Lead",
      org: "Eastgate Pharmaceuticals",
      text: "Their formulation scientists shared development data openly and explained the reasoning behind each formulation decision. A genuinely collaborative team.",
      initials: "AO",
      border: "hover:border-purple-300/40",
      glow: "hover:shadow-purple-500/5",
    },
  ];

  return (
    <section className="py-32 bg-white overflow-hidden relative">
      <div className="absolute inset-0 bg-dot-grid opacity-30 select-none pointer-events-none" />
      
      <Container>
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto mb-20">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary mb-4 bg-primary-light px-3.5 py-1.5 rounded-full">
            Partner Stories
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
            What Partners Value in NovaCure
          </h2>
          <p className="text-slate-600 mt-4 leading-relaxed">
            Illustrative feedback from fictional procurement, supply chain and research partners.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((rev, index) => (
            <motion.div
              key={rev.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              whileHover={{ y: -6 }}
              className={`p-8 rounded-3xl bg-slate-50/60 backdrop-blur-md border border-slate-200/40 shadow-sm transition-all duration-500 flex flex-col justify-between group border-glow ${rev.border} ${rev.glow}`}
            >
              <div>
                {/* Rating stars & Quote Icon */}
                <div className="flex justify-between items-center mb-8">
                  <div className="flex gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <MessageSquare className="w-5 h-5 text-slate-300 transition-transform duration-500 group-hover:scale-110" />
                </div>
                
                {/* Quote Text */}
                <p className="text-slate-700 text-[15px] leading-relaxed mb-8">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              {/* Profile details */}
              <div className="flex items-center gap-4 border-t border-slate-200/40 pt-6">
                <div className="w-12 h-12 rounded-2xl bg-primary-light text-primary flex items-center justify-center font-extrabold text-sm shrink-0 shadow-inner">
                  {rev.initials}
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-900 leading-none mb-1.5">{rev.name}</h4>
                  <p className="text-[11px] font-bold text-teal-dark uppercase tracking-wider leading-none">
                    {rev.role}
                  </p>
                  <p className="text-slate-500 text-xs leading-none mt-1.5">{rev.org} (fictional)</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
