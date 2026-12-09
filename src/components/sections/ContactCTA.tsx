import React from "react";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Container from "../ui/Container";
import EnquiryForm from "../forms/EnquiryForm";
import { offices } from "@/data/company";

export default function ContactCTA() {
  return (
    <section id="contact" className="py-28 bg-white overflow-hidden relative">
      <div className="absolute top-[10%] right-[-10%] w-[450px] h-[450px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[350px] h-[350px] bg-teal-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-dot-grid opacity-30 select-none pointer-events-none" />

      <Container className="relative z-10">
        <div className="bg-slate-950 text-white rounded-[40px] overflow-hidden shadow-2xl border border-slate-900 relative">
          <div className="absolute inset-0 bg-dot-grid-dark opacity-15 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 p-6 sm:p-12 lg:p-16 relative z-10">
            <div className="lg:col-span-5 flex flex-col">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-300 mb-5 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full w-fit">
                Partner With NovaCure
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.1]">
                Licensing, Manufacturing and Distribution Partnerships
              </h2>
              <p className="text-slate-400 leading-relaxed mt-6 max-w-lg">
                Whether you are a pharmaceutical company, distributor or healthcare organisation, our business
                development team can share technical documentation and discuss your requirements.
              </p>

              <ul className="flex flex-col gap-5 my-10">
                {offices.map((o) => (
                  <li key={o.city} className="flex gap-4 items-start">
                    <span className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-teal-accent shrink-0">
                      <MapPin className="w-4.5 h-4.5" />
                    </span>
                    <div className="text-sm">
                      <p className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.12em]">{o.name}</p>
                      <p className="font-semibold text-white mt-0.5">{o.address}</p>
                      <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-slate-400">
                        <span className="inline-flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> {o.email}</span>
                        {o.phone && <span className="inline-flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> {o.phone}</span>}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <Link href="/contact" className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-teal-300 hover:text-teal-200">
                Visit the contact page <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8">
                <EnquiryForm tone="dark" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
