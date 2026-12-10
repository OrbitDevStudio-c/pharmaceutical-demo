import React from "react";
import Link from "next/link";
import { ArrowRight, FileDown } from "lucide-react";
import ProductPack, { productColors } from "./ProductPack";
import { datasheetHref, getCategory, getTherapeuticArea, type Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.category);
  const area = getTherapeuticArea(product.therapeuticArea);
  const colors = productColors(product);

  return (
    <article className="group relative flex flex-col h-full bg-white rounded-[28px] border border-slate-200/70 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_34px_70px_-34px_rgba(7,27,54,0.4)] hover:border-slate-300/60">
      {/* Pack stage */}
      <div
        className="relative aspect-[4/3] overflow-hidden"
        style={{ background: `radial-gradient(70% 70% at 50% 45%, #ffffff 0%, ${colors.soft} 70%, ${colors.soft} 100%)` }}
      >
        <div className="absolute inset-0 bg-grid-fine opacity-60 fade-radial" aria-hidden="true" />
        <ProductPack
          product={product}
          transparent
          className="relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:scale-[1.04]"
        />
        <span className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-white/90 backdrop-blur border border-slate-200/80 text-navy">
          {category?.name}
        </span>
        <span className="absolute top-4 right-4 text-[10px] font-bold tracking-[0.08em] text-slate-500 tabular-nums">{product.code}</span>
      </div>

      <div className="flex flex-col flex-1 p-6">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: colors.deep }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: colors.main }} />
          {area?.name}
        </p>
        <h3 className="mt-2.5 text-xl font-extrabold tracking-[-0.02em] text-navy">
          <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {product.brand}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-slate-600 leading-snug">{product.generic}</p>

        <dl className="mt-5 grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-slate-50 px-3 py-2.5">
            <dt className="text-slate-400 font-semibold">Dosage form</dt>
            <dd className="mt-0.5 font-bold text-ink leading-snug">{product.dosageForm}</dd>
          </div>
          <div className="rounded-xl bg-slate-50 px-3 py-2.5">
            <dt className="text-slate-400 font-semibold">Strength{product.strengths.length > 1 ? "s" : ""}</dt>
            <dd className="mt-0.5 font-bold text-ink leading-snug">
              {product.strengths.slice(0, 2).join(" · ")}
              {product.strengths.length > 2 && <span className="text-slate-400"> +{product.strengths.length - 2}</span>}
            </dd>
          </div>
        </dl>

        <div className="relative z-10 mt-auto pt-6 flex items-center justify-between gap-3">
          <Link href={`/products/${product.slug}`} className="inline-flex items-center gap-1.5 text-sm font-bold text-primary">
            Product details <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <a
            href={datasheetHref(product.slug)}
            download
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-navy px-3 py-1.5 rounded-full border border-slate-200 hover:border-navy/30 bg-white transition-colors"
            aria-label={`Download ${product.brand} datasheet (PDF)`}
          >
            <FileDown className="w-3.5 h-3.5" /> PDF
          </a>
        </div>
      </div>
    </article>
  );
}
