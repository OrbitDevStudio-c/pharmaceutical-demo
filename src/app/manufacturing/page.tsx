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
import RevealImage from "@/components/ui/RevealImage";
import ButtonLink from "@/components/ui/ButtonLink";
import DemoNotice from "@/components/ui/DemoNotice";
import Eyebrow from "@/components/ui/Eyebrow";
import Gradient from "@/components/ui/Gradient";
import MoleculeArt from "@/components/ui/MoleculeArt";
import DrawLine from "@/components/ui/DrawLine";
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

/** Imagery and bento placement for each dosage-form platform. */
const capabilityLayout: Record<string, { span: string; image?: string; alt?: string }> = {
  Tablets: { span: "lg:col-span-2", image: "/images/photos/tablets-blue.webp", alt: "White tablets on a blue surface" },
  Capsules: { span: "", image: "/images/photos/capsules.webp", alt: "Two-tone capsules" },
  "Oral Liquids": { span: "", image: "/images/photos/bottling-line.webp", alt: "Bottles moving along an automated line" },
  "Topical Formulations": { span: "" },
  "Sterile Formulations": { span: "" },
};

const checkpoints = new Set([3, 5, 7, 8]);

export default function ManufacturingPage() {
  return (
    <>
      <PageHero
        variant="image"
        image="/images/photos/filling-line.webp"
        imageAlt="Automated filling line in a clean manufacturing area"
        eyebrow="Manufacturing & Quality"
        title={
          <>
            Disciplined Manufacturing. <Gradient tone="dark">Documented Quality.</Gradient>
          </>
        }
        description="The Vadodara Formulation Manufacturing Facility produces oral solids, oral liquids and topicals in segregated production blocks, supported by in-plant quality control and a dedicated analytical laboratory in Pune."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Manufacturing" }]}
      >
        <dl className="grid grid-cols-2 sm:grid-cols-4 max-w-3xl border-t border-white/15">
          {[
            ["4", "Dosage-form platforms"],
            ["18,500 m²", "Manufacturing site"],
            ["8", "Controlled process stages"],
            ["10", "Quality system elements"],
          ].map(([value, label], i) => (
            <div key={label} className={`pt-6 pr-4 flex flex-col-reverse ${i > 0 ? "sm:pl-5 sm:border-l sm:border-white/15" : ""}`}>
              <dt className="mt-1 text-xs text-slate-300">{label}</dt>
              <dd className="text-3xl font-extrabold tracking-[-0.03em] text-white">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-xs text-slate-400">Illustrative figures for a fictional company.</p>
      </PageHero>

      {/* Capabilities */}
      <section id="capabilities" className="py-28 sm:py-36 bg-white">
        <Container>
          <SectionHeading
            eyebrow="Manufacturing capabilities"
            index="01"
            title={
              <>
                Dosage forms <Gradient>we manufacture</Gradient>.
              </>
            }
            description="Each platform runs in its own production block with dedicated air handling, qualified equipment and validated cleaning."
            className="mb-14"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {dosageCapabilities.map((cap, i) => {
              const layout = capabilityLayout[cap.title] ?? { span: "" };
              if (cap.illustrative) {
                return (
                  <Reveal key={cap.title} delay={(i % 4) * 0.06} variant="scale" className={layout.span}>
                    <article className="h-full rounded-[28px] border-2 border-dashed border-amber-300/80 bg-amber-50/40 p-7 flex flex-col">
                      <span className="w-fit text-[10px] font-bold uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
                        Illustrative only
                      </span>
                      <h3 className="mt-5 text-xl font-extrabold tracking-tight text-navy">{cap.title}</h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{cap.description}</p>
                      <ol className="mt-5 space-y-1.5">
                        {cap.processes.map((p) => (
                          <li key={p} className="text-[13px] text-slate-500">
                            · {p}
                          </li>
                        ))}
                      </ol>
                      <p className="mt-auto pt-5 text-xs font-semibold text-amber-800">{cap.capacity}</p>
                    </article>
                  </Reveal>
                );
              }
              if (!layout.image) {
                return (
                  <Reveal key={cap.title} delay={(i % 4) * 0.06} variant="scale" className={layout.span}>
                    <article className="relative h-full rounded-[28px] bg-navy-glow text-white p-7 overflow-hidden flex flex-col">
                      <MoleculeArt tone="dark" className="absolute -right-12 -top-8 w-56 opacity-50" />
                      <h3 className="relative mt-24 text-xl font-extrabold tracking-tight">{cap.title}</h3>
                      <p className="relative mt-2 text-sm text-slate-300 leading-relaxed">{cap.description}</p>
                      <ol className="relative mt-5 space-y-2">
                        {cap.processes.map((p, pi) => (
                          <li key={p} className="flex items-center gap-2.5 text-[13px] text-slate-200">
                            <span className="text-[10px] font-bold text-teal-300 tabular-nums">{String(pi + 1).padStart(2, "0")}</span>
                            {p}
                          </li>
                        ))}
                      </ol>
                      <p className="relative mt-auto pt-6 text-xs font-semibold text-teal-300">{cap.capacity}</p>
                    </article>
                  </Reveal>
                );
              }
              return (
                <Reveal key={cap.title} delay={(i % 4) * 0.06} variant="scale" className={layout.span}>
                  <article className="group h-full rounded-[28px] bg-white border border-slate-200/70 overflow-hidden flex flex-col transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_34px_70px_-36px_rgba(7,27,54,0.45)]">
                    <div className={`relative overflow-hidden ${layout.span ? "aspect-[21/9]" : "aspect-[16/10]"}`}>
                      <Image
                        src={layout.image}
                        alt={layout.alt ?? ""}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
                      <h3 className="absolute left-6 bottom-5 text-2xl font-extrabold tracking-tight text-white">{cap.title}</h3>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <p className="text-sm text-slate-600 leading-relaxed">{cap.description}</p>
                      <ol className={`mt-5 grid gap-2 ${layout.span ? "sm:grid-cols-2" : ""}`}>
                        {cap.processes.map((p, pi) => (
                          <li key={p} className="flex items-center gap-2.5 text-[13px] text-ink">
                            <span className="w-6 h-6 rounded-full bg-primary-light text-primary text-[10px] font-bold flex items-center justify-center shrink-0">
                              {pi + 1}
                            </span>
                            {p}
                          </li>
                        ))}
                      </ol>
                      <p className="mt-auto pt-5 border-t border-slate-100 text-xs font-semibold text-teal-dark">{cap.capacity}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Infrastructure */}
      <section id="infrastructure" className="relative py-28 sm:py-36 bg-slate-50 overflow-hidden">
        <div className="absolute inset-0 bg-grid-fine fade-radial opacity-60" aria-hidden="true" />
        <Container className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  eyebrow="Manufacturing infrastructure"
                  index="02"
                  title={
                    <>
                      Built around controlled flows of <Gradient>people, materials and air</Gradient>.
                    </>
                  }
                  description="Infrastructure is designed to prevent mix-ups and cross-contamination, and to keep every material's status visible at every step."
                />
                <div className="relative mt-10 pb-14 pr-14">
                  <RevealImage
                    src="/images/photos/warehouse-racking.webp"
                    alt="Warehouse racking with palletised stock"
                    sizes="(max-width: 1024px) 80vw, 30vw"
                    parallax
                    className="aspect-[4/3] rounded-[28px]"
                  />
                  <RevealImage
                    src="/images/photos/microscope-qc.webp"
                    alt="Microscope examination in the quality control laboratory"
                    sizes="(max-width: 1024px) 50vw, 18vw"
                    from="left"
                    className="absolute right-0 bottom-0 w-[52%] aspect-square rounded-[24px] border-8 border-slate-50 shadow-[0_24px_50px_-24px_rgba(7,27,54,0.45)]"
                  />
                </div>
                <p className="text-xs text-slate-500">Photographs are illustrative.</p>
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {infrastructure.map((area, i) => {
                const Icon = infraIcons[area.id as keyof typeof infraIcons];
                return (
                  <Reveal key={area.id} delay={(i % 2) * 0.08} className={i % 2 === 1 ? "sm:mt-10" : ""}>
                    <div className="group gradient-ring h-full rounded-[28px] bg-white border border-slate-200/70 p-7 transition-all duration-500 hover:shadow-[0_30px_60px_-36px_rgba(7,27,54,0.4)]">
                      <div className="flex items-center justify-between">
                        <span className="w-12 h-12 rounded-2xl bg-primary-light text-primary flex items-center justify-center transition-colors duration-500 group-hover:bg-navy group-hover:text-white">
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="text-xs font-bold text-slate-300 tabular-nums tracking-[0.16em]">{String(i + 1).padStart(2, "0")}</span>
                      </div>
                      <h3 className="mt-6 text-xl font-bold tracking-tight text-navy">{area.title}</h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{area.description}</p>
                      <ul className="mt-5 pt-5 border-t border-slate-100 space-y-2">
                        {area.points.map((p) => (
                          <li key={p} className="flex gap-2 text-[13px] font-medium text-ink">
                            <BadgeCheck className="w-4 h-4 text-teal-accent shrink-0 mt-px" /> {p}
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
      <section id="process" className="py-28 sm:py-36 bg-white">
        <Container>
          <SectionHeading
            eyebrow="Manufacturing process"
            index="03"
            title={
              <>
                Eight controlled stages from <Gradient>procurement to release</Gradient>.
              </>
            }
            align="center"
            className="mb-20"
          />
          {[processFlow.slice(0, 4), processFlow.slice(4)].map((row, r) => (
            <ol key={r} className={`relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 ${r === 1 ? "mt-16" : ""}`}>
              <span className="hidden lg:block absolute top-7 left-7 right-[12%] h-px bg-slate-200" aria-hidden="true" />
              <DrawLine className="hidden lg:block absolute top-7 left-7 right-[12%] h-px bg-gradient-to-r from-primary to-teal-accent" duration={1.8} />
              {row.map((step, i) => (
                <Reveal as="li" key={step.step} delay={0.1 + i * 0.12} className="relative">
                  <span className="relative z-10 flex items-center justify-center w-14 h-14 rounded-2xl bg-navy text-white text-lg font-extrabold shadow-[0_14px_30px_-14px_rgba(7,27,54,0.7)] ring-8 ring-white">
                    {String(step.step).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 text-lg font-bold tracking-tight text-navy">{step.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{step.description}</p>
                  {checkpoints.has(step.step) && (
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-teal-dark bg-teal-light px-2.5 py-1 rounded-full">
                      <ClipboardCheck className="w-3.5 h-3.5" /> Quality checkpoint
                    </span>
                  )}
                </Reveal>
              ))}
            </ol>
          ))}
        </Container>
      </section>

      {/* Quality management */}
      <section id="quality" className="relative py-28 sm:py-36 bg-navy-glow text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-fine-dark fade-radial opacity-60" aria-hidden="true" />
        <Container className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  tone="dark"
                  eyebrow="Quality management"
                  index="04"
                  title={
                    <>
                      A quality system <Gradient tone="dark">owned by everyone</Gradient>.
                    </>
                  }
                />
                <Reveal delay={0.1}>
                  <blockquote className="relative mt-10 text-xl sm:text-2xl font-medium leading-[1.55] tracking-[-0.01em] text-white/95">
                    <span className="absolute -left-2 -top-8 text-7xl font-extrabold text-teal-300/30 leading-none" aria-hidden="true">
                      &ldquo;
                    </span>
                    {qualityPhilosophy}
                  </blockquote>
                  <p className="mt-6 text-sm text-slate-400">
                    Quality practices described here are illustrative of a pharmaceutical quality system and describe a fictional company.
                  </p>
                </Reveal>
              </div>
            </div>
            <ol className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 rounded-[28px] overflow-hidden border border-white/10">
              {qualityElements.map((el, i) => (
                <Reveal as="li" key={el.title} variant="fade" delay={(i % 2) * 0.06} className="group bg-navy/95 p-7 transition-colors duration-500 hover:bg-[#0B2547]">
                  <span className="text-sm font-extrabold text-gradient-light tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-lg font-bold">{el.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">{el.description}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Testing */}
      <section id="testing" className="py-28 sm:py-36 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Testing & analytical capabilities"
                index="05"
                title={
                  <>
                    How products <Gradient>are tested</Gradient>.
                  </>
                }
                description="Illustrative analytical capabilities across the in-plant QC laboratory and the Pune Analytical & Quality Laboratory."
              />
              <RevealImage
                src="/images/photos/research-analytical.webp"
                alt="Analyst preparing samples in an analytical laboratory"
                sizes="(max-width: 1024px) 100vw, 30vw"
                className="mt-10 aspect-[4/5] rounded-[28px] hidden lg:block"
              />
            </div>
            <Reveal className="lg:col-span-8">
              <div className="rounded-[28px] border border-slate-200/70 overflow-hidden shadow-[0_30px_70px_-50px_rgba(7,27,54,0.45)]">
                <table className="w-full text-left text-sm">
                  <thead className="bg-navy text-[11px] uppercase tracking-[0.14em] text-slate-300">
                    <tr>
                      <th scope="col" className="px-6 py-4 font-bold">Test</th>
                      <th scope="col" className="px-6 py-4 font-bold hidden md:table-cell">Technique</th>
                      <th scope="col" className="px-6 py-4 font-bold hidden sm:table-cell">Applies to</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {testingCapabilities.map((t, i) => (
                      <tr key={t.test} className="align-top transition-colors hover:bg-primary-light/40">
                        <th scope="row" className="px-6 py-5 font-bold text-navy">
                          <span className="flex items-start gap-3">
                            <span className="text-[11px] font-bold text-slate-300 tabular-nums mt-0.5">{String(i + 1).padStart(2, "0")}</span>
                            <span>
                              {t.test}
                              <span className="md:hidden block mt-1 font-normal text-slate-600">{t.technique}</span>
                              <span className="sm:hidden block mt-1 font-normal text-xs text-slate-500">{t.appliesTo}</span>
                            </span>
                          </span>
                        </th>
                        <td className="px-6 py-5 text-ink hidden md:table-cell">{t.technique}</td>
                        <td className="px-6 py-5 text-slate-500 hidden sm:table-cell">{t.appliesTo}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Standards */}
      <section id="standards" className="relative py-28 sm:py-36 bg-slate-50 overflow-hidden">
        <div className="absolute inset-0 bg-grid-fine fade-radial opacity-60" aria-hidden="true" />
        <Container className="relative">
          <SectionHeading
            eyebrow="Certifications & standards"
            index="06"
            title={
              <>
                Industry frameworks, <Gradient>explained honestly</Gradient>.
              </>
            }
            description="Pharmaceutical websites often display certificates. Because NovaCure is fictional, this section separates the real frameworks the industry uses from the demonstration practices described on this site."
            className="mb-14"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <Reveal className="rounded-[28px] bg-white border border-slate-200/70 p-8">
              <span className="w-12 h-12 rounded-2xl bg-primary-light text-primary flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </span>
              <p className="mt-6 text-xs font-bold text-primary tracking-[0.16em]">01</p>
              <h3 className="mt-1 text-xl font-bold tracking-tight text-navy">Industry standards &amp; frameworks</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Real, published standards that pharmaceutical manufacturers use to organise their facilities, processes and quality systems.
              </p>
              <ul className="mt-5 divide-y divide-slate-100 border-t border-slate-100">
                {qualityFrameworks.map((f) => (
                  <li key={f.name} className="py-3">
                    <p className="text-sm font-bold text-navy">{f.name}</p>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{f.covers}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="rounded-[28px] bg-white border border-slate-200/70 p-8">
              <span className="w-12 h-12 rounded-2xl bg-teal-light text-teal-dark flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5" />
              </span>
              <p className="mt-6 text-xs font-bold text-teal-dark tracking-[0.16em]">02</p>
              <h3 className="mt-1 text-xl font-bold tracking-tight text-navy">Demonstration quality practices</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                The practices described on this website, such as deviation management, CAPA, change control and stability monitoring, show how a pharmaceutical
                quality system modelled on these frameworks is typically organised.
              </p>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed">They describe a fictional company and have not been inspected or audited by anyone.</p>
            </Reveal>

            <Reveal delay={0.16} className="relative rounded-[28px] bg-navy-glow text-white p-8 overflow-hidden">
              <span className="w-12 h-12 rounded-2xl bg-amber-400/15 text-amber-300 flex items-center justify-center">
                <XCircle className="w-5 h-5" />
              </span>
              <p className="mt-6 text-xs font-bold text-amber-300 tracking-[0.16em]">03</p>
              <h3 className="mt-1 text-xl font-bold tracking-tight">Certification status</h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                NovaCure Pharma is a fictional company and holds <strong className="text-white">no certifications, licences, inspection outcomes or regulatory approvals</strong>.
              </p>
              <p className="mt-4 text-sm text-slate-300 leading-relaxed">This website intentionally displays no certificate images, certificate numbers or accreditation logos.</p>
              <p className="mt-6 pt-5 border-t border-white/10 text-xs text-slate-400">
                In a live deployment, this section would list each certificate with its issuing body, scope and validity, linked to verifiable public records.
              </p>
            </Reveal>
          </div>

          <DemoNotice className="mt-10">
            The company, its facilities and its quality practices are fictional. References to real frameworks do not imply endorsement or compliance.
          </DemoNotice>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <Container>
          <Reveal variant="scale">
            <div className="relative rounded-[40px] overflow-hidden bg-navy-glow text-white p-10 sm:p-16">
              <div className="absolute inset-0 bg-grid-fine-dark fade-radial opacity-50" aria-hidden="true" />
              <MoleculeArt tone="dark" className="hidden md:block absolute -right-10 top-1/2 -translate-y-1/2 w-[380px] opacity-70" />
              <div className="relative max-w-2xl">
                <Eyebrow tone="dark" className="mb-5">
                  Contract manufacturing
                </Eyebrow>
                <h2 className="text-3xl sm:text-[2.6rem] font-extrabold tracking-[-0.03em] leading-[1.1]">
                  Manufacture with a <Gradient tone="dark">disciplined partner</Gradient>.
                </h2>
                <p className="mt-4 text-lg text-slate-300 leading-relaxed">Tell us about your product, volumes and markets, and our manufacturing team will respond.</p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <ButtonLink href="/contact?topic=manufacturing#enquiry" variant="light" size="lg">
                    Contract manufacturing enquiry <ArrowRight className="w-4 h-4" />
                  </ButtonLink>
                  <ButtonLink href="/products" variant="ghost-light" size="lg">
                    Browse products
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
