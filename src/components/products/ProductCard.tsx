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
    <article className="group relative flex flex-col bg-white rounded-3xl border border-slate-200/70 shadow-[0_4px_30px_rgba(15,23,42,0.03)] overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-slate-300/70">
      <div className="relative aspect-[4/3] border-b border-slate-100">
        <ProductPack product={product} className="w-full h-full" />
        <span className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-white/90 border border-slate-200 text-slate-700">
          {category?.name}
        </span>
      </div>

      <div className="flex flex-col flex-1 p-6">
        <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
          {product.code} · {product.dosageForm}
        </p>
        <h3 className="mt-2 text-lg font-extrabold text-slate-950 tracking-tight">
          <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {product.brand}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-slate-600 leading-snug">{product.generic}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.strengths.slice(0, 3).map((s) => (
            <span key={s} className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
              {s}
            </span>
          ))}
          {product.strengths.length > 3 && (
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-500">
              +{product.strengths.length - 3}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs font-semibold" style={{ color: colors.deep }}>
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.main }} />
          {area?.name}
        </div>

        <div className="relative z-10 mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-primary-dark"
          >
            View details <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href={datasheetHref(product.slug)}
            download
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-950 px-3 py-1.5 rounded-full border border-slate-200 hover:border-slate-300 bg-white"
            aria-label={`Download ${product.brand} datasheet (PDF)`}
          >
            <FileDown className="w-3.5 h-3.5" /> Datasheet
          </a>
        </div>
      </div>
    </article>
  );
}
