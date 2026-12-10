"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, Menu, X } from "lucide-react";
import { mainNav, type NavItem } from "@/data/navigation";
import { offices } from "@/data/company";

const PRESENCE_HREF = "/about#global-presence";

/** Global Presence lives on /about, so it takes over from Company while that section is on screen. */
function isActive(pathname: string, item: NavItem, inPresence: boolean) {
  if (item.href === PRESENCE_HREF) return pathname === "/about" && inPresence;
  if (!item.match) return false;
  if (item.match === "/") return pathname === "/";
  if (item.match === "/about" && inPresence) return false;
  return pathname.startsWith(item.match);
}

function Logo({ compact = false, tone = "light" }: { compact?: boolean; tone?: "light" | "dark" }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className={`relative ${compact ? "w-9 h-9" : "w-10 h-10"} rounded-xl bg-white ring-1 ring-slate-200/70 overflow-hidden shrink-0 shadow-sm`}>
        <Image src="/images/brand/novacure-mark.webp" alt="" fill sizes="40px" className="object-contain p-0.5" priority />
      </span>
      <span className="leading-none">
        <span className={`block text-[17px] font-extrabold tracking-tight ${tone === "dark" ? "text-white" : "text-navy"}`}>NovaCure</span>
        <span className={`block text-[10px] font-bold uppercase tracking-[0.24em] mt-1 ${tone === "dark" ? "text-teal-300" : "text-slate-500"}`}>
          Pharma
        </span>
      </span>
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [inPresence, setInPresence] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
      const section = pathname === "/about" ? document.getElementById("global-presence") : null;
      setInPresence(!!section && section.getBoundingClientRect().top < window.innerHeight * 0.4);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    setExpanded(null);
  };

  return (
    <>
      <div className={`fixed inset-x-0 z-50 px-3 sm:px-4 pointer-events-none transition-all duration-500 ${isScrolled ? "top-2" : "top-3 md:top-5"}`}>
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto mx-auto rounded-full border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isScrolled
              ? "max-w-6xl bg-white/90 backdrop-blur-xl border-slate-200/70 shadow-[0_18px_50px_-20px_rgba(7,27,54,0.28)] py-1.5 pl-3 pr-1.5"
              : "max-w-7xl bg-white/70 backdrop-blur-md border-white/70 shadow-[0_8px_30px_-18px_rgba(7,27,54,0.25)] py-2.5 pl-4 pr-2"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <Link href="/" aria-label="NovaCure Pharma home" className="shrink-0">
              <Logo />
            </Link>

            {/* Desktop navigation */}
            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center">
                {mainNav.map((item) => {
                  const active = isActive(pathname, item, inPresence);
                  return (
                    <li key={item.name} className="relative group">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`relative flex items-center gap-1 text-[13.5px] font-semibold px-3.5 py-2.5 rounded-full transition-colors duration-300 ${
                          active ? "text-primary" : "text-ink/75 hover:text-navy"
                        }`}
                      >
                        <span className="relative">{item.name}</span>
                        {item.children && (
                          <ChevronDown className="relative w-3.5 h-3.5 opacity-50 transition-transform duration-300 group-hover:rotate-180" aria-hidden="true" />
                        )}
                        {active && (
                          <motion.span
                            layoutId="nav-active"
                            transition={{ type: "spring", stiffness: 420, damping: 34 }}
                            className="absolute left-3.5 right-3.5 bottom-1 h-[2px] rounded-full bg-gradient-to-r from-primary to-teal-accent"
                          />
                        )}
                      </Link>

                      {item.children && (
                        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 invisible opacity-0 translate-y-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0">
                          <div className="flex w-[600px] rounded-[26px] bg-white border border-slate-200/80 shadow-[0_30px_80px_-24px_rgba(7,27,54,0.35)] p-2.5">
                            {item.feature && (
                              <Link
                                href={item.href}
                                className="relative w-[210px] shrink-0 rounded-[20px] bg-navy-glow p-5 flex flex-col overflow-hidden group/feature"
                              >
                                <span className="absolute inset-0 bg-grid-fine-dark opacity-60 fade-radial" aria-hidden="true" />
                                <span className="relative text-[10px] font-bold uppercase tracking-[0.2em] text-teal-300">{item.name}</span>
                                <span className="relative mt-3 text-[15px] font-bold leading-snug text-white">{item.feature.title}</span>
                                <span className="relative mt-2 text-xs leading-relaxed text-slate-300">{item.feature.text}</span>
                                <span className="relative mt-auto pt-5 inline-flex items-center gap-1.5 text-xs font-bold text-white">
                                  Overview <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/feature:translate-x-1" />
                                </span>
                              </Link>
                            )}
                            <ul className={`flex-1 p-1.5 grid gap-0.5 content-start ${item.children.length > 6 ? "grid-cols-2" : "grid-cols-1"}`}>
                              {item.children.map((child) => (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    className="group/link flex items-start justify-between gap-2 rounded-2xl px-3.5 py-2.5 hover:bg-primary-light/70 transition-colors"
                                  >
                                    <span>
                                      <span className="block text-[13.5px] font-semibold text-navy group-hover/link:text-primary transition-colors">{child.name}</span>
                                      {child.description && <span className="block text-xs text-slate-500 mt-0.5">{child.description}</span>}
                                    </span>
                                    <ArrowUpRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-primary opacity-0 -translate-x-1 transition-all duration-300 group-hover/link:opacity-100 group-hover/link:translate-x-0" />
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/contact"
                aria-current={pathname.startsWith("/contact") ? "page" : undefined}
                className="group hidden sm:inline-flex items-center gap-2 rounded-full bg-brand-gradient bg-[length:160%_100%] bg-left hover:bg-right px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(10,102,194,0.7)] [transition:background-position_0.5s,box-shadow_0.3s]"
              >
                Contact Us
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-navy bg-slate-100/80 hover:bg-slate-200/70 cursor-pointer"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.header>
      </div>

      {/* Mobile / tablet drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] bg-navy-glow text-white flex flex-col xl:hidden"
          >
            <div className="absolute inset-0 bg-grid-fine-dark opacity-50 fade-radial pointer-events-none" aria-hidden="true" />
            <div className="relative flex items-center justify-between px-5 py-4 border-b border-white/10">
              <Link href="/" onClick={closeMobile} aria-label="NovaCure Pharma home">
                <Logo compact tone="dark" />
              </Link>
              <button
                type="button"
                onClick={closeMobile}
                className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/15 text-white cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="relative flex-1 overflow-y-auto px-5 py-6">
              <ul className="flex flex-col">
                {mainNav.map((item, i) => {
                  const active = isActive(pathname, item, inPresence);
                  const open = expanded === item.name;
                  return (
                    <motion.li
                      key={item.name}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.15 + i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      className="border-b border-white/10"
                    >
                      <div className="flex items-center">
                        <Link
                          href={item.href}
                          onClick={closeMobile}
                          aria-current={active ? "page" : undefined}
                          className={`flex-1 flex items-baseline gap-4 py-4 text-2xl font-bold tracking-tight ${active ? "text-teal-300" : "text-white"}`}
                        >
                          <span className="text-xs font-semibold text-white/35 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                          {item.name}
                        </Link>
                        {item.children && (
                          <button
                            type="button"
                            onClick={() => setExpanded(open ? null : item.name)}
                            aria-expanded={open}
                            aria-label={`${open ? "Collapse" : "Expand"} ${item.name}`}
                            className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white/70 cursor-pointer"
                          >
                            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                          </button>
                        )}
                      </div>
                      <AnimatePresence initial={false}>
                        {item.children && open && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden pl-9"
                          >
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link href={child.href} onClick={closeMobile} className="block py-2.5 text-[15px] text-slate-300 hover:text-white">
                                  {child.name}
                                </Link>
                              </li>
                            ))}
                            <li className="h-3" aria-hidden="true" />
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="relative p-5 border-t border-white/10 space-y-4">
              <a href={`mailto:${offices[0].email}`} className="flex items-center gap-2 text-sm text-slate-300">
                <Mail className="w-4 h-4 text-teal-300" /> {offices[0].email}
              </a>
              <Link
                href="/contact"
                onClick={closeMobile}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-sm font-bold text-navy"
              >
                Contact Us <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
