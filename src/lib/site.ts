/** Absolute site URL used for metadata, sitemap and Open Graph tags. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.URL /* set automatically by Netlify during builds */ ??
  "http://localhost:3000"
).replace(/\/$/, "");

export const defaultOgImage = {
  url: "/images/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "NovaCure Pharma laboratory (fictional demonstration company)",
};

/** Builds consistent per-page metadata. */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | NovaCure Pharma`,
      description,
      url: path,
      type: "website" as const,
      siteName: "NovaCure Pharma",
      locale: "en_GB",
      images: image ? [{ url: image, width: 1024, height: 1024, alt: title }] : [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: `${title} | NovaCure Pharma`,
      description,
    },
  };
}
