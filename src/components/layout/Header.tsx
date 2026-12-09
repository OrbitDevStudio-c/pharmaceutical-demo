"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { mainNav, type NavItem } from "@/data/navigation";

const PRESENCE_HREF = "/about#global-presence";

/** Global Presence lives on /about, so it takes over from Company while that section is on screen. */
function isActive(pathname: string, item: NavItem, inPresence: boolean) {
  if (item.href === PRESENCE_HREF) return pathname === "/about" && inPresence;
  if (!item.match) return false;
  if (item.match === "/") return pathname === "/";
  if (item.match === "/about" && inPresence) return false;
  return pathname.startsWith(item.match);
}

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className={`relative ${compact ? "w-9 h-9" : "w-10 h-10"} rounded-xl bg-white ring-1 ring-slate-200/70 overflow-hidden shrink-0`}>
        <Image src="/images/brand/novacure-mark.webp" alt="" fill sizes="40px" className="object-contain p-0.5" priority />
      </span>
      <span className="leading-none">
        <span className="block text-[17px] font-extrabold tracking-tight text-slate-900">NovaCure</span>
        <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mt-1">Pharma</span>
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

  const solid = isScrolled || pathname !== "/";
  const closeMobile = () => {
    setMobileOpen(false);
    setExpanded(null);
  };

  return (
    <>
      <div className="fixed inset-x-0 top-3 md:top-4 z-50 px-3 sm:px-4 pointer-events-none">
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          className={`pointer-events-auto mx-auto max-w-6xl rounded-full border transition-all duration-500 ${
            solid
              ? "bg-white/85 backdrop-blur-xl border-slate-200/60 shadow-[0_20px_50px_rgba(15,23,42,0.08)] py-2 pl-3 pr-2 md:pl-4"
              : "bg-white/50 backdrop-blur-md border-white/60 py-2.5 pl-3 pr-2 md:pl-4"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <Link href="/" aria-label="NovaCure Pharma home" className="shrink-0">
              <Logo />
            </Link>

            {/* Desktop navigation */}
            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center gap-0.5 bg-slate-900/[0.04] p-1 rounded-full border border-slate-900/5">
                {mainNav.map((item) => {
                  const active = isActive(pathname, item, inPresence);
                  return (
                    <li key={item.name} className="relative group">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`relative flex items-center gap-1 text-[13px] font-semibold px-3.5 py-2 rounded-full transition-colors ${
                          active ? "text-slate-950" : "text-slate-600 hover:text-slate-950"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="nav-active"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-0 bg-white shadow-sm rounded-full border border-slate-200/70"
                          />
                        )}
                        <span className="relative">{item.name}</span>
                        {item.children && <ChevronDown className="relative w-3.5 h-3.5 opacity-60 transition-transform group-hover:rotate-180" aria-hidden="true" />}
                      </Link>

                      {item.children && (
                        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 invisible opacity-0 translate-y-1 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0">
                          <ul className="w-72 rounded-2xl bg-white border border-slate-200/80 shadow-[0_24px_60px_rgba(15,23,42,0.12)] p-2">
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link href={child.href} className="block rounded-xl px-3.5 py-2.5 hover:bg-slate-50 transition-colors">
                                  <span className="block text-sm font-semibold text-slate-900">{child.name}</span>
                                  {child.description && <span className="block text-xs text-slate-500 mt-0.5">{child.description}</span>}
                                </Link>
                              </li>
                            ))}
                          </ul>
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
                className="hidden sm:inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors"
              >
                Contact Us
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-slate-800 hover:bg-slate-100 cursor-pointer"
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
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            className="fixed inset-0 z-[100] bg-white flex flex-col xl:hidden"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <Link href="/" onClick={closeMobile} aria-label="NovaCure Pharma home">
                <Logo compact />
              </Link>
              <button
                type="button"
                onClick={closeMobile}
                className="w-10 h-10 inline-flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-700 cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="flex flex-col gap-1">
                {mainNav.map((item) => {
                  const active = isActive(pathname, item, inPresence);
                  const open = expanded === item.name;
                  return (
                    <li key={item.name} className="border-b border-slate-100 last:border-0">
                      <div className="flex items-center">
                        <Link
                          href={item.href}
                          onClick={closeMobile}
                          aria-current={active ? "page" : undefined}
                          className={`flex-1 py-3.5 text-base font-semibold ${active ? "text-primary" : "text-slate-800"}`}
                        >
                          {item.name}
                        </Link>
                        {item.children && (
                          <button
                            type="button"
                            onClick={() => setExpanded(open ? null : item.name)}
                            aria-expanded={open}
                            aria-label={`${open ? "Collapse" : "Expand"} ${item.name}`}
                            className="w-10 h-10 inline-flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
                          >
                            <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
                          </button>
                        )}
                      </div>
                      {item.children && open && (
                        <ul className="pb-3 pl-3 flex flex-col">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link href={child.href} onClick={closeMobile} className="block py-2 text-sm text-slate-600 hover:text-slate-950">
                                {child.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="p-5 border-t border-slate-100">
              <Link
                href="/contact"
                onClick={closeMobile}
                className="flex w-full items-center justify-center rounded-full bg-primary py-3.5 text-sm font-bold text-white"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
