import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import Container from "../ui/Container";
import ButtonLink from "../ui/ButtonLink";
import Reveal from "../ui/Reveal";
import { formatInsightDate, insights } from "@/data/insights";

const categoryColor: Record<string, string> = {
  Research: "text-blue-700 border-blue-200/70",
  Quality: "text-teal-700 border-teal-200/70",
  Manufacturing: "text-indigo-700 border-indigo-200/70",
  "Supply Chain": "text-amber-700 border-amber-200/70",
};

export default function News() {
  const posts = insights.slice(0, 3);

  return (
    <section id="news" className="py-28 bg-slate-50 relative overflow-hidden border-b border-slate-100">
      <div className="absolute inset-0 bg-dot-grid opacity-30 select-none pointer-events-none" />

      <Container className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-teal-dark mb-4 bg-teal-light px-3.5 py-1.5 rounded-full">
              Insights
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
              Perspectives from Our Scientists
            </h2>
            <p className="text-slate-600 mt-4 leading-relaxed">
              Articles on formulation science, stability, manufacturing and quality from NovaCure&apos;s teams.
            </p>
          </div>
          <ButtonLink href="/insights" variant="outline" className="shrink-0">
            All insights <ArrowRight className="w-4 h-4" />
          </ButtonLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.1} className="h-full">
              <article className="relative h-full bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <div className="relative w-full aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className={`absolute top-4 left-4 text-[10px] font-bold uppercase tracking-[0.12em] px-3 py-1 rounded-full border bg-white/95 ${categoryColor[post.category]}`}>
                    {post.category}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex gap-4 items-center text-xs font-medium text-slate-500 mb-3">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" /> {formatInsightDate(post.date)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" /> {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-primary transition-colors leading-snug mb-3">
                    <Link href={`/insights/${post.slug}`} className="after:absolute after:inset-0">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{post.excerpt}</p>
                  <span className="mt-auto pt-6 flex items-center gap-2 text-sm font-bold text-primary">
                    Read article <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
