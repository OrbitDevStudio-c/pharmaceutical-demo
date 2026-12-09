import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/ButtonLink";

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
    <section className="pt-40 pb-24 bg-slate-50 min-h-[70vh]">
      <Container className="max-w-3xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">Error 404</p>
        <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold text-slate-950 tracking-tight">This page could not be found.</h1>
        <p className="mt-5 text-lg text-slate-600">The link may be out of date, or the page may have moved. These sections might help.</p>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          {suggestions.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group flex items-center justify-between rounded-2xl bg-white border border-slate-200/80 px-5 py-4 font-semibold text-slate-800 hover:border-primary/30 hover:text-primary transition-colors"
            >
              {s.label}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          ))}
        </div>
        <ButtonLink href="/" className="mt-10">Back to home</ButtonLink>
      </Container>
    </section>
  );
}
