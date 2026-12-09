import type { Metadata } from "next";
import { Suspense } from "react";
import { FileText, Handshake, Factory, Truck } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import DemoNotice from "@/components/ui/DemoNotice";
import ButtonLink from "@/components/ui/ButtonLink";
import ProductCatalogue from "@/components/products/ProductCatalogue";
import CatalogueWithParams from "@/components/products/CatalogueWithParams";
import { productCategories, products, therapeuticAreas } from "@/data/products";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Products & Portfolio",
  description: `Search NovaCure Pharma's fictional B2B portfolio of ${products.length} formulations and intermediates across tablets, capsules, oral liquids, injectables, topicals, nutraceuticals and pharmaceutical intermediates.`,
  path: "/products",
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
        eyebrow="Products & Portfolio"
        title="A Pharmaceutical Portfolio Built for Partners"
        description="Finished formulations and pharmaceutical intermediates, each with a technical datasheet. Search by product name or active ingredient, or filter by category, dosage form and therapeutic area."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Products" }]}
      >
        <dl className="grid grid-cols-3 max-w-xl gap-6 border-t border-slate-200 pt-8">
          <div>
            <dt className="text-xs text-slate-500">Products</dt>
            <dd className="text-3xl font-extrabold text-slate-950">{products.length}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Categories</dt>
            <dd className="text-3xl font-extrabold text-slate-950">{productCategories.length}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Therapeutic areas</dt>
            <dd className="text-3xl font-extrabold text-slate-950">{therapeuticAreas.length}</dd>
          </div>
        </dl>
      </PageHero>

      <section className="py-16 bg-slate-50/60 border-t border-slate-100">
        <Container>
          <DemoNotice className="mb-10">
            All products are fictional demonstration products. Generic ingredient names are used for realism only; no product shown is an approved or marketed medicine, and no indications or efficacy claims are made.
          </DemoNotice>
          <Suspense fallback={<ProductCatalogue />}>
            <CatalogueWithParams />
          </Suspense>
        </Container>
      </section>

      <section className="py-20 bg-white border-t border-slate-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">How partners work with us</h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                The portfolio supports several partnership models. Tell us your markets and requirements and our
                business development team will recommend the right route.
              </p>
              <ButtonLink href="/contact?topic=partnership#enquiry" className="mt-6">
                Discuss a partnership
              </ButtonLink>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {partnerModels.map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-3xl border border-slate-200/70 p-6">
                  <span className="w-11 h-11 rounded-2xl bg-primary-light text-primary flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="mt-4 font-extrabold text-slate-950">{title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
