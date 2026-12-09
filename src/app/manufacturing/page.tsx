import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Boxes,
  ClipboardCheck,
  Factory,
  FlaskConical,
  PackageCheck,
  ScanSearch,
  Warehouse,
  XCircle,
} from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";
import DemoNotice from "@/components/ui/DemoNotice";
import {
  dosageCapabilities,
  infrastructure,
  processFlow,
  qualityElements,
  qualityFrameworks,
  qualityPhilosophy,
  testingCapabilities,
} from "@/data/manufacturing";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Manufacturing & Quality",
  description:
    "Fictional manufacturing and quality information for NovaCure Pharma: dosage-form capabilities, infrastructure, an eight-step manufacturing process, quality management, analytical testing and an honest explanation of quality frameworks.",
  path: "/manufacturing",
  image: "/images/photos/filling-line.webp",
});

const infraIcons = {
  production: Factory,
  "raw-materials": Boxes,
  processing: FlaskConical,
  packaging: PackageCheck,
  warehouse: Warehouse,
  laboratories: ScanSearch,
} as const;

export default function ManufacturingPage() {
  return (
    <>
      <PageHero
        variant="image"
        image="/images/photos/filling-line.webp"
        imageAlt="Automated filling line in a clean manufacturing area"
        eyebrow="Manufacturing & Quality"
        title="Disciplined Manufacturing. Documented Quality."
        description="The Vadodara Formulation Manufacturing Facility produces oral solids, oral liquids and topicals in segregated production blocks, supported by in-plant quality control and a dedicated analytical laboratory in Pune."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Manufacturing" }]}
      >
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl border-t border-white/15 pt-8">
          {[
            ["4", "Dosage-form platforms"],
            ["18,500 m²", "Manufacturing site"],
            ["8", "Controlled process stages"],
            ["10", "Quality system elements"],
          ].map(([value, label]) => (
            <div key={label}>
              <dt className="text-xs text-slate-300">{label}</dt>
              <dd className="text-2xl font-extrabold text-white">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs text-slate-400">Illustrative figures for a fictional company.</p>
      </PageHero>

      {/* Capabilities */}
      <section id="capabilities" className="py-24 bg-white">
        <Container>
          <SectionHeading
            eyebrow="Manufacturing capabilities"
            title="Dosage forms we manufacture"
            description="Each platform runs in its own production block with dedicated air handling, qualified equipment and validated cleaning."
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dosageCapabilities.map((cap, i) => (
              <Reveal key={cap.title} delay={i * 0.05} className={i === 0 ? "lg:row-span-2" : ""}>
                <article
                  className={`h-full rounded-3xl p-7 border ${
                    cap.illustrative ? "border-dashed border-amber-300 bg-amber-50/40" : i === 0 ? "bg-slate-950 text-white border-slate-900" : "bg-white border-slate-200/80"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className={`text-xl font-extrabold ${i === 0 ? "text-white" : "text-slate-950"}`}>{cap.title}</h3>
                    {cap.illustrative && (
                      <span className="text-[10px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 shrink-0">
                        Illustrative
                      </span>
                    )}
                  </div>
                  <p className={`mt-3 text-sm leading-relaxed ${i === 0 ? "text-slate-300" : "text-slate-600"}`}>{cap.description}</p>
                  <ol className="mt-6 space-y-2">
                    {cap.processes.map((p, pi) => (
                      <li key={p} className={`flex items-center gap-3 text-sm ${i === 0 ? "text-slate-200" : "text-slate-700"}`}>
                        <span className={`w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 ${i === 0 ? "bg-white/10" : "bg-primary-light text-primary"}`}>
                          {pi + 1}
                        </span>
                        {p}
                      </li>
                    ))}
                  </ol>
                  {i === 0 && (
                    <div className="relative mt-8 aspect-[16/10] rounded-2xl overflow-hidden">
                      <Image src="/images/photos/lab-cleanroom.webp" alt="Clean processing area" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
                    </div>
                  )}
                  <p className={`mt-6 pt-5 border-t text-xs font-semibold ${i === 0 ? "border-white/10 text-teal-300" : "border-slate-100 text-teal-dark"}`}>
                    {cap.capacity}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Infrastructure */}
      <section id="infrastructure" className="py-24 bg-slate-50 border-y border-slate-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Manufacturing infrastructure"
                title="Built around controlled flows of people, materials and air"
                description="Infrastructure is designed to prevent mix-ups and cross-contamination, and to keep every material's status visible at every step."
              />
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="relative aspect-square rounded-3xl overflow-hidden">
                  <Image src="/images/photos/logistics-warehouse.webp" alt="Temperature-controlled warehouse" fill sizes="(max-width: 1024px) 50vw, 20vw" className="object-cover" />
                </div>
                <div className="relative aspect-square rounded-3xl overflow-hidden mt-8">
                  <Image src="/images/photos/lab-formulation.webp" alt="Analyst handling a sample in the QC laboratory" fill sizes="(max-width: 1024px) 50vw, 20vw" className="object-cover" />
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-500">Photographs are illustrative.</p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {infrastructure.map((area, i) => {
                const Icon = infraIcons[area.id as keyof typeof infraIcons];
                return (
                  <Reveal key={area.id} delay={i * 0.05}>
                    <div className="h-full rounded-3xl bg-white border border-slate-200/80 p-6">
                      <span className="w-11 h-11 rounded-2xl bg-primary-light text-primary flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                      <h3 className="mt-4 text-lg font-extrabold text-slate-950">{area.title}</h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{area.description}</p>
                      <ul className="mt-4 space-y-1.5">
                        {area.points.map((p) => (
                          <li key={p} className="flex gap-2 text-xs font-medium text-slate-700">
                            <BadgeCheck className="w-4 h-4 text-teal-accent shrink-0" /> {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Process flow */}
      <section id="process" className="py-24 bg-white">
        <Container>
          <SectionHeading
            eyebrow="Manufacturing process"
            title="Eight controlled stages from procurement to release"
            align="center"
            className="mb-16"
          />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {processFlow.map((step, i) => (
              <li key={step.step} className="relative">
                <Reveal delay={(i % 4) * 0.06}>
                  <div className="flex items-center gap-3">
                    <span className="w-12 h-12 rounded-2xl bg-slate-950 text-white font-extrabold flex items-center justify-center shrink-0">
                      {String(step.step).padStart(2, "0")}
                    </span>
                    {i < processFlow.length - 1 && (
                      <span className="hidden lg:block flex-1 h-px bg-gradient-to-r from-slate-300 to-transparent" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-slate-950">{step.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{step.description}</p>
                  {(step.step === 3 || step.step === 5 || step.step === 7 || step.step === 8) && (
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-teal-dark bg-teal-light px-2.5 py-1 rounded-full">
                      <ClipboardCheck className="w-3.5 h-3.5" /> Quality checkpoint
                    </span>
                  )}
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Quality management */}
      <section id="quality" className="py-24 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-grid-dark opacity-30" />
        <Container className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <SectionHeading tone="dark" eyebrow="Quality management" title="A quality system owned by everyone" />
              <blockquote className="mt-8 border-l-2 border-teal-accent pl-6 text-lg text-slate-200 leading-relaxed">
                {qualityPhilosophy}
              </blockquote>
              <p className="mt-6 text-sm text-slate-400">
                Quality practices described here are illustrative of a pharmaceutical quality system and describe a fictional company.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 rounded-3xl overflow-hidden border border-white/10">
              {qualityElements.map((el) => (
                <div key={el.title} className="bg-slate-950 p-6">
                  <h3 className="font-bold text-white">{el.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{el.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Testing */}
      <section id="testing" className="py-24 bg-white">
        <Container>
          <SectionHeading
            eyebrow="Testing & analytical capabilities"
            title="How products are tested"
            description="Illustrative analytical capabilities across the in-plant QC laboratory and the Pune Analytical & Quality Laboratory."
            className="mb-10"
          />
          <div className="rounded-3xl border border-slate-200/80 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-[11px] uppercase tracking-[0.1em] text-slate-500">
                <tr>
                  <th scope="col" className="px-6 py-4 font-bold">Test</th>
                  <th scope="col" className="px-6 py-4 font-bold hidden md:table-cell">Technique</th>
                  <th scope="col" className="px-6 py-4 font-bold hidden sm:table-cell">Applies to</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {testingCapabilities.map((t) => (
                  <tr key={t.test} className="align-top">
                    <th scope="row" className="px-6 py-4 font-bold text-slate-950">
                      {t.test}
                      <span className="md:hidden block mt-1 font-normal text-slate-600">{t.technique}</span>
                      <span className="sm:hidden block mt-1 font-normal text-xs text-slate-500">{t.appliesTo}</span>
                    </th>
                    <td className="px-6 py-4 text-slate-700 hidden md:table-cell">{t.technique}</td>
                    <td className="px-6 py-4 text-slate-600 hidden sm:table-cell">{t.appliesTo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* Standards */}
      <section id="standards" className="py-24 bg-slate-50 border-t border-slate-100">
        <Container>
          <SectionHeading
            eyebrow="Certifications & standards"
            title="Industry frameworks, explained honestly"
            description="Pharmaceutical websites often display certificates. Because NovaCure is fictional, this section separates the real frameworks the industry uses from the demonstration practices described on this site."
            className="mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-3xl bg-white border border-slate-200/80 p-7">
              <span className="w-11 h-11 rounded-2xl bg-primary-light text-primary flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-slate-950">1. Industry standards & frameworks</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Real, published standards that pharmaceutical manufacturers use to organise their facilities, processes and quality systems.
              </p>
              <ul className="mt-5 divide-y divide-slate-100">
                {qualityFrameworks.map((f) => (
                  <li key={f.name} className="py-3">
                    <p className="text-sm font-bold text-slate-900">{f.name}</p>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{f.covers}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-white border border-slate-200/80 p-7">
              <span className="w-11 h-11 rounded-2xl bg-teal-light text-teal-dark flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5" />
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-slate-950">2. Demonstration quality practices</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                The practices described on this website, such as deviation management, CAPA, change control and stability monitoring, show how a pharmaceutical quality system modelled on these frameworks is typically organised.
              </p>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                They describe a fictional company and have not been inspected or audited by anyone.
              </p>
            </div>

            <div className="rounded-3xl bg-slate-950 text-white p-7">
              <span className="w-11 h-11 rounded-2xl bg-amber-400/15 text-amber-300 flex items-center justify-center">
                <XCircle className="w-5 h-5" />
              </span>
              <h3 className="mt-4 text-lg font-extrabold">3. Certification status</h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                NovaCure Pharma is a fictional company and holds <strong className="text-white">no certifications, licences, inspection outcomes or regulatory approvals</strong>.
              </p>
              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                This website intentionally displays no certificate images, certificate numbers or accreditation logos.
              </p>
              <p className="mt-6 text-xs text-slate-500">
                In a live deployment, this section would list each certificate with its issuing body, scope and validity, linked to verifiable public records.
              </p>
            </div>
          </div>

          <DemoNotice className="mt-10">
            The company, its facilities and its quality practices are fictional. References to real frameworks do not imply endorsement or compliance.
          </DemoNotice>

          <div className="mt-12 flex flex-wrap gap-3">
            <ButtonLink href="/contact?topic=manufacturing#enquiry">
              Contract manufacturing enquiry <ArrowRight className="w-4 h-4" />
            </ButtonLink>
            <ButtonLink href="/products" variant="outline">Browse products</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
