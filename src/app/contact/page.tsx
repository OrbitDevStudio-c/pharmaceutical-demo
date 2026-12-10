import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, ArrowUpRight, Building2, Clock, Mail, MapPin, Phone, ShieldAlert } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealImage from "@/components/ui/RevealImage";
import Reveal from "@/components/ui/Reveal";
import Gradient from "@/components/ui/Gradient";
import Eyebrow from "@/components/ui/Eyebrow";
import EnquiryForm from "@/components/forms/EnquiryForm";
import ContactFormWithParams from "@/components/forms/ContactFormWithParams";
import { offices } from "@/data/company";
import { facilities } from "@/data/facilities";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact the fictional NovaCure Pharma: product, partnership, contract manufacturing, distribution and research enquiries. Offices in Ahmedabad, London and Boston.",
  path: "/contact",
});

const routes = [
  { label: "Product enquiry", href: "/products" },
  { label: "Partnership & licensing", href: "/contact?topic=partnership#enquiry" },
  { label: "Contract manufacturing", href: "/contact?topic=manufacturing#enquiry" },
  { label: "Research collaboration", href: "/contact?topic=research#enquiry" },
];

const nextSteps = [
  "Your enquiry is routed to the relevant business, technical or quality team.",
  "A team member replies, usually within two working days, to clarify requirements.",
  "Where appropriate, documentation is shared under a confidentiality agreement.",
];

export default function ContactPage() {
  const hq = offices.find((o) => o.role === "headquarters") ?? offices[0];

  return (
    <>
      <PageHero
        variant="dark"
        eyebrow="Contact"
        title={
          <>
            Let&apos;s talk about <Gradient tone="dark">what you need.</Gradient>
          </>
        }
        description="Whether you are sourcing a product, exploring a partnership or planning a technology transfer, tell us a little about it and the right team will follow up."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]}
        aside={
          <div className="relative pb-10 pl-6 sm:pl-10">
            <RevealImage
              src="/images/photos/hq-facade.webp"
              alt="Glass facade of a corporate office building"
              priority
              sizes="(max-width: 1024px) 90vw, 36vw"
              className="aspect-[4/5] rounded-[32px]"
            />
            <div className="absolute left-0 bottom-0 max-w-[290px] rounded-[24px] bg-white/10 backdrop-blur-xl border border-white/15 p-5 text-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-300">{hq.name}</p>
              <p className="mt-2 text-sm font-semibold leading-snug">{hq.address}</p>
              <a href={`mailto:${hq.email}`} className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white break-all">
                <Mail className="w-3.5 h-3.5 shrink-0" /> {hq.email}
              </a>
            </div>
          </div>
        }
      >
        <div className="flex flex-wrap gap-2.5">
          {routes.map((r) => (
            <Link
              key={r.label}
              href={r.href}
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white hover:text-navy transition-colors duration-300"
            >
              {r.label} <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </PageHero>

      <section id="enquiry" className="relative py-24 sm:py-32 bg-slate-50 overflow-hidden scroll-mt-20">
        <div className="absolute inset-0 bg-grid-fine fade-radial opacity-60" aria-hidden="true" />
        <Container className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <div className="rounded-[32px] bg-white border border-slate-200/70 p-6 sm:p-10 shadow-[0_40px_90px_-50px_rgba(7,27,54,0.45)]">
                <Suspense fallback={<EnquiryForm />}>
                  <ContactFormWithParams />
                </Suspense>
              </div>
            </Reveal>

            <aside className="lg:col-span-5 space-y-5">
              <Reveal delay={0.08}>
                <div className="relative rounded-[28px] bg-navy-glow text-white p-8 overflow-hidden">
                  <Eyebrow tone="dark">What happens next</Eyebrow>
                  <ol className="relative mt-7">
                    {nextSteps.map((t, i) => (
                      <li key={t} className="relative flex gap-4 pb-6 last:pb-0">
                        {i < nextSteps.length - 1 && <span className="absolute left-[15px] top-9 bottom-1 w-px bg-white/15" aria-hidden="true" />}
                        <span className="relative w-8 h-8 rounded-full bg-white/10 border border-white/15 text-teal-300 text-xs font-bold flex items-center justify-center shrink-0">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <p className="pt-1 text-sm text-slate-300 leading-relaxed">{t}</p>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-7 pt-5 border-t border-white/10 flex items-center gap-2 text-xs text-slate-400">
                    <Clock className="w-3.5 h-3.5" /> Illustrative service levels for a demonstration website.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="rounded-[28px] bg-amber-50 border border-amber-200 p-8">
                  <h2 className="flex items-center gap-2.5 text-lg font-extrabold text-amber-950">
                    <span className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center">
                      <ShieldAlert className="w-5 h-5" />
                    </span>
                    Reporting a side effect?
                  </h2>
                  <p className="mt-4 text-sm text-amber-900 leading-relaxed">
                    This is a demonstration website and cannot receive adverse event reports. If you have experienced a side effect from any medicine,
                    contact your doctor or pharmacist, or your national medicines regulator.
                  </p>
                  <Link
                    href="/legal/pharmacovigilance"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-amber-950 underline underline-offset-4 hover:gap-2.5 transition-all"
                  >
                    Read the pharmacovigilance notice <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Reveal>
            </aside>
          </div>
        </Container>
      </section>

      <section id="offices" className="py-24 sm:py-32 bg-white">
        <Container>
          <SectionHeading
            eyebrow="Offices"
            title={
              <>
                Where to <Gradient>find us</Gradient>
              </>
            }
            description="All locations and contact details belong to a fictional company."
            className="mb-14"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {offices.map((office, i) => {
              const isHq = office.role === "headquarters";
              return (
                <Reveal key={office.city} delay={i * 0.08}>
                  <div
                    className={`group h-full rounded-[28px] p-8 flex flex-col transition-all duration-500 ${
                      isHq
                        ? "bg-navy-glow text-white"
                        : "gradient-ring bg-white border border-slate-200/70 hover:shadow-[0_30px_60px_-36px_rgba(7,27,54,0.4)]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <p className={`text-[11px] font-bold uppercase tracking-[0.16em] ${isHq ? "text-teal-300" : "text-teal-dark"}`}>{office.name}</p>
                      <span className={`text-xs font-bold tabular-nums ${isHq ? "text-white/30" : "text-slate-300"}`}>{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className={`mt-4 text-2xl font-extrabold tracking-[-0.02em] ${isHq ? "text-white" : "text-navy"}`}>
                      {office.city}
                      <span className={`block text-base font-semibold tracking-normal ${isHq ? "text-slate-400" : "text-slate-500"}`}>{office.country}</span>
                    </h3>
                    <p className={`mt-4 text-sm leading-relaxed ${isHq ? "text-slate-300" : "text-slate-600"}`}>{office.description}</p>
                    <ul className={`mt-8 pt-6 space-y-3 text-sm border-t ${isHq ? "border-white/10 text-slate-200" : "border-slate-100 text-ink"}`}>
                      <li className="flex gap-2.5">
                        <MapPin className={`w-4 h-4 mt-0.5 shrink-0 ${isHq ? "text-teal-300" : "text-primary"}`} /> {office.address}
                      </li>
                      <li className="flex gap-2.5">
                        <Mail className={`w-4 h-4 mt-0.5 shrink-0 ${isHq ? "text-teal-300" : "text-primary"}`} />
                        <a href={`mailto:${office.email}`} className={`break-all ${isHq ? "hover:text-white" : "hover:text-primary"}`}>
                          {office.email}
                        </a>
                      </li>
                      {office.phone && (
                        <li className="flex gap-2.5">
                          <Phone className={`w-4 h-4 mt-0.5 shrink-0 ${isHq ? "text-teal-300" : "text-primary"}`} />
                          <a href={`tel:${office.phone.replace(/[^+\d]/g, "")}`} className={isHq ? "hover:text-white" : "hover:text-primary"}>
                            {office.phone}
                          </a>
                        </li>
                      )}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-20 flex items-end justify-between gap-6 border-b border-slate-200 pb-5">
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-navy">Facilities in India</h3>
            <Link href="/about#facilities" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:gap-2.5 transition-all">
              About our facilities <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((f, i) => (
              <li key={f.slug} className={`border-b border-slate-200 lg:border-b-0 ${i > 0 ? "lg:border-l" : ""} ${i % 2 === 1 ? "sm:border-l lg:border-l" : ""}`}>
                <Link href="/about#facilities" className="group flex flex-col h-full p-6 hover:bg-slate-50 transition-colors">
                  <span className="flex items-center justify-between">
                    <Building2 className="w-5 h-5 text-teal-accent" />
                    <ArrowUpRight className="w-4 h-4 text-slate-300 transition-all group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  <span className="mt-5 text-sm font-bold text-navy group-hover:text-primary transition-colors">{f.name}</span>
                  <span className="mt-1 text-xs text-slate-500">{f.location}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-xs text-slate-500">
            Email addresses use the reserved <code>.example</code> domain and phone numbers use ranges reserved for fiction; messages will not be delivered.
          </p>
        </Container>
      </section>
    </>
  );
}
