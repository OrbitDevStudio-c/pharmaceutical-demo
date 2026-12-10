import type { Metadata } from "next";
import Image from "next/image";
import { Activity, ArrowRight, Brain, Droplets, HeartPulse, Leaf, Stethoscope, Wind } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";
import DemoNotice from "@/components/ui/DemoNotice";
import CapabilityTabs from "@/components/research/CapabilityTabs";
import PipelineChart from "@/components/research/PipelineChart";
import RevealImage from "@/components/ui/RevealImage";
import Eyebrow from "@/components/ui/Eyebrow";
import Gradient from "@/components/ui/Gradient";
import MoleculeArt from "@/components/ui/MoleculeArt";
import DrawLine from "@/components/ui/DrawLine";
import PeopleGrid from "@/components/people/PeopleGrid";
import { lifecycle, researchOverview, researchTherapeuticAreas } from "@/data/research";
import { researchTeam } from "@/data/people";
import { areaColors } from "@/components/products/ProductPack";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Research & Development",
  description:
    "NovaCure Pharma's fictional R&D capabilities: preformulation, formulation development, drug delivery, analytical development, stability studies, process development, therapeutic areas and an internal formulation pipeline.",
  path: "/research",
  image: "/images/photos/research-pipette.webp",
});

const areaIcons = {
  cardiovascular: HeartPulse,
  "diabetes-metabolic": Activity,
  respiratory: Wind,
  gastrointestinal: Stethoscope,
  dermatology: Droplets,
  neurological: Brain,
  "nutrition-wellness": Leaf,
} as const;

export default function ResearchPage() {
  return (
    <>
      <PageHero
        variant="dark"
        eyebrow="Research & development"
        title={
          <>
            Formulation science from molecule to <Gradient tone="dark">manufacture</Gradient>.
          </>
        }
        description="At the Hyderabad R&D Centre, preformulation, formulation, analytical and process scientists work as one team to turn well-characterised active ingredients into robust, manufacturable medicines."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Research" }]}
        aside={
          <div className="relative">
            <RevealImage
              src="/images/photos/research-pipette.webp"
              alt="Scientist pipetting samples into tubes in a research laboratory"
              sizes="(max-width: 1024px) 90vw, 38vw"
              priority
              className="aspect-[4/5] rounded-[32px] border border-white/10"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
            </RevealImage>
            <MoleculeArt tone="dark" className="absolute -left-16 -bottom-12 w-56 opacity-80 hidden sm:block" />
            <div className="absolute right-5 bottom-5 left-5 sm:left-auto sm:w-64 rounded-2xl glass-panel-dark p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-300">Hyderabad R&amp;D Centre</p>
              <p className="mt-1.5 text-sm text-white leading-snug">Preformulation, formulation, analytical and process development under one roof.</p>
            </div>
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#capabilities" variant="light">
            Research capabilities <ArrowRight className="w-4 h-4" />
          </ButtonLink>
          <ButtonLink href="#pipeline" variant="ghost-light">
            Innovation pipeline
          </ButtonLink>
        </div>
      </PageHero>

      {/* Overview */}
      <section className="py-28 sm:py-36 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  eyebrow="Research overview"
                  index="01"
                  title={
                    <>
                      Seven disciplines, <Gradient>one development process</Gradient>.
                    </>
                  }
                  description="Each development programme draws on the same connected set of capabilities, so that data generated in preformulation informs formulation, analytical and process decisions downstream."
                />
                <RevealImage
                  src="/images/photos/lab-scientists.webp"
                  alt="Scientists working with a microscope in a research laboratory"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  parallax
                  className="mt-10 aspect-[16/11] rounded-[28px]"
                />
              </div>
            </div>
            <ol className="lg:col-span-7 border-t border-slate-200">
              {researchOverview.map((item, i) => (
                <Reveal as="li" key={item.title} delay={i * 0.04} className="group grid grid-cols-[56px_1fr] gap-4 py-7 border-b border-slate-200">
                  <span className="text-3xl font-extrabold tracking-[-0.05em] text-slate-200 group-hover:text-gradient transition-colors tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-navy">{item.title}</h3>
                    <p className="mt-2 text-[15px] text-slate-600 leading-[1.75]">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="relative py-28 sm:py-36 bg-navy-glow overflow-hidden">
        <div className="absolute inset-0 bg-grid-fine-dark fade-radial opacity-60" aria-hidden="true" />
        <Container className="relative">
          <SectionHeading
            tone="dark"
            eyebrow="Research capabilities"
            index="02"
            title={
              <>
                Inside our <Gradient tone="dark">research disciplines</Gradient>.
              </>
            }
            description="Select a capability to see the activities, techniques and conditions behind it."
            className="mb-14"
          />
          <CapabilityTabs />
        </Container>
      </section>

      {/* Therapeutic areas */}
      <section id="therapeutic-areas" className="py-28 sm:py-36 bg-white">
        <Container>
          <SectionHeading
            eyebrow="Therapeutic areas"
            index="03"
            title={
              <>
                Where our formulation work <Gradient>is focused</Gradient>.
              </>
            }
            description="Our research describes the dosage forms and formulation challenges we work on in each area. It does not make treatment claims for any product."
            className="mb-14"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {researchTherapeuticAreas.map((area, i) => {
              const Icon = areaIcons[area.slug];
              const c = areaColors[area.slug];
              const feature = i === 0;
              return (
                <Reveal
                  key={area.slug}
                  delay={(i % 4) * 0.06}
                  className={feature ? "sm:col-span-2 lg:row-span-2" : i >= researchTherapeuticAreas.length - 2 && researchTherapeuticAreas.length % 2 === 1 ? "lg:col-span-2" : ""}
                >
                  {feature ? (
                    <div className="group relative h-full min-h-[420px] rounded-[28px] overflow-hidden text-white flex flex-col justify-end p-8 sm:p-10">
                      <Image
                        src="/images/photos/blister-packs.webp"
                        alt="Tablets in blister packs"
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/75 to-navy/10" />
                      <span className="relative w-12 h-12 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                      <h3 className="relative mt-6 text-3xl font-extrabold tracking-tight">{area.name}</h3>
                      <p className="relative mt-3 text-[17px] text-slate-200 leading-[1.7] max-w-md">{area.description}</p>
                      <ul className="relative mt-5 flex flex-wrap gap-1.5">
                        {area.formats.map((f) => (
                          <li key={f} className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/15 backdrop-blur text-white">
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                  <div
                    className="group relative h-full rounded-[28px] border border-slate-200/70 p-7 bg-white overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-34px_rgba(7,27,54,0.4)]"
                  >
                    <span
                      className="absolute -right-10 -top-10 w-40 h-40 rounded-full opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-40"
                      style={{ backgroundColor: c.main }}
                      aria-hidden="true"
                    />
                    <Icon
                      className={`absolute right-6 top-6 w-14 h-14 opacity-[0.07] transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6`}
                      style={{ color: c.main }}
                      aria-hidden="true"
                    />
                    <span className="relative w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: c.soft, color: c.main }}>
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className={`relative mt-6 font-extrabold tracking-tight text-navy text-xl`}>{area.name}</h3>
                    <p className={`relative mt-3 text-slate-600 leading-[1.7] text-sm`}>{area.description}</p>
                    <ul className="relative mt-5 flex flex-wrap gap-1.5">
                      {area.formats.map((f) => (
                        <li key={f} className="text-[11px] font-semibold px-2.5 py-1 rounded-full" style={{ backgroundColor: c.soft, color: c.deep }}>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Lifecycle */}
      <section id="lifecycle" className="relative py-28 sm:py-36 bg-slate-50 overflow-hidden">
        <div className="absolute inset-0 bg-grid-fine fade-radial opacity-60" aria-hidden="true" />
        <Container className="relative">
          <SectionHeading
            eyebrow="Drug development lifecycle"
            index="04"
            title={
              <>
                Seven stages from concept to <Gradient>commercial readiness</Gradient>.
              </>
            }
            description="Clinical studies and regulatory submissions, where required, are planned and run by partners in each market. NovaCure supports them with technical documentation."
            align="center"
            className="mb-20"
          />
          <ol className="relative grid grid-cols-1 lg:grid-cols-7 gap-0 lg:gap-4">
            <span className="hidden lg:block absolute top-6 left-[7%] right-[7%] h-0.5 bg-slate-200" aria-hidden="true" />
            <DrawLine className="hidden lg:block absolute top-6 left-[7%] right-[7%] h-0.5 bg-gradient-to-r from-primary via-blue-2 to-teal-accent" duration={2.2} />
            <span className="lg:hidden absolute left-6 top-6 bottom-6 w-0.5 bg-slate-200" aria-hidden="true" />
            <DrawLine direction="vertical" className="lg:hidden absolute left-6 top-6 bottom-6 w-0.5 bg-gradient-to-b from-primary to-teal-accent" duration={2.2} />
            {lifecycle.map((stage, i) => {
              const partner = stage.step === 6;
              return (
                <Reveal as="li" key={stage.step} delay={0.15 + i * 0.12} className="relative flex lg:flex-col gap-5 lg:gap-0 pb-10 lg:pb-0">
                  <span
                    className={`relative z-10 w-12 h-12 shrink-0 rounded-full flex items-center justify-center text-sm font-extrabold ring-[6px] ring-slate-50 lg:mx-auto ${
                      partner ? "bg-white text-slate-500 border border-dashed border-slate-400" : "bg-navy text-white"
                    }`}
                  >
                    {String(stage.step).padStart(2, "0")}
                  </span>
                  <div className="lg:mt-6 lg:text-center">
                    <h3 className="font-bold text-navy leading-snug">{stage.title}</h3>
                    <p className="mt-2 text-[13px] text-slate-600 leading-relaxed">{stage.description}</p>
                    <p
                      className={`mt-3 inline-block text-[10px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full ${
                        partner ? "bg-slate-200/70 text-slate-600" : "bg-teal-light text-teal-dark"
                      }`}
                    >
                      {stage.output}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* Pipeline */}
      <section id="pipeline" className="py-28 sm:py-36 bg-white">
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
            <SectionHeading
              eyebrow="Innovation pipeline"
              index="05"
              title={
                <>
                  Internal formulation <Gradient>development programmes</Gradient>.
                </>
              }
              description="Programmes are tracked through five internal development stages, from early research to stability assessment. Select a programme for details."
            />
            <DemoNotice className="lg:max-w-md">
              These are fictional internal formulation programmes. They are not clinical trials and do not represent approved or investigational medicines.
            </DemoNotice>
          </div>
          <Reveal>
            <PipelineChart />
          </Reveal>
        </Container>
      </section>

      {/* Research team */}
      <section id="team" className="relative py-28 sm:py-36 bg-slate-50 overflow-hidden">
        <div className="absolute inset-0 bg-grid-fine fade-radial opacity-50" aria-hidden="true" />
        <Container className="relative">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
            <SectionHeading
              eyebrow="Research team"
              index="06"
              title={
                <>
                  The scientists behind <Gradient>our formulations</Gradient>.
                </>
              }
              description="Our research group is led by experienced formulation, analytical, stability and process scientists, most of whom are women."
            />
            <ButtonLink href="/about#leadership" variant="outline" className="shrink-0">
              Executive leadership <ArrowRight className="w-4 h-4" />
            </ButtonLink>
          </div>
          <PeopleGrid people={researchTeam} variant="research" />
          <p className="mt-8 text-xs text-slate-500">All profiles are fictional and form part of the demonstration company.</p>
        </Container>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-28 sm:py-32 text-white">
        <Image src="/images/photos/glass-tower.webp" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/50" />
        <Container className="relative">
          <Reveal className="max-w-2xl">
            <Eyebrow tone="dark" className="mb-6">
              Collaborate
            </Eyebrow>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.05]">
              Collaborate with our <Gradient tone="dark">research team</Gradient>.
            </h2>
            <p className="mt-5 text-lg text-slate-300 leading-relaxed">We welcome co-development, technology transfer and research collaboration enquiries.</p>
            <ButtonLink href="/contact?topic=research#enquiry" variant="light" size="lg" className="mt-10">
              Start a research enquiry <ArrowRight className="w-4 h-4" />
            </ButtonLink>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
