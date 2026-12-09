import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { insights } from "@/data/insights";
import { legalDocuments } from "@/data/legal";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/products", priority: 0.9 },
    { path: "/research", priority: 0.8 },
    { path: "/manufacturing", priority: 0.8 },
    { path: "/insights", priority: 0.6 },
    { path: "/contact", priority: 0.7 },
    ...products.map((p) => ({ path: `/products/${p.slug}`, priority: 0.7 })),
    ...insights.map((i) => ({ path: `/insights/${i.slug}`, priority: 0.5 })),
    ...legalDocuments.map((d) => ({ path: `/legal/${d.slug}`, priority: 0.2 })),
  ];

  return pages.map(({ path, priority }) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
