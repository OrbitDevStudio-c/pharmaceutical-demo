import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Building2, CalendarDays, Eye, FlaskConical, Globe, Mail, MapPin, Phone, Target, Users } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";
import DemoNotice from "@/components/ui/DemoNotice";
import PeopleGrid from "@/components/people/PeopleGrid";
import PresenceMap from "@/components/maps/PresenceMap";
import { company, companyStats, companyStory, coreValues, milestones, mission, offices, vision } from "@/data/company";
import { leadership } from "@/data/people";
import { facilities } from "@/data/facilities";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Company Overview",
  description:
    "About NovaCure Pharma, a fictional India-headquartered pharmaceutical company: history, mission and vision, core values, leadership, milestones, facilities and global presence.",
  path: "/about",
  image: "/images/photos/lab-scientists.webp",
});

export default function AboutPage() {
  const glance = [
    { icon: CalendarDays, label: "Founded", value: `${company.founded}, Ahmedabad` },
    { icon: Building2, label: "Facilities in India", value: `${companyStats.facilitiesInIndia} sites` },
    { icon: Globe, label: "International offices", value: "London · Boston" },
    { icon: Users, label: "Team", value: `${companyStats.employees}+ people` },
    { icon: FlaskConical, label: "Scientists", value: `${companyStats.scientists}+` },
    { icon: MapPin, label: "Partner markets", value: `${companyStats.partnerMarkets}+` },
  ];

  return (
    <>
      <PageHero
        variant="image"
        image="/images/photos/lab-scientists.webp"
        imageAlt="Scientists working in a NovaCure laboratory"
        eyebrow="Company Overview"
        title="Science, Innovation and Commitment to Better Healthcare."
        description="NovaCure Pharma develops and manufactures pharmaceutical formulations from India for partners across international markets, combining formulation science, analytical rigour and disciplined manufacturing."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Company" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#leadership" variant="light">Meet our leadership</ButtonLink>
          <ButtonLink href="#facilities" variant="ghost-light">Our facilities</ButtonLink>
        </div>
      </PageHero>

      {/* Overview */}
      <section id="overview" className="py-24 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <SectionHeading eyebrow="Who we are" title="An integrated development and manufacturing organisation" />
              <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-slate-700">
                {companyStory.introduction.map((p) => (
                  <p key={p.slice(0, 30)}>{p}</p>
                ))}
              </div>
              <div className="mt-10 rounded-3xl bg-slate-50 border border-slate-200/70 p-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-dark">Our founding story</p>
                <p className="mt-3 text-base leading-relaxed text-slate-700">{companyStory.founding}</p>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={0.1}>
              <div className="rounded-3xl bg-slate-950 text-white p-8 lg:sticky lg:top-28">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-300">At a glance</p>
                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-7">
                  {glance.map(({ icon: Icon, label, value }) => (
                    <div key={label}>
                      <dt className="flex items-center gap-2 text-xs text-slate-400">
                        <Icon className="w-4 h-4 text-teal-300" /> {label}
                      </dt>
                      <dd className="mt-1.5 text-lg font-bold">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-8 pt-6 border-t border-white/10 text-xs text-slate-400 leading-relaxed">
                  Headquarters: {company.headquarters}. All figures are illustrative for a fictional demonstration company.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
            {companyStory.pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-slate-200/70 p-7 bg-white">
                  <span className="text-sm font-bold text-primary">0{i + 1}</span>
                  <h3 className="mt-3 text-xl font-extrabold text-slate-950">{pillar.title}</h3>
                  <p className="mt-3 text-slate-600 leading-relaxed">{pillar.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Mission & vision */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Reveal>
              <div className="h-full rounded-[32px] bg-primary text-white p-10 relative overflow-hidden">
                <div className="absolute inset-0 bg-dot-grid-dark opacity-40" />
                <div className="relative">
                  <span className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center">
                    <Target className="w-6 h-6" />
                  </span>
                  <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-100">Our mission</p>
                  <p className="mt-3 text-2xl sm:text-3xl font-bold leading-snug">{mission}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-[32px] bg-slate-950 text-white p-10 relative overflow-hidden">
                <div className="absolute inset-0 bg-dot-grid-dark opacity-40" />
                <div className="relative">
                  <span className="w-12 h-12 rounded-2xl bg-teal-accent/20 text-teal-300 flex items-center justify-center">
                    <Eye className="w-6 h-6" />
                  </span>
                  <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.14em] text-teal-300">Our vision</p>
                  <p className="mt-3 text-2xl sm:text-3xl font-bold leading-snug">{vision}</p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-20">
            <SectionHeading eyebrow="Core values" title="The principles behind every decision" align="center" />
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200/80 rounded-3xl overflow-hidden border border-slate-200/80">
              {coreValues.map((value, i) => (
                <div key={value.title} className="bg-white p-8">
                  <span className="text-xs font-bold text-slate-400 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-lg font-extrabold text-slate-950">{value.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Leadership */}
      <section id="leadership" className="py-24 bg-white">
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Leadership"
              title="An international executive team"
              description="NovaCure's leadership brings together pharmaceutical science, operations, quality and commercial experience from India, the United Kingdom and the United States."
            />
            <DemoNotice className="lg:max-w-sm">
              All people shown are fictional. Portrait cards are placeholders ready for professional photography.
            </DemoNotice>
          </div>
          <PeopleGrid people={leadership} />
        </Container>
      </section>

      {/* Milestones */}
      <section id="milestones" className="py-24 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-grid-dark opacity-30" />
        <Container className="relative">
          <SectionHeading
            tone="dark"
            eyebrow="Milestones"
            title="From a formulation laboratory to an international organisation"
            align="center"
          />
          <ol className="relative mt-16 max-w-4xl mx-auto">
            <span className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-teal-accent to-transparent" aria-hidden="true" />
            {milestones.map((m, i) => (
              <li key={m.year} className={`relative pl-14 md:pl-0 pb-12 last:pb-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-14 md:text-right" : "md:ml-auto md:pl-14"}`}>
                <span
                  className={`absolute top-3 left-[11px] w-[17px] h-[17px] rounded-full bg-slate-950 border-[3px] border-teal-accent ${
                    i % 2 === 0 ? "md:left-auto md:-right-[8.5px]" : "md:-left-[8.5px]"
                  }`}
                  aria-hidden="true"
                />
                <Reveal y={16}>
                  <p className="text-3xl font-extrabold text-teal-300 tabular-nums">{m.year}</p>
                  <h3 className="mt-2 text-lg font-bold">{m.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{m.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Facilities */}
      <section id="facilities" className="py-24 bg-white">
        <Container>
          <SectionHeading
            eyebrow="Facilities"
            title="Four facilities across India"
            description="Each site has a defined role, from corporate leadership and regulatory documentation to manufacturing, research and quality control."
          />
          <div className="mt-16 flex flex-col gap-20">
            {facilities.map((f, i) => (
              <Reveal key={f.slug}>
                <article className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                  <div className={`relative aspect-[4/3] rounded-[32px] overflow-hidden shadow-xl ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                    <Image src={f.image} alt={f.imageAlt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                    <span className="absolute top-5 left-5 text-[11px] font-bold uppercase tracking-[0.12em] px-3 py-1.5 rounded-full bg-white/90 text-slate-800">
                      {f.type}
                    </span>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 text-sm font-semibold text-teal-dark">
                      <MapPin className="w-4 h-4" /> {f.location}
                    </p>
                    <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">{f.name}</h3>
                    <p className="mt-4 text-slate-600 leading-relaxed">{f.description}</p>
                    <dl className="mt-6 grid grid-cols-3 gap-4 py-5 border-y border-slate-100">
                      <div>
                        <dt className="text-xs text-slate-500">Established</dt>
                        <dd className="mt-1 font-bold text-slate-900">{f.established}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Built area</dt>
                        <dd className="mt-1 font-bold text-slate-900">{f.area}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Focus</dt>
                        <dd className="mt-1 font-bold text-slate-900 text-sm leading-snug">{f.type}</dd>
                      </div>
                    </dl>
                    <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {f.capabilities.map((c) => (
                        <li key={c} className="flex gap-2.5 text-sm text-slate-700">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" /> {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <DemoNotice className="mt-16">
            Facilities, areas and capabilities are fictional. Photographs are illustrative and do not show real NovaCure sites.
          </DemoNotice>
        </Container>
      </section>

      {/* Global presence */}
      <section id="global-presence" className="py-24 bg-slate-50 border-t border-slate-100">
        <Container>
          <SectionHeading
            eyebrow="Global presence"
            title="India at the centre, partners worldwide"
            description="India is home to the headquarters, manufacturing, research and quality laboratory. Offices in the United Kingdom and United States support partners in Europe and the Americas."
            className="mb-12"
          />
          <PresenceMap />
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {offices.map((o) => (
              <div key={o.city} className="rounded-3xl bg-white border border-slate-200/70 p-7 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-teal-dark">{o.country}</p>
                <h3 className="mt-2 text-lg font-extrabold text-slate-950">{o.city}: {o.name}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{o.description}</p>
                <ul className="mt-5 space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" /> {o.address}</li>
                  <li className="flex gap-2"><Mail className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" /> <span className="break-all">{o.email}</span></li>
                  {o.phone && <li className="flex gap-2"><Phone className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" /> {o.phone}</li>}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <Container>
          <div className="rounded-[32px] bg-gradient-to-br from-primary to-[#0854A0] text-white p-10 sm:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight">Explore what we make</h2>
              <p className="mt-3 text-blue-100 leading-relaxed">
                Browse the product portfolio, or learn how our research and manufacturing teams work.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/products" variant="light">
                View products <ArrowRight className="w-4 h-4" />
              </ButtonLink>
              <ButtonLink href="/manufacturing" variant="ghost-light">Manufacturing & quality</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
