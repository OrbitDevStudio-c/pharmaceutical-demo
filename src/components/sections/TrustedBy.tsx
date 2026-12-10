import React from "react";
import { BookOpenCheck, ClipboardCheck, FileCheck2, ShieldCheck } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import ArrowLink from "../ui/ArrowLink";

const frameworks = [
  { name: "WHO GMP", desc: "Good manufacturing practice", icon: ShieldCheck },
  { name: "ICH Q8–Q10", desc: "Development, risk & quality systems", icon: BookOpenCheck },
  { name: "ISO 9001", desc: "Quality management principles", icon: ClipboardCheck },
  { name: "ALCOA+", desc: "Good documentation practice", icon: FileCheck2 },
];

export default function TrustedBy() {
  return (
    <section className="relative bg-white border-y border-slate-200/70">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 py-10 lg:py-12">
          <Reveal variant="fade" className="lg:col-span-3">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-slate-500 leading-relaxed">
              Quality frameworks our practices are modelled on
            </p>
            <ArrowLink href="/manufacturing#standards" className="mt-3 text-xs">
              How we describe standards
            </ArrowLink>
          </Reveal>
          <ul className="lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-y-8">
            {frameworks.map((f, i) => {
              const Icon = f.icon;
              return (
                <Reveal as="li" key={f.name} delay={i * 0.08} className="flex items-start gap-3.5 md:px-6 md:border-l md:border-slate-200/80">
                  <Icon className="w-6 h-6 text-primary shrink-0 mt-0.5" strokeWidth={1.6} />
                  <span>
                    <span className="block text-base font-extrabold tracking-tight text-navy">{f.name}</span>
                    <span className="block text-xs text-slate-500 mt-0.5 leading-snug">{f.desc}</span>
                  </span>
                </Reveal>
              );
            })}
          </ul>
        </div>
        <p className="pb-6 -mt-2 text-[11px] text-slate-400">
          Industry frameworks shown for context. NovaCure is a fictional company and holds no certifications.
        </p>
      </Container>
    </section>
  );
}
