import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import { getLegalDocument, legalDocuments } from "@/data/legal";
import { pageMetadata } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return legalDocuments.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = getLegalDocument(slug);
  if (!doc) return {};
  return pageMetadata({ title: doc.title, description: doc.description, path: `/legal/${doc.slug}` });
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getLegalDocument(slug);
  if (!doc) notFound();

  return (
    <>
      <PageHero
        variant="light"
        eyebrow="Legal"
        title={doc.title}
        description={doc.description}
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Legal" }, { name: doc.title }]}
      />
      <section className="py-20 sm:py-24 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <nav aria-label="Legal documents" className="lg:col-span-3">
              <p className="mb-4 px-4 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Legal documents</p>
              <ul className="lg:sticky lg:top-32 space-y-1 border-l border-slate-200">
                {legalDocuments.map((d) => {
                  const active = d.slug === doc.slug;
                  return (
                    <li key={d.slug}>
                      <Link
                        href={`/legal/${d.slug}`}
                        aria-current={active ? "page" : undefined}
                        className={`block -ml-px border-l-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
                          active ? "border-primary text-primary bg-primary-light/50" : "border-transparent text-slate-600 hover:border-slate-300 hover:text-navy"
                        }`}
                      >
                        {d.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="lg:col-span-9 max-w-[70ch]">
              <p className="inline-flex px-3 py-1.5 rounded-full bg-slate-100 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Last updated {doc.updated}</p>
              {doc.sections.map((s, si) => (
                <section key={s.heading} className="mt-12">
                  <h2 className="flex items-baseline gap-3 text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-navy">
                    <span className="text-sm font-bold text-gradient tabular-nums">{String(si + 1).padStart(2, "0")}</span>
                    {s.heading}
                  </h2>
                  {s.paragraphs.map((p, i) => (
                    <p key={i} className="mt-4 text-[16px] text-ink/85 leading-[1.85]">{p}</p>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
