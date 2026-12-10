import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/ButtonLink";
import MoleculeArt from "@/components/ui/MoleculeArt";
import Eyebrow from "@/components/ui/Eyebrow";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const suggestions = [
  { label: "Product catalogue", href: "/products" },
  { label: "Research & Development", href: "/research" },
  { label: "Manufacturing & Quality", href: "/manufacturing" },
  { label: "About NovaCure", href: "/about" },
];

export default function NotFound() {
  return (
    <section className="relative pt-40 pb-28 bg-sky-wash min-h-[80vh] overflow-hidden">
      <div className="absolute inset-0 bg-grid-fine fade-radial opacity-70" aria-hidden="true" />
      <MoleculeArt className="hidden lg:block absolute -right-16 top-24 w-[420px] opacity-60" />
      <Container className="relative max-w-3xl text-center">
        <Eyebrow className="justify-center">Error 404</Eyebrow>
        <p className="mt-6 text-[7rem] sm:text-[9rem] leading-none font-extrabold tracking-[-0.06em] text-gradient select-none" aria-hidden="true">
          404
        </p>
        <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold text-navy tracking-[-0.03em]">This page could not be found.</h1>
        <p className="mt-5 text-lg text-slate-600">The link may be out of date, or the page may have moved. These sections might help.</p>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          {suggestions.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group gradient-ring flex items-center justify-between rounded-2xl bg-white/80 backdrop-blur border border-slate-200/70 px-6 py-5 font-semibold text-navy hover:text-primary transition-colors"
            >
              {s.label}
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          ))}
        </div>
        <ButtonLink href="/" variant="gradient" size="lg" className="mt-12">
          Back to home
        </ButtonLink>
      </Container>
    </section>
  );
}
