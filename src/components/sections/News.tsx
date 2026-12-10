import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Container from "../ui/Container";
import ButtonLink from "../ui/ButtonLink";
import SectionHeading from "../ui/SectionHeading";
import Gradient from "../ui/Gradient";
import Reveal from "../ui/Reveal";
import { formatInsightDate, insights } from "@/data/insights";
import { getPerson } from "@/data/people";

export default function News() {
  const [lead, ...rest] = [...insights].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const leadAuthor = getPerson(lead.author);

  return (
    <section id="news" className="relative py-28 sm:py-36 bg-slate-50 overflow-hidden">
      <Container className="relative">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <SectionHeading
            eyebrow="Insights"
            index="06"
            title={
              <>
                Perspectives from <Gradient>our scientists</Gradient>.
              </>
            }
            description="Articles on formulation science, stability, manufacturing and quality from NovaCure's teams."
          />
          <ButtonLink href="/insights" variant="outline" className="shrink-0">
            All insights <ArrowRight className="w-4 h-4" />
          </ButtonLink>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Reveal className="lg:col-span-7">
            <article className="group relative h-full min-h-[520px] rounded-[32px] overflow-hidden bg-navy flex">
              <Image
                src={lead.image}
                alt={lead.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-transparent" />
              <div className="relative mt-auto p-8 sm:p-10">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-200">
                  Featured · {lead.category}
                </p>
                <h3 className="mt-3 text-2xl sm:text-[2rem] font-extrabold tracking-[-0.025em] leading-[1.15] text-white max-w-xl">
                  <Link href={`/insights/${lead.slug}`} className="after:absolute after:inset-0">
                    {lead.title}
                  </Link>
                </h3>
                <p className="mt-4 text-sm text-slate-200/90 leading-relaxed max-w-lg">{lead.excerpt}</p>
                <p className="mt-6 text-xs text-slate-300">
                  {leadAuthor && <span className="font-semibold text-white">{leadAuthor.name} · </span>}
                  {formatInsightDate(lead.date)} · {lead.readTime}
                </p>
              </div>
            </article>
          </Reveal>

          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={0.1 + i * 0.1}>
                <article className="group relative h-full grid grid-cols-[130px_1fr] sm:grid-cols-[170px_1fr] gap-5 rounded-[28px] bg-white border border-slate-200/70 p-3 pr-6 transition-all duration-500 hover:shadow-[0_30px_60px_-30px_rgba(7,27,54,0.35)] hover:-translate-y-1">
                  <div className="relative rounded-[20px] overflow-hidden min-h-[150px]">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="170px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="flex flex-col py-3">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-dark">{post.category}</p>
                    <h3 className="mt-2 text-[17px] font-bold leading-snug text-navy group-hover:text-primary transition-colors">
                      <Link href={`/insights/${post.slug}`} className="after:absolute after:inset-0">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-auto pt-4 flex items-center justify-between text-xs text-slate-500">
                      <span>
                        {formatInsightDate(post.date)} · {post.readTime}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
