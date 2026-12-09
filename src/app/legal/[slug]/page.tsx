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
      <section className="py-16 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <nav aria-label="Legal documents" className="lg:col-span-3">
              <ul className="lg:sticky lg:top-32 space-y-1">
                {legalDocuments.map((d) => {
                  const active = d.slug === doc.slug;
                  return (
                    <li key={d.slug}>
                      <Link
                        href={`/legal/${d.slug}`}
                        aria-current={active ? "page" : undefined}
                        className={`block rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                          active ? "bg-primary-light text-primary" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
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
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Last updated {doc.updated}</p>
              {doc.sections.map((s) => (
                <section key={s.heading} className="mt-10">
                  <h2 className="text-xl font-extrabold text-slate-950">{s.heading}</h2>
                  {s.paragraphs.map((p, i) => (
                    <p key={i} className="mt-4 text-slate-700 leading-[1.8]">{p}</p>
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
