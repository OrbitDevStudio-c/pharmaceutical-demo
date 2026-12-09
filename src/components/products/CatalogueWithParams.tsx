"use client";

import { useSearchParams } from "next/navigation";
import ProductCatalogue from "./ProductCatalogue";

/** Reads ?category= so header/footer links can open the catalogue pre-filtered. */
export default function CatalogueWithParams() {
  const category = useSearchParams().get("category");
  return <ProductCatalogue key={category ?? "all"} initialCategory={category} />;
}
