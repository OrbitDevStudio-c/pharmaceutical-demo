import React from "react";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Container from "../ui/Container";
import EnquiryForm from "../forms/EnquiryForm";
import Eyebrow from "../ui/Eyebrow";
import Gradient from "../ui/Gradient";
import { offices } from "@/data/company";

export default function ContactCTA() {
  return (
    <section id="contact" className="py-24 sm:py-28 bg-white overflow-hidden relative">

      <Container className="relative z-10">
        <div className="bg-navy-glow text-white rounded-[40px] overflow-hidden shadow-[0_50px_100px_-40px_rgba(7,27,54,0.6)] relative">
          <div className="absolute inset-0 bg-grid-fine-dark fade-radial opacity-70 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 p-6 sm:p-12 lg:p-16 relative z-10">
            <div className="lg:col-span-5 flex flex-col">
              <Eyebrow tone="dark" className="mb-6">
                Partner with NovaCure
              </Eyebrow>
              <h2 className="text-[2.1rem] sm:text-5xl lg:text-[3rem] font-extrabold tracking-[-0.035em] leading-[1.05]">
                Let&apos;s build your next <Gradient tone="dark">partnership</Gradient>.
              </h2>
              <p className="text-slate-300 text-[17px] leading-[1.7] mt-6 max-w-lg">
                Whether you are a pharmaceutical company, distributor or healthcare organisation, our business
                development team can share technical documentation and discuss your requirements.
              </p>

              <ul className="flex flex-col gap-5 my-10">
                {offices.map((o) => (
                  <li key={o.city} className="flex gap-4 items-start">
                    <span className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-teal-300 shrink-0">
                      <MapPin className="w-4.5 h-4.5" />
                    </span>
                    <div className="text-sm">
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.14em]">{o.city} · {o.name}</p>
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
              <div className="bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-[28px] p-6 sm:p-8">
                <EnquiryForm tone="dark" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
