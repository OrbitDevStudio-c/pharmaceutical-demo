import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Download, FileText, Lock, MessageSquare, Package, Thermometer } from "lucide-react";
import Container from "@/components/ui/Container";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import DemoNotice from "@/components/ui/DemoNotice";
import ProductPack, { productColors } from "@/components/products/ProductPack";
import ProductCard from "@/components/products/ProductCard";
import EnquiryForm from "@/components/forms/EnquiryForm";
import Reveal from "@/components/ui/Reveal";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import Eyebrow from "@/components/ui/Eyebrow";
import Gradient from "@/components/ui/Gradient";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/ButtonLink";
import ArrowLink from "@/components/ui/ArrowLink";
import { buttonClasses } from "@/components/ui/button-styles";
import { DATASHEET_ISSUED, DATASHEET_VERSION, datasheetNumber } from "@/lib/datasheet-pdf";
import {
  datasheetHref,
  getCategory,
  getProduct,
  getProductDocuments,
  getRelatedProducts,
  getTherapeuticArea,
  products,
} from "@/data/products";
import { pageMetadata } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMetadata({
    title: `${product.brand} (${product.generic})`,
    description: `${product.brand}: ${product.generic}, ${product.dosageForm.toLowerCase()} (${product.strengths.join(", ")}). Fictional demonstration product from NovaCure Pharma, with a downloadable sample datasheet.`,
    path: `/products/${product.slug}`,
  });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const area = getTherapeuticArea(product.therapeuticArea);
  const colors = productColors(product);
  const documents = getProductDocuments(product);
  const related = getRelatedProducts(product);
  const isIntermediate = product.category === "intermediates";

  const identification: [string, string][] = [
    ["Product code", product.code],
    ["Brand name", product.brand],
    ["Generic name", product.generic],
    ["Dosage form", product.dosageForm],
    [isIntermediate ? "Specification" : "Strength(s)", product.strengths.join(" · ")],
    ["Therapeutic category", area?.name ?? ""],
    ["Class", product.pharmacologicalClass],
    ["Composition", product.composition],
  ];

  return (
    <>
      {/* Product header */}
      <section
        className="relative pt-32 sm:pt-36 pb-20 overflow-hidden"
        style={{ background: `radial-gradient(60% 80% at 20% 40%, ${colors.soft} 0%, #ffffff 70%)` }}
      >
        <div className="absolute inset-0 bg-grid-fine fade-radial opacity-70" aria-hidden="true" />
        <Container className="relative">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Products", href: "/products" },
              { name: category?.name ?? "", href: `/products?category=${product.category}` },
              { name: product.brand },
            ]}
          />
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal variant="scale" className="lg:col-span-6">
              <div
                className="relative rounded-[36px] overflow-hidden border border-white shadow-[0_40px_90px_-40px_rgba(7,27,54,0.45)]"
                style={{ background: `radial-gradient(70% 70% at 50% 45%, #ffffff 0%, ${colors.soft} 75%)` }}
              >
                <div className="absolute inset-0 bg-grid-fine opacity-70 fade-radial" aria-hidden="true" />
                <div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-2/3 rounded-full blur-3xl opacity-30"
                  style={{ backgroundColor: colors.main }}
                  aria-hidden="true"
                />
                <ProductPack product={product} transparent className="relative w-full h-auto" />
                <span className="absolute top-5 left-5 text-[10px] font-bold uppercase tracking-[0.16em] px-3 py-1.5 rounded-full bg-white/90 backdrop-blur text-navy">
                  {product.code}
                </span>
                <span className="absolute bottom-5 right-5 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white/90 border border-slate-200 text-slate-500">
                  Illustrative pack mockup
                </span>
              </div>
            </Reveal>

            <Stagger onMount className="lg:col-span-6">
              <StaggerItem>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/products?category=${product.category}`}
                    className="text-[11px] font-bold uppercase tracking-[0.14em] px-3 py-1.5 rounded-full bg-navy text-white hover:bg-primary transition-colors"
                  >
                    {category?.name}
                  </Link>
                  <span
                    className="text-[11px] font-bold uppercase tracking-[0.14em] px-3 py-1.5 rounded-full"
                    style={{ backgroundColor: colors.soft, color: colors.deep }}
                  >
                    {area?.name}
                  </span>
                </div>
              </StaggerItem>
              <StaggerItem>
                <h1 className="mt-6 text-5xl sm:text-6xl lg:text-[4.2rem] font-extrabold tracking-[-0.045em] leading-[1] text-navy">{product.brand}</h1>
              </StaggerItem>
              <StaggerItem>
                <p className="mt-4 text-xl text-ink font-medium leading-snug">{product.generic}</p>
                <p className="mt-5 text-[17px] text-slate-600 leading-[1.75] max-w-xl">{product.summary}</p>
              </StaggerItem>
              <StaggerItem>
                <dl className="mt-8 grid grid-cols-2 border-y border-slate-200/80 divide-x divide-slate-200/80">
                  <div className="py-4 pr-4 flex flex-col-reverse">
                    <dt className="mt-1 text-xs text-slate-500">Dosage form</dt>
                    <dd className="font-bold text-navy">{product.dosageForm}</dd>
                  </div>
                  <div className="py-4 pl-5 flex flex-col-reverse">
                    <dt className="mt-1 text-xs text-slate-500">{isIntermediate ? "Specification" : "Strengths"}</dt>
                    <dd className="font-bold text-navy">{product.strengths.join(" · ")}</dd>
                  </div>
                </dl>
              </StaggerItem>
              <StaggerItem>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <ButtonLink href="#enquiry" variant="gradient" size="lg">
                    <MessageSquare className="w-4 h-4" /> Product enquiry
                  </ButtonLink>
                  <a href={datasheetHref(product.slug)} download className={buttonClasses("outline", "lg")}>
                    <Download className="w-4 h-4" /> Datasheet (PDF)
                  </a>
                </div>
              </StaggerItem>
            </Stagger>
          </div>
        </Container>
      </section>

      <section className="py-24 bg-white border-t border-slate-200/60">
        <Container>
          <DemoNotice className="mb-16">
            {product.brand} is a fictional demonstration product. It is not an approved, registered or marketed medicine. Information is illustrative and is not medical advice.
          </DemoNotice>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
            <div className="lg:col-span-8 flex flex-col gap-20">
              <Reveal>
                <Eyebrow index="01" className="mb-5">Product overview</Eyebrow>
                <div className="space-y-5 text-[17px] text-ink leading-[1.8] max-w-3xl">
                  {product.description.map((p, i) => (
                    <p key={p.slice(0, 30)} className={i === 0 ? "text-xl sm:text-[1.4rem] leading-[1.6] font-medium text-navy" : ""}>
                      {p}
                    </p>
                  ))}
                </div>
              </Reveal>

              <Reveal>
                <Eyebrow index="02" className="mb-5">Product identification</Eyebrow>
                <dl className="border-t border-navy/15">
                  {identification.map(([label, value]) => (
                    <div key={label} className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1 sm:gap-8 py-4 border-b border-slate-200/80">
                      <dt className="text-sm font-semibold text-slate-500">{label}</dt>
                      <dd className="text-[15px] text-navy break-words">{value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

              <div>
                <Eyebrow index="03" className="mb-5">Packaging &amp; storage</Eyebrow>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Reveal className="rounded-[28px] bg-slate-50 border border-slate-200/70 p-7">
                    <span className="w-11 h-11 rounded-2xl bg-white text-primary flex items-center justify-center shadow-sm">
                      <Package className="w-5 h-5" />
                    </span>
                    <h2 className="mt-5 text-lg font-bold text-navy">Packaging presentation</h2>
                    <ul className="mt-4 space-y-3">
                      {product.packaging.map((p) => (
                        <li key={p} className="flex gap-2.5 text-sm text-ink leading-relaxed">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" /> {p}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                  <Reveal delay={0.08} className="rounded-[28px] bg-slate-50 border border-slate-200/70 p-7">
                    <span className="w-11 h-11 rounded-2xl bg-white text-teal-accent flex items-center justify-center shadow-sm">
                      <Thermometer className="w-5 h-5" />
                    </span>
                    <h2 className="mt-5 text-lg font-bold text-navy">Storage information</h2>
                    <p className="mt-4 text-sm text-ink leading-relaxed">{product.storage}</p>
                    <p className="mt-4 pt-4 border-t border-slate-200 text-sm text-ink">
                      <span className="font-semibold">{isIntermediate ? "Retest period:" : "Shelf life:"}</span> {product.shelfLife}
                    </p>
                    <p className="mt-3 text-xs text-slate-500">Illustrative storage statement for demonstration purposes.</p>
                  </Reveal>
                </div>
              </div>
            </div>

            {/* Documentation sidebar */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28 space-y-5">
                {/* Datasheet document card */}
                <a
                  href={datasheetHref(product.slug)}
                  download
                  className="group block rounded-[28px] bg-slate-100/80 p-5 transition-colors hover:bg-primary-light/70"
                  aria-label={`Download the ${product.brand} datasheet (PDF)`}
                >
                  <div className="relative mx-auto max-w-[260px] aspect-[1/1.25] rounded-xl bg-white shadow-[0_24px_50px_-24px_rgba(7,27,54,0.45)] overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:-rotate-1">
                    <div className="h-12 bg-primary px-4 flex items-center justify-between">
                      <span className="text-[9px] font-bold text-white">NovaCure Pharma</span>
                      <span className="text-[8px] font-semibold text-white/80">{datasheetNumber(product)}</span>
                    </div>
                    <div className="h-1 bg-teal-accent" />
                    <div className="p-4">
                      <p className="text-[15px] font-extrabold text-navy leading-tight">{product.brand}</p>
                      <p className="mt-0.5 text-[9px] text-slate-500 leading-snug">{product.generic}</p>
                      <div className="mt-3 rounded bg-amber-50 border-l-2 border-amber-400 h-6" />
                      <div className="mt-3 space-y-1.5">
                        {[90, 70, 84, 60, 76, 66, 80].map((w, i) => (
                          <div key={i} className="flex gap-2">
                            <span className="h-1.5 rounded-full bg-slate-200 w-1/3" />
                            <span className="h-1.5 rounded-full bg-slate-100" style={{ width: `${w * 0.55}%` }} />
                          </div>
                        ))}
                      </div>
                    </div>
                    <span className="absolute bottom-3 right-3 text-[9px] font-extrabold text-white bg-rose-500 rounded px-1.5 py-0.5">PDF</span>
                  </div>
                  <div className="mt-5 flex items-center justify-between px-1">
                    <span>
                      <span className="block text-sm font-bold text-navy">Product datasheet</span>
                      <span className="block text-xs text-slate-500">
                        Version {DATASHEET_VERSION} · Issued {DATASHEET_ISSUED}
                      </span>
                    </span>
                    <span className="w-10 h-10 rounded-full bg-navy text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-y-0.5">
                      <Download className="w-4 h-4" />
                    </span>
                  </div>
                </a>

                <div className="rounded-[28px] bg-navy-glow text-white p-7">
                  <h2 className="text-[12px] font-bold uppercase tracking-[0.18em] text-teal-300">Documentation</h2>
                  <ul className="mt-5 flex flex-col divide-y divide-white/10">
                    {documents.map((doc) => (
                      <li key={doc.name} className="flex gap-3 py-4 first:pt-0 last:pb-0">
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            doc.availability === "download" ? "bg-teal-300/15 text-teal-300" : "bg-white/5 text-slate-400"
                          }`}
                        >
                          {doc.availability === "download" ? <FileText className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                        </span>
                        <div className="text-sm">
                          <p className="font-semibold">{doc.name}</p>
                          <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">{doc.description}</p>
                          {doc.availability === "download" ? (
                            <a href={datasheetHref(product.slug)} download className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-teal-300 hover:text-teal-200">
                              Download PDF <Download className="w-3 h-3" />
                            </a>
                          ) : (
                            <a href="#enquiry" className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-slate-300 hover:text-white">
                              Request via enquiry <ArrowRight className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Enquiry */}
      <section id="enquiry" className="relative py-24 sm:py-28 bg-slate-50 overflow-hidden scroll-mt-24">
        <div className="absolute inset-0 bg-grid-fine fade-radial opacity-60" aria-hidden="true" />
        <Container className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Product enquiry"
                title={
                  <>
                    Enquire about <Gradient>{product.brand}</Gradient>.
                  </>
                }
                description="Request commercial terms, technical documentation or samples. The product reference is attached to your enquiry automatically."
              />
            </div>
            <div className="lg:col-span-8 rounded-[32px] bg-white border border-slate-200/70 p-6 sm:p-10 shadow-[0_30px_70px_-40px_rgba(7,27,54,0.35)]">
              <EnquiryForm defaultProduct={product.slug} lockProduct title={`Product enquiry: ${product.brand}`} />
            </div>
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="py-24 sm:py-28 bg-white">
          <Container>
            <div className="flex items-end justify-between gap-6 mb-12">
              <SectionHeading eyebrow="Related" title="Related products" />
              <ArrowLink href="/products" className="hidden sm:inline-flex shrink-0">
                Full catalogue
              </ArrowLink>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
