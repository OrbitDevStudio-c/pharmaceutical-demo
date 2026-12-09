import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/providers/MotionProvider";
import { defaultOgImage, siteUrl } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NovaCure Pharma | Advancing Pharmaceutical Science",
    template: "%s | NovaCure Pharma",
  },
  description:
    "NovaCure Pharma is a fictional India-headquartered pharmaceutical company (demonstration website by OrbitDevStudio) covering formulation development, research, manufacturing and quality.",
  applicationName: "NovaCure Pharma",
  keywords: [
    "pharmaceutical formulations",
    "formulation development",
    "pharmaceutical manufacturing",
    "quality management",
    "contract manufacturing",
    "pharmaceutical website demo",
  ],
  authors: [{ name: "OrbitDevStudio", url: "https://devstudiooffical.netlify.app/" }],
  openGraph: {
    title: "NovaCure Pharma | Advancing Pharmaceutical Science",
    description:
      "A demonstration corporate website for a fictional pharmaceutical company: products, research, manufacturing and quality.",
    type: "website",
    locale: "en_GB",
    siteName: "NovaCure Pharma",
    url: "/",
    images: [defaultOgImage],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: "#0A66C2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col font-sans antialiased bg-white text-slate-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
