import { getProduct, products } from "@/data/products";
import { buildDatasheet } from "@/lib/datasheet-pdf";

// Only the known product datasheets exist; every file is generated at build time.
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ file: `${p.slug}.pdf` }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const product = getProduct(file.replace(/\.pdf$/, ""));
  if (!product) {
    return new Response("Datasheet not found", { status: 404 });
  }

  const pdf = buildDatasheet(product);
  const filename = `NovaCure-${product.brand.replace(/[^A-Za-z0-9]+/g, "-")}-Datasheet.pdf`;

  return new Response(pdf as Uint8Array<ArrayBuffer>, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
