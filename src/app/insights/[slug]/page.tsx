import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import DemoNotice from "@/components/ui/DemoNotice";
import Portrait from "@/components/ui/Portrait";
import RevealImage from "@/components/ui/RevealImage";
import Reveal from "@/components/ui/Reveal";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import Eyebrow from "@/components/ui/Eyebrow";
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

const sectionId = (i: number) => `section-${i + 1}`;

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) notFound();

  const author = getPerson(post.author);
  const more = insights.filter((i) => i.slug !== post.slug).slice(0, 3);
  const toc = post.sections.map((s, i) => ({ heading: s.heading, id: sectionId(i) })).filter((s) => s.heading);

  return (
    <>
      <article>
        <header className="relative pt-36 pb-40 sm:pb-48 bg-sky-wash overflow-hidden">
          <div className="absolute inset-0 bg-grid-fine fade-radial opacity-70" aria-hidden="true" />
          <Container className="relative max-w-5xl">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Insights", href: "/insights" }, { name: post.category }]} />
            <Stagger onMount className="mt-10">
              <StaggerItem>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-[0.16em]">
                  <span className="px-3 py-1.5 rounded-full bg-teal-light text-teal-dark">{post.category}</span>
                  <span className="inline-flex items-center gap-1.5 text-slate-500 normal-case tracking-normal font-medium">
                    <Calendar className="w-3.5 h-3.5" /> <time dateTime={post.date}>{formatInsightDate(post.date)}</time>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-slate-500 normal-case tracking-normal font-medium">
                    <Clock className="w-3.5 h-3.5" /> {post.readTime}
                  </span>
                </p>
              </StaggerItem>
              <StaggerItem>
                <h1 className="mt-6 text-[2.2rem] sm:text-5xl lg:text-[3.6rem] font-extrabold text-navy tracking-[-0.035em] leading-[1.05]">{post.title}</h1>
              </StaggerItem>
              <StaggerItem>
                <p className="mt-6 max-w-3xl text-lg sm:text-xl text-slate-600 leading-relaxed">{post.excerpt}</p>
              </StaggerItem>
            </Stagger>
          </Container>
        </header>

        <Container className="relative max-w-6xl -mt-28 sm:-mt-36">
          <RevealImage
            src={post.image}
            alt={post.imageAlt}
            priority
            sizes="(max-width: 1280px) 100vw, 1152px"
            className="aspect-[16/10] sm:aspect-[16/8] rounded-[32px] shadow-[0_40px_90px_-50px_rgba(7,27,54,0.6)]"
          />

          <div className="py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <aside className="lg:col-span-3 order-2 lg:order-1">
              <div className="lg:sticky lg:top-28 space-y-8">
                {author && (
                  <div className="rounded-[24px] border border-slate-200/70 p-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Written by</p>
                    <div className="mt-4 flex items-center gap-3">
                      <Portrait name={author.name} className="w-11 h-11 rounded-full shrink-0" sizes="44px" tone="teal" />
                      <span>
                        <span className="block text-sm font-bold text-navy">{author.name}</span>
                        <span className="block text-xs text-slate-500">{author.role}</span>
                      </span>
                    </div>
                  </div>
                )}
                {toc.length > 1 && (
                  <nav aria-label="In this article" className="hidden lg:block">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">In this article</p>
                    <ol className="mt-4 space-y-1 border-l border-slate-200">
                      {toc.map((s, i) => (
                        <li key={s.id}>
                          <a
                            href={`#${s.id}`}
                            className="block -ml-px pl-4 py-1.5 border-l-2 border-transparent text-sm text-slate-600 hover:text-primary hover:border-primary transition-colors"
                          >
                            <span className="mr-2 text-[11px] font-bold text-slate-300 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                            {s.heading}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}
                <Link href="/insights" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all">
                  <ArrowLeft className="w-4 h-4" /> All insights
                </Link>
              </div>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5 order-1 lg:order-2 max-w-[68ch]">
              {post.sections.map((section, si) => (
                <section key={si} id={sectionId(si)} className={`scroll-mt-28 ${si > 0 ? "mt-12" : ""}`}>
                  {section.heading && (
                    <h2 className="mb-5 text-2xl sm:text-[1.75rem] font-extrabold text-navy tracking-[-0.02em]">{section.heading}</h2>
                  )}
                  {section.paragraphs.map((p, pi) => (
                    <p
                      key={pi}
                      className={`mt-5 first:mt-0 text-[17px] sm:text-[18px] text-ink/85 leading-[1.85] ${
                        si === 0 && pi === 0
                          ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[4.2rem] first-letter:leading-[0.8] first-letter:font-extrabold first-letter:text-primary"
                          : ""
                      }`}
                    >
                      {p}
                    </p>
                  ))}
                </section>
              ))}

              <DemoNotice className="mt-14">
                This article is demonstration content for a fictional company. It summarises general industry practice and is not technical, medical or regulatory advice.
              </DemoNotice>
            </div>
          </div>
        </Container>
      </article>

      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <Container>
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <Eyebrow>Keep reading</Eyebrow>
              <h2 className="mt-4 text-3xl sm:text-[2.4rem] font-extrabold text-navy tracking-[-0.03em]">More insights</h2>
            </div>
            <Link href="/insights" className="hidden sm:inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all">
              All insights <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {more.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <Link
                  href={`/insights/${p.slug}`}
                  className="group flex flex-col h-full rounded-[28px] bg-white border border-slate-200/70 overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-36px_rgba(7,27,54,0.45)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="flex flex-col flex-1 p-6">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-dark">{p.category}</span>
                    <h3 className="mt-2 text-lg font-extrabold text-navy leading-snug group-hover:text-primary transition-colors">{p.title}</h3>
                    <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                      Read article <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
