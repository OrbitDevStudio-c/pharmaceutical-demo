import React from "react";
import Link from "next/link";
import { ArrowRight, Building2, FlaskConical, Globe, Package } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import PresenceMap from "../maps/PresenceMap";
import { companyStats, offices } from "@/data/company";

export default function WorldMap() {
  const snapshot = [
    { icon: Building2, label: "Facilities in India", value: `${companyStats.facilitiesInIndia}` },
    { icon: Globe, label: "International offices", value: `${offices.length - 1}` },
    { icon: Package, label: "Partner markets", value: `${companyStats.partnerMarkets}+` },
    { icon: FlaskConical, label: "Scientists", value: `${companyStats.scientists}+` },
  ];

  return (
    <section id="global-map" className="py-28 bg-slate-50 relative overflow-hidden border-b border-slate-100">
      <div className="absolute inset-0 bg-dot-grid opacity-30 select-none pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeading
          align="center"
          eyebrow="Global Presence"
          title="Rooted in India, Partnering Internationally"
          description="Corporate headquarters, manufacturing, research and quality laboratories in India, with business offices in London and Boston."
          className="mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-9">
            <PresenceMap />
          </div>

          <div className="lg:col-span-3 flex flex-col gap-6">
            <div className="rounded-[24px] bg-white border border-slate-200/60 p-6 shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">Network snapshot</p>
              <dl className="mt-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
                {snapshot.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <dt className="text-xs text-slate-500">{label}</dt>
                      <dd className="text-xl font-extrabold text-slate-950 leading-tight">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-[11px] text-slate-400">Illustrative figures for a fictional company.</p>
            </div>

            <div className="rounded-[24px] bg-slate-900 border border-slate-800 p-6 text-white shadow-lg flex-1 flex flex-col">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">Offices</p>
              <ul className="mt-4 flex flex-col gap-3 text-sm">
                {offices.map((o) => (
                  <li key={o.city}>
                    <p className="font-bold">{o.city}, {o.country}</p>
                    <p className="text-xs text-slate-400">{o.name}</p>
                  </li>
                ))}
              </ul>
              <Link href="/about#global-presence" className="mt-auto pt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-300 hover:text-teal-200">
                Explore our presence <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
