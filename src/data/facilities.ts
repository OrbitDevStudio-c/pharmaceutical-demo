/** Fictional NovaCure Pharma facilities in India (demonstration content). */

export interface Facility {
  slug: string;
  name: string;
  location: string;
  type: string;
  established: number;
  area: string;
  image: string;
  imageAlt: string;
  focus: string;
  description: string;
  capabilities: string[];
}

export const facilities: Facility[] = [
  {
    slug: "ahmedabad-hq",
    name: "Ahmedabad Corporate Headquarters",
    location: "Ahmedabad, Gujarat",
    type: "Corporate & Technical Services",
    established: 2008,
    area: "6,200 m²",
    image: "/images/photos/lab-scientists.webp",
    imageAlt: "Scientists reviewing data in a laboratory at NovaCure's technical services centre",
    focus: "Corporate leadership, regulatory documentation and technical services",
    description:
      "The headquarters houses corporate leadership, regulatory documentation, business development and the pharmacovigilance desk, together with a technical services laboratory that supports investigations and partner queries.",
    capabilities: [
      "Regulatory documentation and dossier coordination",
      "Pharmacovigilance and product complaint handling",
      "Technical services and investigation support",
      "Quality systems administration and training",
    ],
  },
  {
    slug: "vadodara-manufacturing",
    name: "Vadodara Formulation Manufacturing Facility",
    location: "Vadodara, Gujarat",
    type: "Formulation Manufacturing",
    established: 2014,
    area: "18,500 m²",
    image: "/images/photos/filling-line.webp",
    imageAlt: "Automated liquid filling line inside a clean manufacturing area",
    focus: "Oral solid, oral liquid and topical manufacturing with integrated packaging",
    description:
      "A multi-block manufacturing site with segregated production areas for oral solids, oral liquids and topicals, supported by primary and secondary packaging lines, a temperature-mapped warehouse and an in-house quality control laboratory.",
    capabilities: [
      "Granulation, compression, coating and encapsulation",
      "Oral solution, syrup and suspension manufacturing",
      "Cream, ointment and gel manufacturing and tube filling",
      "Blister, bottle and carton packaging with serialisation-ready lines",
    ],
  },
  {
    slug: "hyderabad-rd",
    name: "Hyderabad Research & Development Centre",
    location: "Hyderabad, Telangana",
    type: "Research & Development",
    established: 2022,
    area: "9,800 m²",
    image: "/images/photos/research-analytical.webp",
    imageAlt: "Researcher preparing samples in an analytical development laboratory",
    focus: "Preformulation, formulation, analytical and process development",
    description:
      "NovaCure's principal research site brings preformulation, formulation development, analytical development and process development together, with a kilo-scale pilot plant added in 2024 to bridge laboratory and commercial scale.",
    capabilities: [
      "Preformulation and solid-state characterisation",
      "Immediate-, modified- and gastro-resistant release platforms",
      "Analytical method development and validation",
      "Kilo-scale pilot plant for scale-up and technology transfer",
    ],
  },
  {
    slug: "pune-quality-lab",
    name: "Pune Analytical & Quality Laboratory",
    location: "Pune, Maharashtra",
    type: "Analytical, QC & Stability",
    established: 2017,
    area: "4,600 m²",
    image: "/images/photos/lab-formulation.webp",
    imageAlt: "Analyst handling a sample vial in a quality control laboratory",
    focus: "Quality control testing, microbiology and stability studies",
    description:
      "A dedicated laboratory for release testing, microbiological testing and stability studies, with walk-in and reach-in stability chambers covering long-term, intermediate and accelerated storage conditions.",
    capabilities: [
      "Chromatography (HPLC, UPLC, GC) and spectroscopy",
      "Dissolution and disintegration testing",
      "Microbiological testing of non-sterile products",
      "Stability storage at ICH long-term, intermediate and accelerated conditions",
    ],
  },
];
