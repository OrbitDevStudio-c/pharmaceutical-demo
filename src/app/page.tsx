import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import TrustedBy from "@/components/sections/TrustedBy";
import AboutPreview from "@/components/sections/AboutPreview";
import ProductCategories from "@/components/sections/ProductCategories";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import WorldMap from "@/components/sections/WorldMap";
import ResearchInnovation from "@/components/sections/ResearchInnovation";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import News from "@/components/sections/News";
import ContactCTA from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: { absolute: "NovaCure Pharma | Advancing Pharmaceutical Science" },
  description:
    "NovaCure Pharma (a fictional demonstration company) develops and manufactures oral, liquid and topical formulations from India for partners in 25+ markets.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <AboutPreview />
      <ProductCategories />
      <WhyChooseUs />
      <WorldMap />
      <ResearchInnovation />
      <Stats />
      <Testimonials />
      <News />
      <ContactCTA />
    </>
  );
}
