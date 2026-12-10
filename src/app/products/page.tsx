import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowRight, FileText, Handshake, Factory, Truck } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import DemoNotice from "@/components/ui/DemoNotice";
import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeading from "@/components/ui/SectionHeading";
import Gradient from "@/components/ui/Gradient";
import Reveal from "@/components/ui/Reveal";
import RevealImage from "@/components/ui/RevealImage";
import CountUp from "@/components/ui/CountUp";
import ProductCatalogue from "@/components/products/ProductCatalogue";
import CatalogueWithParams from "@/components/products/CatalogueWithParams";
import { productCategories, products, therapeuticAreas } from "@/data/products";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Products & Portfolio",
  description: `Search NovaCure Pharma's fictional B2B portfolio of ${products.length} formulations and intermediates across tablets, capsules, oral liquids, injectables, topicals, nutraceuticals and pharmaceutical intermediates.`,
  path: "/products",
  image: "/images/photos/blister-packs.webp",
});

export default function ProductsPage() {
  const partnerModels = [
    { icon: Handshake, title: "Licensing & co-development", text: "Technology and dossier support for partners entering new markets." },
    { icon: Factory, title: "Contract manufacturing", text: "Manufacture of partner formulations at the Vadodara facility." },
    { icon: Truck, title: "Distribution supply", text: "Finished-pack supply to qualified distribution partners." },
    { icon: FileText, title: "Technical documentation", text: "Datasheets, specimen CoAs and stability summaries on request." },
  ];

  return (
    <>
      <PageHero
        variant="light"
        eyebrow="Products & portfolio"
        title={
          <>
            A pharmaceutical portfolio <Gradient>built for partners</Gradient>.
          </>
        }
        description="Finished formulations and pharmaceutical intermediates, each with a technical datasheet. Search by product name or active ingredient, or filter by category, dosage form and therapeutic area."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Products" }]}
        aside={
          <div className="relative">
            <RevealImage
              src="/images/photos/blister-packs.webp"
              alt="Tablets sealed in aluminium blister packs"
              sizes="(max-width: 1024px) 90vw, 38vw"
              priority
              className="aspect-[5/4] rounded-[32px] shadow-[0_40px_80px_-40px_rgba(7,27,54,0.5)]"
            />
            <div className="absolute -bottom-8 left-6 right-6 sm:left-10 sm:right-10 grid grid-cols-3 rounded-3xl bg-white/95 backdrop-blur border border-slate-200/70 shadow-[0_24px_50px_-24px_rgba(7,27,54,0.35)] divide-x divide-slate-200/80">
              {[
                [products.length, "Products"],
                [productCategories.length, "Categories"],
                [therapeuticAreas.length, "Therapeutic areas"],
              ].map(([value, label]) => (
                <div key={label} className="px-4 py-4 text-center">
                  <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-navy">
                    <CountUp value={value as number} />
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </div>
        }
      />

      <section className="relative py-20 bg-slate-50 border-t border-slate-200/60">
        <Container>
          <DemoNotice className="mb-10">
            All products are fictional demonstration products. Generic ingredient names are used for realism only; no product shown is an approved or marketed medicine, and no indications or efficacy claims are made.
          </DemoNotice>
          <Suspense fallback={<ProductCatalogue />}>
            <CatalogueWithParams />
          </Suspense>
        </Container>
      </section>

      <section className="relative py-28 sm:py-32 bg-navy-glow text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-fine-dark fade-radial opacity-60" aria-hidden="true" />
        <Container className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                tone="dark"
                eyebrow="Partnership models"
                title={
                  <>
                    How partners <Gradient tone="dark">work with us</Gradient>.
                  </>
                }
                description="The portfolio supports several partnership models. Tell us your markets and requirements and our business development team will recommend the right route."
              />
              <ButtonLink href="/contact?topic=partnership#enquiry" variant="light" className="mt-8">
                Discuss a partnership <ArrowRight className="w-4 h-4" />
              </ButtonLink>
              <RevealImage
                src="/images/photos/capsules.webp"
                alt="Two-tone capsules"
                sizes="(max-width: 1024px) 100vw, 36vw"
                parallax
                className="mt-12 aspect-[16/10] rounded-[28px] hidden lg:block"
              />
            </div>
            <ol className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {partnerModels.map(({ icon: Icon, title, text }, i) => (
                <Reveal as="li" key={title} delay={(i % 2) * 0.08} className={i % 2 === 1 ? "sm:mt-12" : ""}>
                  <div className="group h-full rounded-[28px] border border-white/10 bg-white/[0.04] p-7 transition-colors duration-500 hover:bg-white/[0.08]">
                    <div className="flex items-center justify-between">
                      <span className="w-12 h-12 rounded-2xl bg-brand-gradient flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-4xl font-extrabold tracking-[-0.05em] text-white/10 tabular-nums">0{i + 1}</span>
                    </div>
                    <h3 className="mt-8 text-xl font-bold tracking-tight">{title}</h3>
                    <p className="mt-2 text-[15px] text-slate-300 leading-relaxed">{text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </section>
    </>
  );
}
