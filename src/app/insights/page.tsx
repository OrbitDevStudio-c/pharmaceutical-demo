import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import DemoNotice from "@/components/ui/DemoNotice";
import Reveal from "@/components/ui/Reveal";
import { formatInsightDate, insights } from "@/data/insights";
import { getPerson } from "@/data/people";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Insights",
  description:
    "Articles from the fictional NovaCure Pharma team on stability programmes, preformulation, oral solid dose manufacturing and temperature-controlled distribution.",
  path: "/insights",
});

export default function InsightsPage() {
  const sorted = [...insights].sort((a, b) => b.date.localeCompare(a.date));
  const [featured, ...rest] = sorted;
  const featuredAuthor = getPerson(featured.author);

  return (
    <>
      <PageHero
        variant="light"
        eyebrow="Insights"
        title="Notes from the laboratory and the plant floor"
        description="Practical perspectives on formulation science, quality and supply, written by our research, manufacturing and quality teams."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Insights" }]}
      />

      <section className="py-20 bg-white">
        <Container>
          <Link
            href={`/insights/${featured.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center rounded-3xl border border-slate-200/80 p-4 sm:p-6 hover:border-primary/30 hover:shadow-xl hover:shadow-slate-200/60 transition-all"
          >
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden">
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
            <div className="lg:pr-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-dark">Featured · {featured.category}</span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight group-hover:text-primary transition-colors">
                {featured.title}
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">{featured.excerpt}</p>
              <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
                {featuredAuthor && <span className="font-semibold text-slate-800">{featuredAuthor.name}</span>}
                <span className="inline-flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {formatInsightDate(featured.date)}</span>
                <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {featured.readTime}</span>
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">
                Read article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </Link>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {rest.map((post, i) => {
              const author = getPerson(post.author);
              return (
                <Reveal key={post.slug} delay={i * 0.06}>
                  <Link
                    href={`/insights/${post.slug}`}
                    className="group flex flex-col h-full rounded-3xl border border-slate-200/80 overflow-hidden hover:border-primary/30 hover:shadow-xl hover:shadow-slate-200/60 transition-all"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-[1.04] transition-transform duration-700"
                      />
                    </div>
                    <div className="flex flex-col flex-1 p-6">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-dark">{post.category}</span>
                      <h3 className="mt-2 text-lg font-extrabold text-slate-950 leading-snug group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">{post.excerpt}</p>
                      <p className="mt-auto pt-5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                        {author && <span className="font-semibold text-slate-700">{author.name}</span>}
                        <span>{formatInsightDate(post.date)}</span>
                        <span>{post.readTime}</span>
                      </p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <DemoNotice className="mt-12">
            Articles are demonstration content written for a fictional company. They describe general industry practice and are not technical or regulatory guidance.
          </DemoNotice>
        </Container>
      </section>
    </>
  );
}
