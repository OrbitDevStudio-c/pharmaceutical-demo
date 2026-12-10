"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, ChevronRight, Info, Mail, MapPin, Phone, Send } from "lucide-react";
import Container from "../ui/Container";
import { DEMO_DISCLAIMER, company, mapLocations, offices } from "@/data/company";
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

/* ------------------------------------------------------------------ */
/* Decorative artwork (aria-hidden, presentational only)               */
/* ------------------------------------------------------------------ */

/** Glowing horizontal double helix for the top-left corner. */
function GlowHelix({ className = "" }: { className?: string }) {
  const W = 560;
  const H = 140;
  const turns = 2.4;
  const n = 120;
  const strand = (phase: number) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const t = i / n;
      const angle = t * turns * Math.PI * 2 + phase;
      return { x: t * W, y: H / 2 + (H / 2 - 18) * Math.sin(angle), z: Math.cos(angle) };
    });
  const a = strand(0);
  const b = strand(Math.PI);
  const path = (pts: { x: number; y: number }[]) => pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const rungs = a.map((_, i) => i).filter((i) => i % 5 === 2);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} aria-hidden="true" overflow="visible">
      <defs>
        <linearGradient id="fh-strand" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0" />
          <stop offset="25%" stopColor="#3B82F6" />
          <stop offset="70%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#93C5FD" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="fh-bead" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="55%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </radialGradient>
        <filter id="fh-glow" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#fh-glow)">
        {rungs.map((i) => (
          <line key={i} x1={a[i].x} y1={a[i].y} x2={b[i].x} y2={b[i].y} stroke="#60A5FA" strokeWidth="1.6" opacity="0.45" />
        ))}
        <path d={path(a)} fill="none" stroke="url(#fh-strand)" strokeWidth="3" strokeLinecap="round" />
        <path d={path(b)} fill="none" stroke="url(#fh-strand)" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        {rungs.flatMap((i) =>
          [a[i], b[i]].map((p, k) => (
            <circle
              key={`${i}-${k}`}
              cx={p.x}
              cy={p.y}
              r={p.z > 0 ? 5 : 3.5}
              fill="url(#fh-bead)"
              opacity={(p.z > 0 ? 1 : 0.6) * Math.sin((p.x / W) * Math.PI)}
            />
          )),
        )}
      </g>
    </svg>
  );
}

/** Glowing ball-and-stick molecules for the top-right corner. */
function GlowMolecules({ className = "" }: { className?: string }) {
  const atoms = [
    [70, 60, 15],
    [150, 40, 10],
    [130, 120, 20],
    [60, 160, 11],
    [215, 110, 13],
    [240, 185, 9],
    [175, 200, 14],
  ];
  const bonds = [
    [0, 1],
    [0, 2],
    [2, 3],
    [2, 4],
    [4, 5],
    [4, 6],
  ];
  return (
    <motion.svg
      viewBox="0 0 300 240"
      className={className}
      aria-hidden="true"
      overflow="visible"
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
    >
      <defs>
        <radialGradient id="fm-atom" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="50%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#1E40AF" />
        </radialGradient>
        <filter id="fm-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#fm-glow)">
        {bonds.map(([p, q]) => (
          <line
            key={`${p}-${q}`}
            x1={atoms[p][0]}
            y1={atoms[p][1]}
            x2={atoms[q][0]}
            y2={atoms[q][1]}
            stroke="#7DD3FC"
            strokeOpacity="0.55"
            strokeWidth="4"
            strokeLinecap="round"
          />
        ))}
        {atoms.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="url(#fm-atom)" />
        ))}
      </g>
    </motion.svg>
  );
}

/** Teal light-trail curve sweeping across the top edge. */
function GlowWave({ className = "" }: { className?: string }) {
  const d = "M0 118 C 240 40 520 150 820 78 S 1260 14 1440 46";
  return (
    <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="fw-stroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0" />
          <stop offset="30%" stopColor="#2DD4BF" stopOpacity="0.9" />
          <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={d} fill="none" stroke="url(#fw-stroke)" strokeWidth="14" opacity="0.12" vectorEffect="non-scaling-stroke" />
      <path d={d} fill="none" stroke="url(#fw-stroke)" strokeWidth="5" opacity="0.3" vectorEffect="non-scaling-stroke" />
      <path d={d} fill="none" stroke="url(#fw-stroke)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <path
        d="M0 140 C 300 80 560 170 860 104 S 1280 52 1440 74"
        fill="none"
        stroke="url(#fw-stroke)"
        strokeWidth="1"
        opacity="0.35"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Soft teal arc rising from the bottom-left corner. */
function GlowArc({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 360" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="fa-fill" cx="20%" cy="100%" r="80%">
          <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#14B8A6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fa-stroke" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 360 L0 170 C 160 110 360 170 600 360 Z" fill="url(#fa-fill)" />
      <path d="M0 170 C 160 110 360 170 600 360" fill="none" stroke="url(#fa-stroke)" strokeWidth="2" />
      <path d="M0 230 C 140 190 320 230 520 360" fill="none" stroke="url(#fa-stroke)" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

/** Mini world map with glowing pins at the office locations. */
function MiniMap() {
  const hub = mapLocations.find((l) => l.role === "headquarters") ?? mapLocations[0];
  const pct = (v: string) => parseFloat(v);
  const hx = pct(hub.coords.left);
  const hy = pct(hub.coords.top);
  return (
    <div className="relative aspect-[784/459] w-full" aria-hidden="true">
      <div
        className="absolute inset-0 bg-sky-300/[0.16]"
        style={{
          maskImage: "url(/images/world-map.svg)",
          WebkitMaskImage: "url(/images/world-map.svg)",
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
        }}
      />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full overflow-visible">
        {mapLocations
          .filter((l) => l.id !== hub.id)
          .map((l) => {
            const x = pct(l.coords.left);
            const y = pct(l.coords.top);
            const cx = (x + hx) / 2;
            const cy = Math.min(y, hy) - 18;
            return (
              <path
                key={l.id}
                d={`M${hx} ${hy} Q ${cx} ${cy} ${x} ${y}`}
                fill="none"
                stroke="#5EEAD4"
                strokeOpacity="0.55"
                strokeWidth="1"
                strokeDasharray="3 3"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
      </svg>
      {mapLocations.map((l) => (
        <span key={l.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: l.coords.left, top: l.coords.top }}>
          <span className="absolute inset-0 -m-1.5 rounded-full bg-teal-300/40 animate-ping" />
          <span
            className={`relative block rounded-full bg-teal-300 shadow-[0_0_12px_3px_rgba(45,212,191,0.65)] ${
              l.role === "headquarters" ? "w-2.5 h-2.5" : "w-2 h-2"
            }`}
          />
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="text-[15px] font-bold text-white tracking-tight">
      {children}
      <span className="mt-3 block h-[3px] w-8 rounded-full bg-gradient-to-r from-sky-400 to-teal-300" aria-hidden="true" />
    </h4>
  );
}

function FooterColumn({ title, links }: { title: string; links: { name: string; href: string }[] }) {
  return (
    <div>
      <FooterHeading>{title}</FooterHeading>
      <ul className="mt-6 flex flex-col gap-3.5 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="group inline-flex items-start gap-1.5 text-slate-400 hover:text-white transition-colors">
              <ChevronRight
                className="w-3.5 h-3.5 mt-[3px] shrink-0 text-sky-400/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-teal-300"
                aria-hidden="true"
              />
              <span>{link.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const glassCard =
  "relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] backdrop-blur-md p-6 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.06)]";

function IconBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="w-11 h-11 shrink-0 rounded-full bg-brand-gradient flex items-center justify-center text-white shadow-[0_8px_24px_-6px_rgba(22,119,216,0.7)]">
      {children}
    </span>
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
    <footer className="relative overflow-hidden bg-[#04101F] text-slate-400 pt-28 sm:pt-32 pb-8">
      {/* Background light */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(45% 40% at 12% 0%, rgba(37,99,235,0.28) 0%, transparent 70%), radial-gradient(40% 45% at 92% 6%, rgba(14,116,224,0.24) 0%, transparent 70%), radial-gradient(40% 40% at 0% 100%, rgba(13,148,136,0.2) 0%, transparent 70%), linear-gradient(180deg, #061A33 0%, #04101F 60%)",
        }}
      />
      <GlowWave className="absolute inset-x-0 top-0 w-full h-28 sm:h-36 pointer-events-none" />
      <GlowHelix className="absolute -left-16 top-6 w-[340px] sm:w-[480px] -rotate-[10deg] opacity-50 sm:opacity-70 pointer-events-none" />
      <GlowMolecules className="absolute -right-10 -top-4 w-[180px] sm:w-[250px] opacity-60 sm:opacity-80 pointer-events-none" />
      <GlowArc className="absolute -left-10 -bottom-6 w-[420px] sm:w-[600px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-10 pb-6">
          {/* Brand + statement */}
          <div className="lg:col-span-5 xl:col-span-4 flex flex-col">
            <Link href="/" className="flex items-center gap-3 w-fit" aria-label="NovaCure Pharma home">
              <span className="relative w-14 h-14 rounded-2xl bg-white overflow-hidden shadow-[0_12px_32px_-10px_rgba(45,212,191,0.55)]">
                <Image src="/images/brand/novacure-mark.webp" alt="" fill sizes="56px" className="object-contain p-0.5" />
              </span>
              <span className="leading-none">
                <span className="block text-2xl font-extrabold tracking-tight text-white">NovaCure</span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-teal-300 mt-1.5">Pharma</span>
              </span>
            </Link>

            <p className="mt-9 flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-teal-300">
              <span className="h-px w-6 bg-teal-300/70" aria-hidden="true" />
              NovaCure Pharma
            </p>
            <p className="mt-4 text-[1.75rem] sm:text-[2.1rem] font-extrabold tracking-[-0.03em] leading-[1.14] text-white">
              Advancing <span className="text-gradient-light">pharmaceutical science</span>, from India to partners worldwide.
            </p>
            <p className="mt-5 text-sm leading-relaxed max-w-md">{company.footerSummary}</p>

            <div className="mt-7">
              <div className="flex gap-3">
                {socials.map((s) => (
                  <span
                    key={s.name}
                    role="img"
                    aria-label={`${s.name} (placeholder: no account in this demo)`}
                    title="Social channels are placeholders in this demonstration"
                    className="w-11 h-11 rounded-full bg-white/[0.05] border border-white/15 flex items-center justify-center text-slate-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d={s.path} />
                    </svg>
                  </span>
                ))}
              </div>
              <p className="mt-2.5 text-[11px] text-slate-500">Social channels are placeholders in this demonstration.</p>
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-7 xl:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-10 lg:pt-2">
            <FooterColumn title="Company" links={footerNav.company} />
            <FooterColumn title="Products" links={footerNav.products} />
            <div className="col-span-2 sm:col-span-1">
              <FooterColumn title="Research & Quality" links={footerNav.research} />
            </div>
          </div>

          {/* Contact + offices: sits beside the link columns on wide screens, a horizontal card below them otherwise */}
          <div className="lg:col-span-12 xl:col-span-3">
            <div className={`${glassCard} grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-1 gap-x-10 gap-y-5 items-center`}>
              <div>
                <div className="flex items-center gap-4">
                  <IconBadge>
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </IconBadge>
                  <p className="text-[15px] font-bold text-white">Contact</p>
                </div>
                <ul className="mt-5 flex flex-col gap-3 text-[13px]">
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
                </ul>
              </div>
              <div>
                <MiniMap />
                <Link
                  href="/contact"
                  className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-teal-300 transition-colors"
                >
                  All offices
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter band */}
        <div className={`${glassCard} flex flex-col md:flex-row md:items-center justify-between gap-5 md:gap-10`}>
          <div className="flex items-start sm:items-center gap-4">
            <IconBadge>
              <Mail className="w-5 h-5" aria-hidden="true" />
            </IconBadge>
            <div>
              <p className="text-[15px] font-bold text-white leading-snug">Scientific insights newsletter</p>
              <p className="mt-1 text-[13px] leading-relaxed">Quarterly articles on formulation science, quality and manufacturing.</p>
            </div>
          </div>
          {subscribed ? (
            <p className="flex items-start gap-2 text-sm text-emerald-400 md:max-w-md" role="status">
              <Check className="w-4 h-4 mt-0.5 shrink-0" />
              Demonstration only: {email} has not been subscribed and no email will be sent.
            </p>
          ) : (
            <form onSubmit={handleSubscribe} className="relative w-full md:max-w-md shrink-0">
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="name@organisation.com"
                className="w-full bg-[#04101F]/70 border border-white/10 rounded-full py-3.5 pl-5 pr-36 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-teal-400/60 focus:ring-2 focus:ring-teal-400/20 transition"
              />
              <button
                type="submit"
                className="group absolute right-1.5 top-1.5 bottom-1.5 px-5 rounded-full bg-brand-gradient text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-[0_6px_18px_-4px_rgba(22,119,216,0.8)] hover:brightness-110 transition"
                aria-label="Subscribe (demonstration)"
              >
                Subscribe <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>

        {/* Disclaimer band */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-5 sm:p-6 flex gap-4">
          <span className="w-10 h-10 shrink-0 rounded-full bg-amber-300/10 border border-amber-300/25 flex items-center justify-center">
            <Info className="w-5 h-5 text-amber-300" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-bold text-amber-100 uppercase tracking-[0.16em]">Demonstration disclaimer</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">{DEMO_DISCLAIMER}</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-7 border-t border-white/10 flex flex-col lg:flex-row items-center justify-between gap-6 text-[11px] font-medium text-slate-500">
          <div className="flex flex-col items-center lg:items-start gap-3 text-center lg:text-left">
            <p>© {new Date().getFullYear()} NovaCure Pharma (fictional). All rights reserved.</p>
            <ul className="flex flex-wrap justify-center lg:justify-start gap-x-5 gap-y-2">
              {footerNav.legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white transition-colors">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Credit section for OrbitDev Studio */}
          <div className="flex flex-col sm:flex-row items-center gap-2 rounded-2xl sm:rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-center">
            <span>Engineering Digital Excellence for Life Sciences · Crafted in India by</span>
            <a href="https://orbit-dev-studio.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 shrink-0 hover:opacity-90 transition-opacity">
              <span className="relative w-6 h-6 rounded-md bg-white overflow-hidden">
                <Image src="/images/brand/orbitdevstudio-mark.webp" alt="OrbitDev Studio Logo" fill sizes="24px" className="object-contain" />
              </span>
              <span className="text-xs font-extrabold text-white tracking-wide">OrbitDevStudio</span>
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
