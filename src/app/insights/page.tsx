import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import DemoNotice from "@/components/ui/DemoNotice";
import Reveal from "@/components/ui/Reveal";
import Gradient from "@/components/ui/Gradient";
import Eyebrow from "@/components/ui/Eyebrow";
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
  const categories = Array.from(new Set(insights.map((i) => i.category)));

  return (
    <>
      <PageHero
        variant="light"
        eyebrow="Insights"
        title={
          <>
            Notes from the laboratory and <Gradient>the plant floor</Gradient>
          </>
        }
        description="Practical perspectives on formulation science, quality and supply, written by our research, manufacturing and quality teams."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Insights" }]}
      >
        <ul className="flex flex-wrap gap-2" aria-label="Topics covered">
          {categories.map((c) => (
            <li key={c} className="px-4 py-2 rounded-full bg-white/80 border border-slate-200 text-xs font-semibold text-ink">
              {c}
              <span className="ml-2 text-slate-400 tabular-nums">{insights.filter((i) => i.category === c).length}</span>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="py-20 sm:py-28 bg-white">
        <Container>
          {/* Featured article, cover style */}
          <Reveal variant="scale">
            <Link
              href={`/insights/${featured.slug}`}
              className="group relative block min-h-[520px] sm:min-h-[600px] rounded-[36px] overflow-hidden text-white"
            >
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1216px"
                className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/5" />
              <div className="absolute inset-0 bg-gradient-to-r from-navy/70 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-8">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur text-[11px] font-bold uppercase tracking-[0.16em]">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-300" /> Featured · {featured.category}
                  </span>
                  <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold tracking-[-0.03em] leading-[1.08]">{featured.title}</h2>
                  <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">{featured.excerpt}</p>
                </div>
                <div className="lg:col-span-4 lg:justify-self-end flex flex-col gap-5 lg:items-end">
                  <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300 lg:justify-end">
                    {featuredAuthor && <span className="font-semibold text-white">{featuredAuthor.name}</span>}
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" /> {formatInsightDate(featured.date)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" /> {featured.readTime}
                    </span>
                  </p>
                  <span className="inline-flex items-center gap-2 w-fit px-6 py-3 rounded-full bg-white text-navy text-sm font-bold transition-transform duration-500 group-hover:-translate-y-0.5">
                    Read article <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>

          {/* Editorial index */}
          <div className="mt-24 flex items-end justify-between gap-6 border-b border-slate-200 pb-6">
            <div>
              <Eyebrow>Latest articles</Eyebrow>
              <h2 className="mt-4 text-3xl sm:text-[2.4rem] font-extrabold tracking-[-0.03em] text-navy">More from the team</h2>
            </div>
            <p className="hidden sm:block text-sm text-slate-500 tabular-nums">{rest.length} articles</p>
          </div>

          <ol>
            {rest.map((post, i) => {
              const author = getPerson(post.author);
              return (
                <Reveal as="li" key={post.slug} delay={i * 0.06} className="border-b border-slate-200">
                  <Link href={`/insights/${post.slug}`} className="group grid grid-cols-12 gap-x-5 gap-y-5 py-10 items-center">
                    <span className="col-span-2 sm:col-span-1 self-start pt-1 text-sm font-bold text-slate-300 tabular-nums transition-colors group-hover:text-primary">
                      {String(i + 2).padStart(2, "0")}
                    </span>
                    <div className="col-span-10 sm:col-span-7 lg:col-span-7">
                      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-[0.14em]">
                        <span className="text-teal-dark">{post.category}</span>
                        <span className="text-slate-300" aria-hidden="true">
                          /
                        </span>
                        <span className="text-slate-500 normal-case tracking-normal font-medium">{formatInsightDate(post.date)}</span>
                      </p>
                      <h3 className="mt-3 text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold tracking-[-0.02em] leading-snug text-navy transition-colors group-hover:text-primary">
                        {post.title}
                      </h3>
                      <p className="mt-3 text-[15px] text-slate-600 leading-relaxed line-clamp-2">{post.excerpt}</p>
                      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                        {author && <span className="font-semibold text-ink">{author.name}</span>}
                        <span>{post.readTime}</span>
                      </p>
                    </div>
                    <div className="col-span-12 sm:col-span-4 relative aspect-[16/10] sm:aspect-[4/3] rounded-[22px] overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                      />
                      <span className="absolute right-4 top-4 w-10 h-10 rounded-full bg-white/90 text-navy flex items-center justify-center opacity-0 scale-75 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </ol>

          <DemoNotice className="mt-14">
            Articles are demonstration content written for a fictional company. They describe general industry practice and are not technical or regulatory guidance.
          </DemoNotice>
        </Container>
      </section>
    </>
  );
}
