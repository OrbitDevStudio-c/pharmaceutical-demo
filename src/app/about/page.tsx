import type { Metadata } from "next";
import { ArrowRight, Building2, CalendarDays, FlaskConical, Globe, Mail, MapPin, Phone, Users } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import RevealImage from "@/components/ui/RevealImage";
import ButtonLink from "@/components/ui/ButtonLink";
import DemoNotice from "@/components/ui/DemoNotice";
import Eyebrow from "@/components/ui/Eyebrow";
import Gradient from "@/components/ui/Gradient";
import MoleculeArt from "@/components/ui/MoleculeArt";
import PeopleGrid from "@/components/people/PeopleGrid";
import Timeline from "@/components/about/Timeline";
import WorldMap from "@/components/sections/WorldMap";
import { company, companyStats, companyStory, coreValues, milestones, mission, offices, vision } from "@/data/company";
import { leadership } from "@/data/people";
import { facilities } from "@/data/facilities";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Company Overview",
  description:
    "About NovaCure Pharma, a fictional India-headquartered pharmaceutical company: history, mission and vision, core values, leadership, milestones, facilities and global presence.",
  path: "/about",
  image: "/images/photos/hq-facade.webp",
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
  const [lead, ...introRest] = companyStory.introduction;

  return (
    <>
      <PageHero
        variant="image"
        image="/images/photos/glass-tower.webp"
        imageAlt="Glass office tower against a clear sky"
        eyebrow="Company overview"
        title={
          <>
            Science, Innovation and Commitment to <Gradient tone="dark">Better Healthcare.</Gradient>
          </>
        }
        description="NovaCure Pharma develops and manufactures pharmaceutical formulations from India for partners across international markets, combining formulation science, analytical rigour and disciplined manufacturing."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Company" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#leadership" variant="light">
            Meet our leadership <ArrowRight className="w-4 h-4" />
          </ButtonLink>
          <ButtonLink href="#facilities" variant="ghost-light">
            Our facilities
          </ButtonLink>
        </div>
      </PageHero>

      {/* Overview */}
      <section id="overview" className="py-28 sm:py-36 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Who we are"
                index="01"
                title={
                  <>
                    An integrated <Gradient>development and manufacturing</Gradient> organisation.
                  </>
                }
              />
              <Reveal delay={0.1}>
                <p className="mt-10 text-xl sm:text-[1.55rem] font-medium leading-[1.55] tracking-[-0.01em] text-navy">{lead}</p>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5 text-[15px] leading-[1.8] text-slate-600">
                  {introRest.map((p) => (
                    <p key={p.slice(0, 30)}>{p}</p>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.15} className="relative mt-12 pl-8 border-l-2 border-transparent">
                <span className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary to-teal-accent" aria-hidden="true" />
                <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-teal-dark">Our founding story</p>
                <p className="mt-3 text-lg leading-[1.7] text-ink">{companyStory.founding}</p>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28 space-y-6">
                <RevealImage
                  src="/images/photos/research-pipette.webp"
                  alt="Scientist pipetting samples in a formulation laboratory"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  parallax
                  className="aspect-[16/11] rounded-[28px]"
                />
                <Reveal delay={0.1} className="relative rounded-[28px] bg-navy-glow text-white p-8 overflow-hidden">
                  <div className="absolute inset-0 bg-grid-fine-dark fade-radial opacity-60" aria-hidden="true" />
                  <p className="relative text-[12px] font-bold uppercase tracking-[0.18em] text-teal-300">At a glance</p>
                  <dl className="relative mt-6 grid grid-cols-2 gap-x-6 gap-y-6">
                    {glance.map(({ icon: Icon, label, value }) => (
                      <div key={label} className="flex flex-col-reverse">
                        <dt className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                          <Icon className="w-3.5 h-3.5 text-teal-300" /> {label}
                        </dt>
                        <dd className="text-lg font-bold tracking-tight">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="relative mt-7 pt-5 border-t border-white/10 text-xs text-slate-400 leading-relaxed">
                    Headquarters: {company.headquarters}. All figures are illustrative for a fictional demonstration company.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>

          <ol className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-10">
            {companyStory.pillars.map((pillar, i) => (
              <Reveal as="li" key={pillar.title} delay={i * 0.1} className="relative pt-8 border-t border-slate-200">
                <span className="absolute -top-px left-0 h-px w-16 bg-gradient-to-r from-primary to-teal-accent" aria-hidden="true" />
                <span className="text-5xl font-extrabold tracking-[-0.05em] text-gradient">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-bold tracking-tight text-navy">{pillar.title}</h3>
                <p className="mt-3 text-[15px] text-slate-600 leading-[1.75]">{pillar.description}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Mission & vision */}
      <section className="relative py-28 sm:py-36 bg-slate-50 overflow-hidden">
        <div className="absolute inset-0 bg-grid-fine fade-radial opacity-60" aria-hidden="true" />
        <Container className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Reveal variant="scale" className="lg:col-span-7">
              <div className="relative h-full min-h-[360px] rounded-[36px] bg-brand-gradient text-white p-10 sm:p-14 overflow-hidden flex flex-col">
                <MoleculeArt tone="dark" className="absolute -right-10 -top-6 w-[340px] opacity-60" />
                <p className="relative text-[12px] font-bold uppercase tracking-[0.2em] text-white/80">Our mission</p>
                <p className="relative mt-auto pt-16 text-2xl sm:text-[2.1rem] font-bold tracking-[-0.02em] leading-[1.3]">{mission}</p>
              </div>
            </Reveal>
            <Reveal variant="scale" delay={0.1} className="lg:col-span-5">
              <div className="relative h-full min-h-[360px] rounded-[36px] bg-navy text-white p-10 sm:p-12 overflow-hidden flex flex-col">
                <div className="absolute inset-0 bg-navy-glow" aria-hidden="true" />
                <p className="relative text-[12px] font-bold uppercase tracking-[0.2em] text-teal-300">Our vision</p>
                <p className="relative mt-auto pt-16 text-2xl sm:text-[1.75rem] font-bold tracking-[-0.02em] leading-[1.35]">{vision}</p>
              </div>
            </Reveal>
          </div>

          <div className="mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <SectionHeading
                  eyebrow="Core values"
                  index="02"
                  title={
                    <>
                      The principles behind <Gradient>every decision</Gradient>.
                    </>
                  }
                />
              </div>
            </div>
            <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {coreValues.map((value, i) => (
                <Reveal as="li" key={value.title} delay={(i % 2) * 0.08}>
                  <div className="group gradient-ring h-full rounded-[28px] bg-white border border-slate-200/70 p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-34px_rgba(7,27,54,0.4)]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-400 tabular-nums tracking-[0.18em]">{String(i + 1).padStart(2, "0")}</span>
                      <span className="h-px w-10 bg-slate-200 transition-all duration-500 group-hover:w-16 group-hover:bg-teal-accent" aria-hidden="true" />
                    </div>
                    <h3 className="mt-8 text-xl font-bold tracking-tight text-navy">{value.title}</h3>
                    <p className="mt-3 text-[15px] text-slate-600 leading-[1.75]">{value.description}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Leadership */}
      <section id="leadership" className="py-28 sm:py-36 bg-white">
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
            <SectionHeading
              eyebrow="Leadership"
              index="03"
              title={
                <>
                  An <Gradient>international</Gradient> executive team.
                </>
              }
              description="NovaCure's leadership brings together pharmaceutical science, operations, quality and commercial experience from India, the United Kingdom and the United States."
            />
            <DemoNotice className="lg:max-w-sm">All people shown are fictional. Select a profile to read more.</DemoNotice>
          </div>
          <PeopleGrid people={leadership} />
        </Container>
      </section>

      {/* Milestones */}
      <section id="milestones" className="relative py-28 sm:py-36 bg-navy-glow text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-fine-dark fade-bottom opacity-60" aria-hidden="true" />
        <Container className="relative">
          <SectionHeading
            tone="dark"
            eyebrow="Milestones"
            index="04"
            title={
              <>
                From a formulation laboratory to an <Gradient tone="dark">international organisation</Gradient>.
              </>
            }
            align="center"
          />
          <Timeline items={milestones} />
        </Container>
      </section>

      {/* Facilities */}
      <section id="facilities" className="py-28 sm:py-36 bg-white">
        <Container>
          <SectionHeading
            eyebrow="Facilities"
            index="05"
            title={
              <>
                Four facilities <Gradient>across India</Gradient>.
              </>
            }
            description="Each site has a defined role, from corporate leadership and regulatory documentation to manufacturing, research and quality control."
          />
          <div className="mt-20 flex flex-col gap-24 sm:gap-32">
            {facilities.map((f, i) => (
              <article key={f.slug} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                <div className={`lg:col-span-7 relative ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <RevealImage
                    src={f.image}
                    alt={f.imageAlt}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    parallax
                    from={i % 2 === 1 ? "left" : "bottom"}
                    className="aspect-[16/11] rounded-[32px]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />
                    <span className="absolute top-5 left-5 text-[11px] font-bold uppercase tracking-[0.16em] px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur text-navy">
                      {f.type}
                    </span>
                  </RevealImage>
                  <span
                    className={`hidden lg:block absolute -bottom-10 ${i % 2 === 1 ? "-left-6" : "-right-6"} text-[9rem] font-extrabold tracking-[-0.06em] leading-none text-slate-100 select-none -z-10`}
                    aria-hidden="true"
                  >
                    0{i + 1}
                  </span>
                </div>
                <Reveal className="lg:col-span-5" variant={i % 2 === 1 ? "left" : "right"}>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-teal-dark">
                    <MapPin className="w-4 h-4" /> {f.location}
                  </p>
                  <h3 className="mt-3 text-[1.75rem] sm:text-[2.1rem] font-extrabold tracking-[-0.03em] leading-[1.12] text-navy">{f.name}</h3>
                  <p className="mt-4 text-[15px] text-slate-600 leading-[1.8]">{f.description}</p>
                  <dl className="mt-7 grid grid-cols-2 gap-4 py-5 border-y border-slate-200/80">
                    <div className="flex flex-col-reverse">
                      <dt className="mt-1 text-xs text-slate-500">Established</dt>
                      <dd className="text-2xl font-extrabold tracking-tight text-navy">{f.established}</dd>
                    </div>
                    <div className="flex flex-col-reverse">
                      <dt className="mt-1 text-xs text-slate-500">Built area</dt>
                      <dd className="text-2xl font-extrabold tracking-tight text-navy">{f.area}</dd>
                    </div>
                  </dl>
                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                    {f.capabilities.map((c) => (
                      <li key={c} className="flex gap-2.5 text-sm text-ink">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-teal-accent shrink-0" /> {c}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </article>
            ))}
          </div>
          <DemoNotice className="mt-20">
            Facilities, areas and capabilities are fictional. Photographs are illustrative and do not show real NovaCure sites.
          </DemoNotice>
        </Container>
      </section>

      {/* Global presence */}
      <section id="global-presence" className="py-28 sm:py-32 bg-slate-50 border-t border-slate-100">
        <Container>
          <SectionHeading
            eyebrow="Global presence"
            index="06"
            title={
              <>
                India at the centre, <Gradient>partners worldwide</Gradient>.
              </>
            }
            description="India is home to the headquarters, manufacturing, research and quality laboratory. Offices in the United Kingdom and United States support partners in Europe and the Americas."
            className="mb-12"
          />
          <WorldMap embedded />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {offices.map((o, i) => (
              <Reveal key={o.city} delay={i * 0.08}>
                <div className={`h-full rounded-[28px] p-7 ${i === 0 ? "bg-navy-glow text-white" : "bg-white border border-slate-200/70"}`}>
                  <p className={`text-[11px] font-bold uppercase tracking-[0.18em] ${i === 0 ? "text-teal-300" : "text-teal-dark"}`}>
                    {o.country} · {i === 0 ? "Headquarters" : "Office"}
                  </p>
                  <h3 className={`mt-3 text-2xl font-extrabold tracking-tight ${i === 0 ? "text-white" : "text-navy"}`}>{o.city}</h3>
                  <p className={`mt-1 text-sm font-semibold ${i === 0 ? "text-slate-300" : "text-slate-500"}`}>{o.name}</p>
                  <p className={`mt-4 text-sm leading-relaxed ${i === 0 ? "text-slate-300" : "text-slate-600"}`}>{o.description}</p>
                  <ul className={`mt-6 pt-5 space-y-2 text-sm border-t ${i === 0 ? "border-white/10 text-slate-200" : "border-slate-100 text-ink"}`}>
                    <li className="flex gap-2">
                      <MapPin className="w-4 h-4 mt-0.5 opacity-60 shrink-0" /> {o.address}
                    </li>
                    <li className="flex gap-2">
                      <Mail className="w-4 h-4 mt-0.5 opacity-60 shrink-0" /> <span className="break-all">{o.email}</span>
                    </li>
                    {o.phone && (
                      <li className="flex gap-2">
                        <Phone className="w-4 h-4 mt-0.5 opacity-60 shrink-0" /> {o.phone}
                      </li>
                    )}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <Container>
          <Reveal variant="scale">
            <div className="relative rounded-[40px] bg-navy-glow text-white p-10 sm:p-16 overflow-hidden flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
              <div className="absolute inset-0 bg-grid-fine-dark fade-radial opacity-60" aria-hidden="true" />
              <MoleculeArt tone="dark" className="hidden md:block absolute right-[28%] -bottom-16 w-[300px] opacity-40" />
              <div className="relative max-w-2xl">
                <Eyebrow tone="dark" className="mb-5">
                  Next
                </Eyebrow>
                <h2 className="text-3xl sm:text-[2.6rem] font-extrabold tracking-[-0.03em] leading-[1.1]">
                  Explore <Gradient tone="dark">what we make</Gradient>.
                </h2>
                <p className="mt-4 text-lg text-slate-300 leading-relaxed">Browse the product portfolio, or learn how our research and manufacturing teams work.</p>
              </div>
              <div className="relative flex flex-wrap gap-3">
                <ButtonLink href="/products" variant="light" size="lg">
                  View products <ArrowRight className="w-4 h-4" />
                </ButtonLink>
                <ButtonLink href="/manufacturing" variant="ghost-light" size="lg">
                  Manufacturing &amp; quality
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
