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
import PeopleGrid from "@/components/people/PeopleGrid";
import { lifecycle, pipeline, pipelineStages, researchOverview, researchTherapeuticAreas } from "@/data/research";
import { researchTeam } from "@/data/people";
import { areaColors } from "@/components/products/ProductPack";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Research & Development",
  description:
    "NovaCure Pharma's fictional R&D capabilities: preformulation, formulation development, drug delivery, analytical development, stability studies, process development, therapeutic areas and an internal formulation pipeline.",
  path: "/research",
  image: "/images/photos/research-analytical.webp",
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
        eyebrow="Research & Development"
        title="Formulation Science from Molecule to Manufacture"
        description="At the Hyderabad R&D Centre, preformulation, formulation, analytical and process scientists work as one team to turn well-characterised active ingredients into robust, manufacturable medicines."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Research" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#capabilities" variant="light">Research capabilities</ButtonLink>
          <ButtonLink href="#pipeline" variant="ghost-light">Innovation pipeline</ButtonLink>
        </div>
      </PageHero>

      {/* Overview */}
      <section className="py-24 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="Research overview"
                title="Seven disciplines, one development process"
                description="Each development programme draws on the same connected set of capabilities, so that data generated in preformulation informs formulation, analytical and process decisions downstream."
              />
              <div className="mt-8 relative aspect-[4/3] rounded-[28px] overflow-hidden shadow-xl">
                <Image
                  src="/images/photos/research-analytical.webp"
                  alt="Scientist preparing samples in the analytical development laboratory"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {researchOverview.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.05} className={i === researchOverview.length - 1 ? "sm:col-span-2" : ""}>
                  <div className="h-full rounded-2xl border border-slate-200/80 p-5 hover:border-primary/30 hover:bg-primary-light/40 transition-colors">
                    <span className="text-xs font-bold text-primary tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 font-extrabold text-slate-950">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-grid-dark opacity-30" />
        <div className="absolute -top-40 left-1/3 w-[500px] h-[500px] rounded-full bg-primary/20 blur-[140px]" />
        <Container className="relative">
          <SectionHeading
            tone="dark"
            eyebrow="Research capabilities"
            title="Inside our research disciplines"
            description="Select a capability to see the activities, techniques and conditions behind it."
            className="mb-12"
          />
          <CapabilityTabs />
        </Container>
      </section>

      {/* Therapeutic areas */}
      <section id="therapeutic-areas" className="py-24 bg-white">
        <Container>
          <SectionHeading
            eyebrow="Therapeutic areas"
            title="Where our formulation work is focused"
            description="Our research describes the dosage forms and formulation challenges we work on in each area. It does not make treatment claims for any product."
            className="mb-12"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {researchTherapeuticAreas.map((area, i) => {
              const Icon = areaIcons[area.slug];
              const c = areaColors[area.slug];
              return (
                <Reveal key={area.slug} delay={i * 0.04} className={i === 0 ? "lg:col-span-2" : ""}>
                  <div className="h-full rounded-3xl border border-slate-200/80 p-6 bg-white">
                    <span className="w-11 h-11 rounded-2xl flex items-center justify-center" style={{ backgroundColor: c.soft, color: c.main }}>
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="mt-4 text-lg font-extrabold text-slate-950">{area.name}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{area.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {area.formats.map((f) => (
                        <li key={f} className="text-[11px] font-semibold px-2.5 py-1 rounded-full" style={{ backgroundColor: c.soft, color: c.deep }}>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Lifecycle */}
      <section id="lifecycle" className="py-24 bg-slate-50 border-y border-slate-100">
        <Container>
          <SectionHeading
            eyebrow="Drug development lifecycle"
            title="Seven stages from concept to commercial readiness"
            description="Clinical studies and regulatory submissions, where required, are planned and run by partners in each market. NovaCure supports them with technical documentation."
            align="center"
            className="mb-16"
          />
          <ol className="relative grid grid-cols-1 lg:grid-cols-7 gap-6 lg:gap-4">
            <span className="hidden lg:block absolute top-6 left-[7%] right-[7%] h-0.5 bg-gradient-to-r from-primary via-teal-accent to-primary/30" aria-hidden="true" />
            {lifecycle.map((stage, i) => (
              <li key={stage.step} className="relative flex lg:flex-col gap-4 lg:gap-0">
                <Reveal delay={i * 0.06} className="contents lg:block">
                  <span
                    className={`relative z-10 w-12 h-12 shrink-0 rounded-full flex items-center justify-center text-sm font-extrabold border-4 border-slate-50 lg:mx-auto ${
                      stage.step === 6 ? "bg-white text-slate-500 ring-1 ring-slate-300" : "bg-primary text-white"
                    }`}
                  >
                    {stage.step}
                  </span>
                  <div className="lg:mt-5 lg:text-center">
                    <h3 className="font-extrabold text-slate-950 leading-snug">{stage.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{stage.description}</p>
                    <p className="mt-3 inline-block text-[11px] font-bold uppercase tracking-[0.1em] text-teal-dark bg-teal-light px-2.5 py-1 rounded-full">
                      {stage.output}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Pipeline */}
      <section id="pipeline" className="py-24 bg-white">
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Innovation pipeline"
              title="Internal formulation development programmes"
              description="Programmes are tracked through five internal development stages, from early research to stability assessment."
            />
            <DemoNotice className="lg:max-w-md">
              These are fictional internal formulation programmes. They are not clinical trials and do not represent approved or investigational medicines.
            </DemoNotice>
          </div>

          <div className="hidden md:grid grid-cols-[130px_1fr_repeat(5,minmax(0,1fr))] gap-2 px-6 pb-3 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">
            <span>Programme</span>
            <span>Area · Dosage form</span>
            {pipelineStages.map((s) => (
              <span key={s} className="text-center">{s}</span>
            ))}
          </div>
          <ul className="flex flex-col gap-3">
            {pipeline.map((p) => {
              const stageIndex = pipelineStages.indexOf(p.stage);
              return (
                <li key={p.code} className="rounded-2xl border border-slate-200/80 bg-white p-6 md:py-5 hover:shadow-md transition-shadow">
                  <div className="grid grid-cols-1 md:grid-cols-[130px_1fr_repeat(5,minmax(0,1fr))] gap-3 md:gap-2 md:items-center">
                    <span className="font-extrabold text-primary tabular-nums">{p.code}</span>
                    <div>
                      <p className="font-bold text-slate-950">{p.area}</p>
                      <p className="text-sm text-slate-600">{p.dosageForm}</p>
                    </div>
                    <div className="md:col-span-5 relative h-2.5 rounded-full bg-slate-100" role="img" aria-label={`Current stage: ${p.stage} (${stageIndex + 1} of ${pipelineStages.length})`}>
                      <span
                        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-primary to-teal-accent"
                        style={{ width: `${((stageIndex + 1) / pipelineStages.length) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="mt-3 md:mt-4 md:pl-[138px] flex flex-col md:flex-row md:items-start gap-2 md:gap-6">
                    <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.1em] text-teal-dark bg-teal-light px-2.5 py-1 rounded-full w-fit">
                      {p.stage}
                    </span>
                    <p className="text-sm text-slate-600 leading-relaxed">{p.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Research team */}
      <section id="team" className="py-24 bg-slate-50 border-t border-slate-100">
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Research team"
              title="The scientists behind our formulations"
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

      <section className="py-20 bg-white">
        <Container>
          <div className="rounded-[32px] bg-slate-950 text-white p-10 sm:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-dot-grid-dark opacity-30" />
            <div className="relative max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight">Collaborate with our research team</h2>
              <p className="mt-3 text-slate-300 leading-relaxed">
                We welcome co-development, technology transfer and research collaboration enquiries.
              </p>
            </div>
            <ButtonLink href="/contact?topic=research#enquiry" variant="secondary" className="relative shrink-0">
              Start a research enquiry <ArrowRight className="w-4 h-4" />
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
