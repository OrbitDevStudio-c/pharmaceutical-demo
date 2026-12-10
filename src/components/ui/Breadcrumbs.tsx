import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  name: string;
  href?: string;
}

export default function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) {
  const muted = tone === "dark" ? "text-slate-300 hover:text-white" : "text-slate-500 hover:text-navy";
  const current = tone === "dark" ? "text-white" : "text-navy font-semibold";
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium">
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-50" aria-hidden="true" />}
            {item.href ? (
              <Link href={item.href} className={`transition-colors ${muted}`}>
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className={current}>
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
