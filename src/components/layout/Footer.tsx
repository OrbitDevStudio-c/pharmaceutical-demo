"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Info, Mail, MapPin, Phone, Send } from "lucide-react";
import Container from "../ui/Container";
import { DEMO_DISCLAIMER, company, offices } from "@/data/company";
import { footerNav } from "@/data/navigation";

const socials = [
  {
    name: "LinkedIn",
    path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
  },
  {
    name: "X",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    name: "YouTube",
    path: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z",
  },
];

function FooterColumn({ title, links }: { title: string; links: { name: string; href: string }[] }) {
  return (
    <div>
      <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.18em] mb-5">{title}</h4>
      <ul className="flex flex-col gap-3 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="group inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
              <span className="h-px w-0 bg-teal-300 transition-all duration-300 group-hover:w-3" aria-hidden="true" />
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");
  const hq = offices[0];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  return (
    <footer className="relative overflow-hidden bg-navy-deep text-slate-400 pt-20 sm:pt-24 pb-8">
      <div className="absolute inset-0 bg-navy-glow opacity-80 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 bg-grid-fine-dark opacity-40 fade-bottom pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-400/40 to-transparent" aria-hidden="true" />
      <p
        className="absolute -bottom-[0.18em] left-1/2 -translate-x-1/2 whitespace-nowrap text-[22vw] font-extrabold tracking-[-0.06em] leading-none text-white/[0.025] select-none pointer-events-none"
        aria-hidden="true"
      >
        NovaCure
      </p>

      <Container className="relative z-10">
        {/* Statement + newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-16 border-b border-white/10">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-teal-300">NovaCure Pharma</p>
            <p className="mt-5 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-white">
              Advancing <span className="text-gradient-light">pharmaceutical science</span>, from India to partners worldwide.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-6">
              <p className="text-sm font-bold text-white">Scientific insights newsletter</p>
              <p className="mt-1 text-sm">Quarterly articles on formulation science, quality and manufacturing.</p>
              {subscribed ? (
                <p className="mt-4 flex items-start gap-2 text-sm text-emerald-400" role="status">
                  <Check className="w-4 h-4 mt-0.5 shrink-0" />
                  Demonstration only: {email} has not been subscribed and no email will be sent.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="relative mt-4">
                  <label htmlFor="footer-email" className="sr-only">Email address</label>
                  <input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="name@organisation.com"
                    className="w-full bg-navy/80 border border-white/10 rounded-full py-3.5 pl-5 pr-36 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-teal-400/60 focus:ring-2 focus:ring-teal-400/20 transition"
                  />
                  <button
                    type="submit"
                    className="group absolute right-1.5 top-1.5 bottom-1.5 px-4 rounded-full bg-brand-gradient text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    aria-label="Subscribe (demonstration)"
                  >
                    Subscribe <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 py-14 border-b border-white/10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3 w-fit" aria-label="NovaCure Pharma home">
              <span className="relative w-12 h-12 rounded-2xl bg-white overflow-hidden shadow-[0_10px_30px_-10px_rgba(45,212,191,0.4)]">
                <Image src="/images/brand/novacure-mark.webp" alt="" fill sizes="48px" className="object-contain p-0.5" />
              </span>
              <span className="leading-none">
                <span className="block text-xl font-extrabold tracking-tight text-white">NovaCure</span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.24em] text-teal-300 mt-1">Pharma</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm">{company.footerSummary}</p>
            <div>
              <div className="flex gap-2.5">
                {socials.map((s) => (
                  <span
                    key={s.name}
                    role="img"
                    aria-label={`${s.name} (placeholder: no account in this demo)`}
                    title="Social channels are placeholders in this demonstration"
                    className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-400"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d={s.path} />
                    </svg>
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-slate-500">Social channels are placeholders in this demonstration.</p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <FooterColumn title="Company" links={footerNav.company} />
          </div>
          <div className="lg:col-span-2">
            <FooterColumn title="Products" links={footerNav.products} />
          </div>
          <div className="lg:col-span-2">
            <FooterColumn title="Research & Quality" links={footerNav.research} />
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.18em] mb-5">Contact</h4>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-teal-300" aria-hidden="true" />
                <span>{hq.address}</span>
              </li>
              <li className="flex gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-teal-300" aria-hidden="true" />
                <span className="break-all">{hq.email}</span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="w-4 h-4 mt-0.5 shrink-0 text-teal-300" aria-hidden="true" />
                <span>{offices[1].phone} (London)</span>
              </li>
              <li>
                <Link href="/contact" className="font-semibold text-white hover:text-teal-300 transition-colors">
                  All offices &rarr;
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="py-8 border-b border-white/10">
          <div className="flex gap-3 rounded-2xl border border-amber-300/15 bg-amber-300/[0.04] p-5">
            <Info className="w-5 h-5 shrink-0 text-amber-300 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-bold text-amber-100 uppercase tracking-[0.16em]">Demonstration disclaimer</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{DEMO_DISCLAIMER}</p>
            </div>
          </div>
        </div>

        {/* Bottom row: copyright + credit, and legal links */}
        <div className="flex flex-col xl:flex-row items-center justify-between gap-6 pt-8 text-[11px] font-medium text-slate-500">
          <div className="flex flex-col items-center xl:items-start gap-3 text-center xl:text-left">
            <p>© {new Date().getFullYear()} NovaCure Pharma (fictional). All rights reserved.</p>
            {/* Credit section for OrbitDev Studio */}
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <span>Engineering Digital Excellence for Life Sciences · Crafted in India by</span>
              <a href="https://orbit-dev-studio.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 shrink-0 hover:opacity-90 transition-opacity">
                <span className="relative w-6 h-6 rounded-md bg-white overflow-hidden">
                  <Image src="/images/brand/orbitdevstudio-mark.webp" alt="OrbitDev Studio Logo" fill sizes="24px" className="object-contain" />
                </span>
                <span className="text-xs font-extrabold text-white tracking-wide">OrbitDevStudio</span>
              </a>
            </div>
          </div>
          <ul className="flex flex-wrap justify-center xl:justify-end gap-x-6 gap-y-2">
            {footerNav.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white transition-colors">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
