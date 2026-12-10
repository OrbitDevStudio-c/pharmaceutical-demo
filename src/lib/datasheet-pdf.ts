/**
 * Minimal, dependency-free PDF generator for NovaCure demonstration datasheets.
 * Produces an A4 PDF using the standard Helvetica fonts (WinAnsi encoding).
 */

import {
  getCategory,
  getProductDocuments,
  getTherapeuticArea,
  type Product,
} from "@/data/products";

export const DATASHEET_VERSION = "1.0";
export const DATASHEET_ISSUED = "01 December 2026";

/** Document number printed on a product's datasheet, e.g. NCP-DS-TB-101. */
export const datasheetNumber = (product: Product) => `NCP-DS-${product.code.replace(/^NC[PI]-/, "")}`;

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 48;
const CONTENT_W = PAGE_W - MARGIN * 2;
const FOOTER_TOP = 118; // content must stay above this line

type FontKey = "F1" | "F2"; // F1 = Helvetica, F2 = Helvetica-Bold

// Glyph widths (1/1000 em) for ASCII 32–126, from the standard Helvetica AFM metrics.
const HELVETICA = [
  278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556,
  556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833,
  722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556,
  556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334,
  260, 334, 584,
];
const HELVETICA_BOLD = [
  278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556,
  556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833,
  722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611,
  556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389,
  280, 389, 584,
];

// Unicode → WinAnsi byte for characters used in the content.
const WIN_ANSI: Record<string, number> = {
  "–": 0x96, "—": 0x97, "‘": 0x91, "’": 0x92, "“": 0x93, "”": 0x94, "•": 0x95, "…": 0x85,
  "°": 0xb0, "±": 0xb1, "µ": 0xb5, "·": 0xb7, "×": 0xd7, "é": 0xe9, "²": 0xb2, "³": 0xb3, "®": 0xae, "©": 0xa9,
};
const SPECIAL_WIDTH: Record<number, number> = {
  0x96: 556, 0x97: 1000, 0x91: 222, 0x92: 222, 0x93: 333, 0x94: 333, 0x95: 350, 0x85: 1000,
  0xb0: 400, 0xb1: 584, 0xb5: 556, 0xb7: 278, 0xd7: 584, 0xe9: 556, 0xb2: 333, 0xb3: 333, 0xae: 737, 0xa9: 737,
};
const REPLACEMENTS: Record<string, string> = { "≥": ">=", "≤": "<=", "→": "->", " ": " ", " ": " " };

/** Converts text to a WinAnsi "byte string" (each char code 0–255). */
function encode(text: string): string {
  let out = "";
  for (const ch of text) {
    if (REPLACEMENTS[ch]) out += REPLACEMENTS[ch];
    else if (WIN_ANSI[ch] !== undefined) out += String.fromCharCode(WIN_ANSI[ch]);
    else {
      const code = ch.charCodeAt(0);
      out += code >= 32 && code <= 126 ? ch : "?";
    }
  }
  return out;
}

function measure(encoded: string, font: FontKey, size: number) {
  const table = font === "F2" ? HELVETICA_BOLD : HELVETICA;
  let w = 0;
  for (let i = 0; i < encoded.length; i++) {
    const c = encoded.charCodeAt(i);
    w += c >= 32 && c <= 126 ? table[c - 32] : (SPECIAL_WIDTH[c] ?? 556);
  }
  return (w / 1000) * size;
}

function escapePdf(encoded: string) {
  return encoded.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function wrap(text: string, font: FontKey, size: number, maxWidth: number): string[] {
  const words = encode(text).split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (measure(candidate, font, size) <= maxWidth || !line) {
      line = candidate;
    } else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

type RGB = [number, number, number];
const hex = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as RGB;
const C = {
  primary: hex("#0A66C2"),
  teal: hex("#0D9488"),
  ink: hex("#0F172A"),
  body: hex("#334155"),
  muted: hex("#64748B"),
  line: hex("#E2E8F0"),
  zebra: hex("#F8FAFC"),
  amberBg: hex("#FFFBEB"),
  amberLine: hex("#F59E0B"),
  amberInk: hex("#78350F"),
  white: [1, 1, 1] as RGB,
};
const rgb = (c: RGB) => c.map((v) => v.toFixed(3)).join(" ");

class PdfPage {
  ops: string[] = [];
  rect(x: number, y: number, w: number, h: number, fill: RGB) {
    this.ops.push(`${rgb(fill)} rg ${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f`);
  }
  strokeLine(x1: number, y1: number, x2: number, y2: number, color: RGB, width = 0.6) {
    this.ops.push(`${rgb(color)} RG ${width} w ${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S`);
  }
  /** `encoded` must already be WinAnsi-encoded. */
  textRaw(encoded: string, x: number, y: number, font: FontKey, size: number, color: RGB) {
    this.ops.push(`BT /${font} ${size} Tf ${rgb(color)} rg ${x.toFixed(2)} ${y.toFixed(2)} Td (${escapePdf(encoded)}) Tj ET`);
  }
  text(text: string, x: number, y: number, font: FontKey, size: number, color: RGB) {
    this.textRaw(encode(text), x, y, font, size, color);
  }
  textRight(text: string, xRight: number, y: number, font: FontKey, size: number, color: RGB) {
    const enc = encode(text);
    this.textRaw(enc, xRight - measure(enc, font, size), y, font, size, color);
  }
}

class Layout {
  pages: PdfPage[] = [];
  page!: PdfPage;
  y = 0;
  constructor(private product: Product, private docNumber: string) {
    this.newPage();
  }

  newPage() {
    this.page = new PdfPage();
    this.pages.push(this.page);
    const first = this.pages.length === 1;
    const bandH = first ? 86 : 46;
    this.page.rect(0, PAGE_H - bandH, PAGE_W, bandH, C.primary);
    this.page.rect(0, PAGE_H - bandH - 4, PAGE_W, 4, C.teal);
    if (first) {
      this.page.text("NovaCure Pharma", MARGIN, PAGE_H - 42, "F2", 20, C.white);
      this.page.text("PRODUCT DATASHEET", MARGIN, PAGE_H - 62, "F2", 8.5, [0.85, 0.92, 1]);
      this.page.textRight(this.docNumber, PAGE_W - MARGIN, PAGE_H - 42, "F2", 10, C.white);
      this.page.textRight(`Version ${DATASHEET_VERSION} · Issued ${DATASHEET_ISSUED}`, PAGE_W - MARGIN, PAGE_H - 60, "F1", 8.5, [0.85, 0.92, 1]);
    } else {
      this.page.text(`NovaCure Pharma · ${this.product.brand} datasheet (continued)`, MARGIN, PAGE_H - 29, "F2", 10, C.white);
      this.page.textRight(this.docNumber, PAGE_W - MARGIN, PAGE_H - 29, "F1", 8.5, C.white);
    }
    this.y = PAGE_H - bandH - 4 - 34;
  }

  ensure(height: number) {
    if (this.y - height < FOOTER_TOP) this.newPage();
  }

  heading(title: string) {
    this.ensure(46);
    this.y -= 8;
    this.page.rect(MARGIN, this.y - 2, 3, 13, C.teal);
    this.page.text(title.toUpperCase(), MARGIN + 10, this.y, "F2", 9.5, C.ink);
    this.y -= 10;
    this.page.strokeLine(MARGIN, this.y, PAGE_W - MARGIN, this.y, C.line);
    this.y -= 16;
  }

  paragraph(text: string, size = 9.5, color: RGB = C.body, indent = 0) {
    const lines = wrap(text, "F1", size, CONTENT_W - indent);
    const lh = size * 1.45;
    for (const line of lines) {
      this.ensure(lh);
      this.page.textRaw(line, MARGIN + indent, this.y, "F1", size, color);
      this.y -= lh;
    }
    this.y -= 6;
  }

  bullet(text: string, sub?: string) {
    const size = 9.5;
    const lh = size * 1.45;
    const lines = wrap(text, "F1", size, CONTENT_W - 16);
    this.ensure(lh * lines.length + (sub ? lh : 0));
    this.page.rect(MARGIN + 3, this.y + 2.5, 3, 3, C.primary);
    lines.forEach((line, i) => {
      this.page.textRaw(line, MARGIN + 16, this.y, i === 0 && sub ? "F2" : "F1", size, C.body);
      this.y -= lh;
    });
    if (sub) {
      for (const line of wrap(sub, "F1", 8.5, CONTENT_W - 16)) {
        this.page.textRaw(line, MARGIN + 16, this.y, "F1", 8.5, C.muted);
        this.y -= 8.5 * 1.45;
      }
    }
    this.y -= 4;
  }

  table(rows: [string, string][]) {
    const labelW = 150;
    const size = 9.5;
    const lh = size * 1.4;
    const pad = 6;
    const ascent = size * 0.75;
    rows.forEach(([label, value], i) => {
      const font: FontKey = i === 0 ? "F2" : "F1";
      const lines = wrap(value, font, size, CONTENT_W - labelW - 16);
      const rowH = (lines.length - 1) * lh + size + pad * 2;
      this.ensure(rowH);
      const top = this.y + ascent + pad;
      const bottom = top - rowH;
      if (i % 2 === 0) this.page.rect(MARGIN, bottom, CONTENT_W, rowH, C.zebra);
      this.page.text(label, MARGIN + 8, this.y, "F2", 8.5, C.muted);
      lines.forEach((line, li) => this.page.textRaw(line, MARGIN + labelW, this.y - li * lh, font, size, C.ink));
      this.y = bottom - pad - ascent; // baseline of the next row
    });
    this.y -= 10;
  }

  notice(text: string) {
    const size = 8.5;
    const lines = wrap(text, "F2", size, CONTENT_W - 24);
    const h = lines.length * size * 1.45 + 16;
    this.ensure(h + 8);
    const top = this.y + size + 4;
    this.page.rect(MARGIN, top - h, CONTENT_W, h, C.amberBg);
    this.page.rect(MARGIN, top - h, 3, h, C.amberLine);
    let y = top - 8 - size;
    for (const line of lines) {
      this.page.textRaw(line, MARGIN + 14, y, "F2", size, C.amberInk);
      y -= size * 1.45;
    }
    this.y = top - h - 22;
  }
}

/** Builds the datasheet PDF for a product and returns the raw bytes. */
export function buildDatasheet(product: Product): Uint8Array {
  const docNumber = datasheetNumber(product);
  const category = getCategory(product.category)?.name ?? "";
  const area = getTherapeuticArea(product.therapeuticArea)?.name ?? "";
  const L = new Layout(product, docNumber);

  // Title block
  L.page.text(product.brand, MARGIN, L.y, "F2", 26, C.ink);
  L.y -= 22;
  for (const line of wrap(product.generic, "F1", 12, CONTENT_W)) {
    L.page.textRaw(line, MARGIN, L.y, "F1", 12, C.body);
    L.y -= 16;
  }
  L.page.text(`${category}  ·  ${product.dosageForm}  ·  ${area}`, MARGIN, L.y - 2, "F2", 9, C.primary);
  L.y -= 30;

  L.notice(
    "FICTIONAL DEMONSTRATION PRODUCT. This sample datasheet was generated for a demonstration website. The product is not an approved, registered or marketed medicine, and this document contains no regulatory approval information.",
  );

  L.heading("Product identification");
  L.table([
    ["Product code", product.code],
    ["Brand name", product.brand],
    ["Generic name", product.generic],
    ["Dosage form", product.dosageForm],
    [product.category === "intermediates" ? "Specification" : "Strength(s)", product.strengths.join("; ")],
    ["Therapeutic category", area],
    ["Class", product.pharmacologicalClass],
    ["Composition", product.composition],
  ]);

  L.heading("Product overview");
  product.description.forEach((p) => L.paragraph(p));

  L.heading("Packaging presentation");
  product.packaging.forEach((p) => L.bullet(p));
  L.y -= 6;

  L.heading("Storage & shelf life (illustrative)");
  L.table([
    ["Storage", product.storage],
    [product.category === "intermediates" ? "Retest period" : "Shelf life", product.shelfLife],
  ]);

  L.heading("Available documentation");
  getProductDocuments(product).forEach((d) =>
    L.bullet(`${d.name}${d.availability === "download" ? " (this document)" : " (available on request)"}`, d.description),
  );

  // Footer on every page
  const total = L.pages.length;
  L.pages.forEach((page, i) => {
    page.strokeLine(MARGIN, 96, PAGE_W - MARGIN, 96, C.line);
    const disclaimer =
      "NovaCure Pharma is a fictional company created by OrbitDevStudio for demonstration purposes. All product, facility and quality information is illustrative. Not medical advice. No certification or regulatory approval is held or implied.";
    let y = 82;
    for (const line of wrap(disclaimer, "F1", 7.5, CONTENT_W)) {
      page.textRaw(line, MARGIN, y, "F1", 7.5, C.muted);
      y -= 10.5;
    }
    page.text(`${docNumber} · Version ${DATASHEET_VERSION} · Issued ${DATASHEET_ISSUED}`, MARGIN, 38, "F1", 7.5, C.muted);
    page.textRight(`Page ${i + 1} of ${total}`, PAGE_W - MARGIN, 38, "F1", 7.5, C.muted);
  });

  return serialise(L.pages, product, docNumber);
}

function serialise(pages: PdfPage[], product: Product, docNumber: string): Uint8Array {
  const objects: string[] = [];
  const add = (body: string) => {
    objects.push(body);
    return objects.length; // object number
  };

  const catalogId = add(""); // placeholder, filled below
  const pagesId = add("");
  const fontRegular = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  const fontBold = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  const pdfString = (s: string) => `(${escapePdf(encode(s))})`;
  const infoId = add(
    `<< /Title ${pdfString(`${product.brand} Product Datasheet (${docNumber})`)} /Author (NovaCure Pharma - fictional demonstration company) /Subject ${pdfString(product.generic)} /Creator (OrbitDevStudio demonstration website) /Producer (NovaCure datasheet generator) >>`,
  );

  const pageIds: number[] = [];
  for (const page of pages) {
    const stream = page.ops.join("\n");
    const contentId = add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    pageIds.push(
      add(
        `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 ${fontRegular} 0 R /F2 ${fontBold} 0 R >> >> /Contents ${contentId} 0 R >>`,
      ),
    );
  }
  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

  let out = "%PDF-1.4\n%âãÏÓ\n";
  const offsets: number[] = [];
  objects.forEach((body, i) => {
    offsets.push(out.length);
    out += `${i + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xref = out.length;
  out += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  out += offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("");
  out += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R /Info ${infoId} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;

  const bytes = new Uint8Array(out.length);
  for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 0xff;
  return bytes;
}
