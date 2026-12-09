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
      <section className="relative pt-32 pb-16 bg-slate-50 overflow-hidden">
        <div className="absolute inset-0 bg-dot-grid opacity-50" />
        <Container className="relative">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Products", href: "/products" },
              { name: category?.name ?? "", href: `/products?category=${product.category}` },
              { name: product.brand },
            ]}
          />
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="relative rounded-[32px] overflow-hidden border border-slate-200/70 bg-white shadow-xl">
              <ProductPack product={product} className="w-full h-auto" />
              <span className="absolute bottom-4 right-4 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white/90 border border-slate-200 text-slate-500">
                Illustrative pack mockup
              </span>
            </div>

            <div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/products?category=${product.category}`}
                  className="text-[11px] font-bold uppercase tracking-[0.12em] px-3 py-1.5 rounded-full bg-primary-light text-primary hover:bg-primary hover:text-white transition-colors"
                >
                  {category?.name}
                </Link>
                <span
                  className="text-[11px] font-bold uppercase tracking-[0.12em] px-3 py-1.5 rounded-full"
                  style={{ backgroundColor: colors.soft, color: colors.deep }}
                >
                  {area?.name}
                </span>
              </div>
              <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950">{product.brand}</h1>
              <p className="mt-3 text-lg text-slate-700 leading-snug">{product.generic}</p>
              <p className="mt-5 text-slate-600 leading-relaxed">{product.summary}</p>

              <dl className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white border border-slate-200/70 p-4">
                  <dt className="text-xs text-slate-500">Dosage form</dt>
                  <dd className="mt-1 font-bold text-slate-900">{product.dosageForm}</dd>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200/70 p-4">
                  <dt className="text-xs text-slate-500">{isIntermediate ? "Specification" : "Strengths"}</dt>
                  <dd className="mt-1 font-bold text-slate-900">{product.strengths.join(" · ")}</dd>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200/70 p-4">
                  <dt className="text-xs text-slate-500">Product code</dt>
                  <dd className="mt-1 font-bold text-slate-900">{product.code}</dd>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200/70 p-4">
                  <dt className="text-xs text-slate-500">Class</dt>
                  <dd className="mt-1 font-bold text-slate-900 text-sm leading-snug">{product.pharmacologicalClass}</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-primary-dark transition-colors"
                >
                  <MessageSquare className="w-4 h-4" /> Product enquiry
                </a>
                <a
                  href={datasheetHref(product.slug)}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 hover:border-slate-400 transition-colors"
                >
                  <Download className="w-4 h-4" /> Download datasheet (PDF)
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 bg-white">
        <Container>
          <DemoNotice className="mb-12">
            {product.brand} is a fictional demonstration product. It is not an approved, registered or marketed medicine. Information is illustrative and is not medical advice.
          </DemoNotice>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 flex flex-col gap-14">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-950 tracking-tight">Product overview</h2>
                <div className="mt-4 space-y-4 text-slate-700 leading-relaxed">
                  {product.description.map((p) => (
                    <p key={p.slice(0, 30)}>{p}</p>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-slate-950 tracking-tight">Product identification</h2>
                <dl className="mt-5 rounded-2xl border border-slate-200/80 overflow-hidden">
                  {identification.map(([label, value], i) => (
                    <div key={label} className={`grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-6 px-5 py-3.5 ${i % 2 === 0 ? "bg-slate-50/80" : "bg-white"}`}>
                      <dt className="text-sm font-semibold text-slate-500">{label}</dt>
                      <dd className="text-sm text-slate-900 break-words">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-3xl border border-slate-200/80 p-6">
                  <h2 className="flex items-center gap-2.5 text-lg font-extrabold text-slate-950">
                    <Package className="w-5 h-5 text-primary" /> Packaging presentation
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {product.packaging.map((p) => (
                      <li key={p} className="flex gap-2.5 text-sm text-slate-700 leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-3xl border border-slate-200/80 p-6">
                  <h2 className="flex items-center gap-2.5 text-lg font-extrabold text-slate-950">
                    <Thermometer className="w-5 h-5 text-teal-accent" /> Storage information
                  </h2>
                  <p className="mt-4 text-sm text-slate-700 leading-relaxed">{product.storage}</p>
                  <p className="mt-3 text-sm text-slate-700">
                    <span className="font-semibold">{isIntermediate ? "Retest period:" : "Shelf life:"}</span> {product.shelfLife}
                  </p>
                  <p className="mt-4 text-xs text-slate-500">Illustrative storage statement for demonstration purposes.</p>
                </div>
              </div>
            </div>

            {/* Documentation sidebar */}
            <aside className="lg:col-span-4">
              <div className="rounded-3xl bg-slate-950 text-white p-7 lg:sticky lg:top-28">
                <h2 className="text-lg font-extrabold">Product documentation</h2>
                <ul className="mt-5 flex flex-col gap-4">
                  {documents.map((doc) => (
                    <li key={doc.name} className="flex gap-3">
                      <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${doc.availability === "download" ? "bg-teal-accent/20 text-teal-300" : "bg-white/5 text-slate-400"}`}>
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
            </aside>
          </div>
        </Container>
      </section>

      {/* Enquiry */}
      <section id="enquiry" className="py-20 bg-slate-50 border-y border-slate-100 scroll-mt-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">Enquire about {product.brand}</h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Request commercial terms, technical documentation or samples. The product reference is attached to
                your enquiry automatically.
              </p>
            </div>
            <div className="lg:col-span-8 rounded-3xl bg-white border border-slate-200/70 p-6 sm:p-8 shadow-sm">
              <EnquiryForm defaultProduct={product.slug} lockProduct title={`Product enquiry: ${product.brand}`} />
            </div>
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="py-20 bg-white">
          <Container>
            <div className="flex items-end justify-between gap-6 mb-10">
              <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">Related products</h2>
              <Link href="/products" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark">
                Full catalogue <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
