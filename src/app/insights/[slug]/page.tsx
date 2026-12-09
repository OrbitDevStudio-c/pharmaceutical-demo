import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import DemoNotice from "@/components/ui/DemoNotice";
import Portrait from "@/components/ui/Portrait";
import { formatInsightDate, getInsight, insights } from "@/data/insights";
import { getPerson } from "@/data/people";
import { pageMetadata } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) return {};
  const meta = pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/insights/${post.slug}`,
    image: post.image,
  });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article", publishedTime: post.date },
  };
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) notFound();

  const author = getPerson(post.author);
  const more = insights.filter((i) => i.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article>
        <header className="pt-36 pb-12 bg-slate-50 border-b border-slate-100">
          <Container className="max-w-4xl">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Insights", href: "/insights" }, { name: post.category }]} />
            <span className="mt-8 inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-teal-dark">{post.category}</span>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-[1.1]">
              {post.title}
            </h1>
            <p className="mt-5 text-lg text-slate-600 leading-relaxed">{post.excerpt}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
              {author && (
                <span className="flex items-center gap-3">
                  <Portrait name={author.name} image={author.image} className="w-10 h-10 rounded-full" sizes="40px" tone="teal" />
                  <span>
                    <span className="block font-bold text-slate-900">{author.name}</span>
                    <span className="block text-xs">{author.role}</span>
                  </span>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4" /> <time dateTime={post.date}>{formatInsightDate(post.date)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5"><Clock className="w-4 h-4" /> {post.readTime}</span>
            </div>
          </Container>
        </header>

        <Container className="max-w-4xl">
          <div className="relative mt-10 aspect-[16/8] rounded-3xl overflow-hidden">
            <Image src={post.image} alt={post.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 896px" className="object-cover" />
          </div>

          <div className="py-12 max-w-[68ch] mx-auto">
            {post.sections.map((section, si) => (
              <section key={si} className={si > 0 ? "mt-10" : ""}>
                {section.heading && <h2 className="text-2xl font-extrabold text-slate-950 tracking-tight mb-4">{section.heading}</h2>}
                {section.paragraphs.map((p, pi) => (
                  <p key={pi} className="mt-4 first:mt-0 text-[17px] text-slate-700 leading-[1.8]">
                    {p}
                  </p>
                ))}
              </section>
            ))}

            <DemoNotice className="mt-12">
              This article is demonstration content for a fictional company. It summarises general industry practice and is not technical, medical or regulatory advice.
            </DemoNotice>

            <Link href="/insights" className="mt-10 inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all">
              <ArrowLeft className="w-4 h-4" /> All insights
            </Link>
          </div>
        </Container>
      </article>

      <section className="py-20 bg-slate-50 border-t border-slate-100">
        <Container>
          <h2 className="text-2xl font-extrabold text-slate-950 tracking-tight mb-8">More insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {more.map((p) => (
              <Link
                key={p.slug}
                href={`/insights/${p.slug}`}
                className="group rounded-3xl bg-white border border-slate-200/80 p-6 hover:border-primary/30 hover:shadow-lg transition-all"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-dark">{p.category}</span>
                <h3 className="mt-2 font-extrabold text-slate-950 leading-snug group-hover:text-primary transition-colors">{p.title}</h3>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                  Read <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
