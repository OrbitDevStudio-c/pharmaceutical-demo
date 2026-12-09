import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Building2, Clock, Mail, MapPin, Phone, ShieldAlert } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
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

export default function ContactPage() {
  return (
    <>
      <PageHero
        variant="dark"
        eyebrow="Contact"
        title="Let's talk about what you need."
        description="Whether you are sourcing a product, exploring a partnership or planning a technology transfer, tell us a little about it and the right team will follow up."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]}
      >
        <div className="flex flex-wrap gap-2.5">
          {routes.map((r) => (
            <Link
              key={r.label}
              href={r.href}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              {r.label} <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ))}
        </div>
      </PageHero>

      <section id="enquiry" className="py-20 bg-slate-50">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <Suspense fallback={<EnquiryForm />}>
                <ContactFormWithParams />
              </Suspense>
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-white border border-slate-200/80 p-7">
                <h2 className="text-lg font-extrabold text-slate-950">What happens next</h2>
                <ol className="mt-5 space-y-4">
                  {[
                    "Your enquiry is routed to the relevant business, technical or quality team.",
                    "A team member replies, usually within two working days, to clarify requirements.",
                    "Where appropriate, documentation is shared under a confidentiality agreement.",
                  ].map((t, i) => (
                    <li key={t} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
                      <span className="w-6 h-6 rounded-full bg-primary-light text-primary text-[11px] font-bold flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      {t}
                    </li>
                  ))}
                </ol>
                <p className="mt-5 flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-3.5 h-3.5" /> Illustrative service levels for a demonstration website.
                </p>
              </div>

              <div className="rounded-3xl bg-amber-50 border border-amber-200 p-7">
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-amber-950">
                  <ShieldAlert className="w-5 h-5" /> Reporting a side effect?
                </h2>
                <p className="mt-3 text-sm text-amber-900 leading-relaxed">
                  This is a demonstration website and cannot receive adverse event reports. If you have experienced a side effect from any medicine,
                  contact your doctor or pharmacist, or your national medicines regulator.
                </p>
                <Link href="/legal/pharmacovigilance" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-amber-950 underline underline-offset-4">
                  Read the pharmacovigilance notice <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section id="offices" className="py-20 bg-white">
        <Container>
          <SectionHeading eyebrow="Offices" title="Where to find us" description="All locations and contact details belong to a fictional company." className="mb-10" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offices.map((office) => (
              <div key={office.city} className="rounded-3xl border border-slate-200/80 p-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-dark">{office.name}</p>
                <h3 className="mt-2 text-xl font-extrabold text-slate-950">
                  {office.city}, {office.country}
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{office.description}</p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  <li className="flex gap-2.5">
                    <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" /> {office.address}
                  </li>
                  <li className="flex gap-2.5">
                    <Mail className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                    <a href={`mailto:${office.email}`} className="hover:text-primary break-all">{office.email}</a>
                  </li>
                  {office.phone && (
                    <li className="flex gap-2.5">
                      <Phone className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                      <a href={`tel:${office.phone.replace(/[^+\d]/g, "")}`} className="hover:text-primary">{office.phone}</a>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>

          <h3 className="mt-16 text-lg font-extrabold text-slate-950">Facilities in India</h3>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {facilities.map((f) => (
              <Link
                key={f.slug}
                href="/about#facilities"
                className="group rounded-2xl bg-slate-50 border border-slate-100 p-5 hover:border-primary/30 transition-colors"
              >
                <Building2 className="w-5 h-5 text-teal-accent" />
                <p className="mt-3 text-sm font-bold text-slate-900 group-hover:text-primary transition-colors">{f.name}</p>
                <p className="mt-1 text-xs text-slate-500">{f.location}</p>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-xs text-slate-500">
            Email addresses use the reserved <code>.example</code> domain and phone numbers use ranges reserved for fiction; messages will not be delivered.
          </p>
        </Container>
      </section>
    </>
  );
}
