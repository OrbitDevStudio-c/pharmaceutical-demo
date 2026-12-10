"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "./ProductCard";
import {
  dosageForms,
  productCategories,
  products,
  therapeuticAreas,
  type CategorySlug,
  type TherapeuticAreaSlug,
} from "@/data/products";

type SortKey = "name-asc" | "name-desc" | "category" | "code";

const sortLabels: Record<SortKey, string> = {
  "name-asc": "Brand name (A–Z)",
  "name-desc": "Brand name (Z–A)",
  category: "Category",
  code: "Product code",
};

function toggle<T>(set: Set<T>, value: T) {
  const next = new Set(set);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}

interface FilterGroupProps<T extends string> {
  legend: string;
  options: { value: T; label: string; count: number }[];
  selected: Set<T>;
  onToggle: (value: T) => void;
}

function FilterGroup<T extends string>({ legend, options, selected, onToggle }: FilterGroupProps<T>) {
  return (
    <fieldset className="py-5 border-b border-slate-200/70 last:border-b-0">
      <legend className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400 mb-3">{legend}</legend>
      <div className="flex flex-col gap-1.5">
        {options.map((o) => (
          <label
            key={o.value}
            className={`flex items-center justify-between gap-3 text-sm rounded-lg px-2 py-1.5 cursor-pointer transition-colors ${
              selected.has(o.value) ? "bg-primary-light text-primary font-semibold" : "text-ink hover:bg-slate-50"
            } ${o.count === 0 && !selected.has(o.value) ? "opacity-50" : ""}`}
          >
            <span className="flex items-center gap-2.5">
              <input
                type="checkbox"
                checked={selected.has(o.value)}
                onChange={() => onToggle(o.value)}
                className="w-4 h-4 rounded border-slate-300 accent-[#0A66C2]"
              />
              {o.label}
            </span>
            <span className="text-xs text-slate-400 tabular-nums">{o.count}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function ProductCatalogue({ initialCategory }: { initialCategory?: string | null }) {
  const validInitial = productCategories.some((c) => c.slug === initialCategory)
    ? (initialCategory as CategorySlug)
    : null;

  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState<Set<CategorySlug>>(new Set(validInitial ? [validInitial] : []));
  const [forms, setForms] = useState<Set<string>>(new Set());
  const [areas, setAreas] = useState<Set<TherapeuticAreaSlug>>(new Set());
  const [sort, setSort] = useState<SortKey>("category");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const normalisedQuery = query.trim().toLowerCase();

  const matchesQuery = (p: (typeof products)[number]) =>
    !normalisedQuery ||
    [p.brand, p.generic, p.code, p.pharmacologicalClass, p.dosageForm].some((field) =>
      field.toLowerCase().includes(normalisedQuery),
    );

  const results = (() => {
    const filtered = products.filter(
      (p) =>
        matchesQuery(p) &&
        (categories.size === 0 || categories.has(p.category)) &&
        (forms.size === 0 || forms.has(p.dosageForm)) &&
        (areas.size === 0 || areas.has(p.therapeuticArea)),
    );
    const catOrder = productCategories.map((c) => c.slug);
    return [...filtered].sort((a, b) => {
      switch (sort) {
        case "name-asc":
          return a.brand.localeCompare(b.brand);
        case "name-desc":
          return b.brand.localeCompare(a.brand);
        case "code":
          return a.code.localeCompare(b.code);
        default:
          return catOrder.indexOf(a.category) - catOrder.indexOf(b.category) || a.brand.localeCompare(b.brand);
      }
    });
  })();

  // Facet counts reflect the search query and the *other* active filters.
  const countFor = (predicate: (p: (typeof products)[number]) => boolean, ignore: "category" | "form" | "area") =>
    products.filter(
      (p) =>
        matchesQuery(p) &&
        (ignore === "category" || categories.size === 0 || categories.has(p.category)) &&
        (ignore === "form" || forms.size === 0 || forms.has(p.dosageForm)) &&
        (ignore === "area" || areas.size === 0 || areas.has(p.therapeuticArea)) &&
        predicate(p),
    ).length;

  const activeCount = categories.size + forms.size + areas.size;
  const clearAll = () => {
    setCategories(new Set());
    setForms(new Set());
    setAreas(new Set());
    setQuery("");
  };

  const activeChips = [
    ...[...categories].map((v) => ({ key: `c-${v}`, label: productCategories.find((c) => c.slug === v)?.name ?? v, remove: () => setCategories((s) => toggle(s, v)) })),
    ...[...forms].map((v) => ({ key: `f-${v}`, label: v, remove: () => setForms((s) => toggle(s, v)) })),
    ...[...areas].map((v) => ({ key: `a-${v}`, label: therapeuticAreas.find((t) => t.slug === v)?.name ?? v, remove: () => setAreas((s) => toggle(s, v)) })),
  ];

  const filters = (
    <>
      <FilterGroup
        legend="Product category"
        selected={categories}
        onToggle={(v) => setCategories((s) => toggle(s, v))}
        options={productCategories.map((c) => ({
          value: c.slug,
          label: c.name,
          count: countFor((p) => p.category === c.slug, "category"),
        }))}
      />
      <FilterGroup
        legend="Therapeutic area"
        selected={areas}
        onToggle={(v) => setAreas((s) => toggle(s, v))}
        options={therapeuticAreas.map((t) => ({
          value: t.slug,
          label: t.name,
          count: countFor((p) => p.therapeuticArea === t.slug, "area"),
        }))}
      />
      <FilterGroup
        legend="Dosage form"
        selected={forms}
        onToggle={(v) => setForms((s) => toggle(s, v))}
        options={dosageForms.map((f) => ({ value: f, label: f, count: countFor((p) => p.dosageForm === f, "form") }))}
      />
    </>
  );

  return (
    <div>
      {/* Category rail */}
      <div className="-mx-4 px-4 overflow-x-auto pb-2 [scrollbar-width:none]">
        <div className="flex gap-2 w-max" role="group" aria-label="Quick category selection">
          {[{ slug: null as CategorySlug | null, name: "All products" }, ...productCategories].map((c) => {
            const on = c.slug === null ? categories.size === 0 : categories.size === 1 && categories.has(c.slug);
            const count = c.slug === null ? products.length : products.filter((p) => p.category === c.slug).length;
            return (
              <button
                key={c.slug ?? "all"}
                type="button"
                aria-pressed={on}
                onClick={() => setCategories(new Set(c.slug ? [c.slug] : []))}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  on
                    ? "bg-navy text-white shadow-[0_10px_24px_-12px_rgba(7,27,54,0.7)]"
                    : "bg-white text-ink border border-slate-200/80 hover:border-navy/30"
                }`}
              >
                {c.name}
                <span className={`text-[11px] tabular-nums ${on ? "text-teal-300" : "text-slate-400"}`}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search + sort bar */}
      <div className="mt-5 flex flex-col md:flex-row gap-3 md:items-center rounded-[24px] bg-white border border-slate-200/70 p-2 shadow-[0_20px_50px_-36px_rgba(7,27,54,0.4)]">
        <label className="relative flex-1">
          <span className="sr-only">Search products</span>
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by brand, active ingredient, code or class…"
            className="w-full rounded-[18px] bg-slate-50 pl-12 pr-4 py-3.5 text-[15px] text-navy placeholder:text-slate-400 border border-transparent focus:outline-none focus:bg-white focus:border-primary/40 focus:ring-4 focus:ring-primary/10 transition"
          />
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setFiltersOpen((o) => !o)}
            aria-expanded={filtersOpen}
            aria-controls="mobile-filters"
            className="lg:hidden inline-flex items-center gap-2 rounded-[18px] bg-slate-50 px-4 py-3 text-sm font-semibold text-ink"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters{activeCount > 0 && ` (${activeCount})`}
          </button>
          <label className="flex items-center gap-2 rounded-[18px] bg-slate-50 pl-4 pr-2 py-1.5 text-sm flex-1 md:flex-none">
            <span className="text-slate-500 whitespace-nowrap">Sort by</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="bg-transparent py-2 pr-1 font-semibold text-navy focus:outline-none cursor-pointer w-full"
            >
              {(Object.keys(sortLabels) as SortKey[]).map((k) => (
                <option key={k} value={k}>
                  {sortLabels[k]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
        {/* Filters */}
        <aside
          id="mobile-filters"
          className={`${filtersOpen ? "block" : "hidden"} lg:block rounded-[24px] border border-slate-200/70 bg-white px-5 lg:sticky lg:top-28`}
          aria-label="Product filters"
        >
          <div className="flex items-center justify-between pt-5">
            <p className="text-sm font-extrabold text-navy">Refine results</p>
            {activeCount > 0 && (
              <button type="button" onClick={clearAll} className="text-xs font-semibold text-primary hover:underline cursor-pointer">
                Clear all
              </button>
            )}
          </div>
          {filters}
        </aside>

        {/* Results */}
        <div>
          <div className="flex flex-wrap items-center gap-2 min-h-8">
            <p className="text-sm text-slate-600 mr-2" aria-live="polite">
              Showing <strong className="text-navy">{results.length}</strong> of {products.length} products
            </p>
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={chip.remove}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-primary-light text-primary hover:bg-primary hover:text-white transition-colors cursor-pointer"
              >
                {chip.label}
                <X className="w-3 h-3" aria-hidden="true" />
                <span className="sr-only">Remove filter</span>
              </button>
            ))}
          </div>

          {results.length > 0 ? (
            <motion.div layout className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              <AnimatePresence mode="popLayout" initial={false}>
                {results.map((p) => (
                  <motion.div
                    key={p.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ProductCard product={p} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="mt-6 rounded-[28px] border border-dashed border-slate-300 bg-white p-12 text-center">
              <p className="text-lg font-bold text-navy">No products match these filters</p>
              <p className="mt-2 text-sm text-slate-600">Try a different search term or remove some filters.</p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-6 inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
