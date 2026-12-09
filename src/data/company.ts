/**
 * Central fictional company profile for the NovaCure Pharma demonstration website.
 * Everything in this file is invented demonstration content.
 */

export const company = {
  name: "NovaCure Pharma",
  shortName: "NovaCure",
  tagline: "Advancing Pharmaceutical Science. Delivering Healthcare Possibilities.",
  founded: 2008,
  headquarters: "Ahmedabad, Gujarat, India",
  emailDomain: "novacurepharma.example",
  summary:
    "NovaCure Pharma is an India-headquartered pharmaceutical and biotechnology organisation focused on formulation development, research-led product design, quality-driven manufacturing and international partnerships.",
  footerSummary:
    "An India-headquartered pharmaceutical organisation developing and manufacturing oral, liquid and topical formulations for partners across international markets.",
} as const;

export const DEMO_DISCLAIMER =
  "NovaCure Pharma is a fictional company created by OrbitDevStudio for demonstration purposes. All people, products, facilities, statistics, development programmes and quality information on this website are illustrative. No product shown is an approved or marketed medicine, no certification is held, and nothing on this website is medical advice.";

export const DEMO_SHORT = "Fictional demonstration company · Illustrative content only";

export const companyStats = {
  yearsOfOperation: 2026 - 2008,
  formulationsDeveloped: 140,
  partnerMarkets: 25,
  facilitiesInIndia: 4,
  employees: 650,
  scientists: 120,
};

export const mission =
  "To advance pharmaceutical innovation through scientific research, quality-focused development and responsible access to healthcare solutions.";

export const vision =
  "To become a trusted international pharmaceutical organisation recognised for scientific excellence, responsible manufacturing and meaningful healthcare contributions.";

export const coreValues = [
  {
    title: "Scientific Integrity",
    description:
      "Decisions are driven by data. Experimental results, including unfavourable ones, are recorded completely and reviewed openly.",
  },
  {
    title: "Quality Excellence",
    description:
      "Quality is designed into products and processes from the first preformulation study, not inspected in at the end of the line.",
  },
  {
    title: "Patient-Centric Thinking",
    description:
      "Dosage forms, strengths and packs are developed with the patient who will ultimately take the medicine in mind: swallowability, stability and clear labelling.",
  },
  {
    title: "Innovation",
    description:
      "We invest in drug delivery platforms and process technologies that make formulations more robust, more consistent and easier to manufacture.",
  },
  {
    title: "Transparency",
    description:
      "Partners receive clear technical documentation, honest timelines and early visibility of risks, deviations and changes.",
  },
  {
    title: "Global Collaboration",
    description:
      "Teams in India, the United Kingdom and the United States work as one organisation with shared systems and shared standards.",
  },
];

export const companyStory = {
  introduction: [
    "NovaCure Pharma develops and manufactures pharmaceutical formulations for healthcare partners, distributors and pharmaceutical companies across more than twenty-five markets. Our work spans the full product journey: from preformulation and formulation development, through analytical evaluation and stability assessment, to commercial-scale manufacturing and technical transfer.",
    "Headquartered in Ahmedabad, with manufacturing in Vadodara, research in Hyderabad and a dedicated analytical and quality laboratory in Pune, the organisation combines the scientific depth of a development company with the operational discipline of a manufacturer.",
  ],
  founding:
    "NovaCure was founded in 2008 by Dr. Ananya Mehta and a small group of formulation scientists who believed that well-characterised, reliably manufactured generic medicines deserved the same scientific rigour as new chemical entities. The company began as a formulation development laboratory serving regional manufacturers, and grew steadily into an integrated development and manufacturing organisation.",
  pillars: [
    {
      title: "Corporate Philosophy",
      description:
        "We believe that dependable medicines come from understanding the molecule, the process and the patient. Every product is developed with a documented rationale for its formulation, process and packaging choices.",
    },
    {
      title: "Global Positioning",
      description:
        "India is the scientific and manufacturing centre of the organisation. Offices in London and Boston support partnerships, licensing and scientific collaboration across Europe and the Americas.",
    },
    {
      title: "Pharmaceutical Expertise",
      description:
        "Our core competence lies in oral solid dosage forms, oral liquids and topical formulations, supported by analytical development, stability science and process engineering.",
    },
  ],
};

export const milestones = [
  {
    year: 2008,
    title: "NovaCure is founded in Ahmedabad",
    description:
      "Established as a formulation development laboratory with a team of eleven scientists focused on immediate-release oral solid dosage forms.",
  },
  {
    year: 2011,
    title: "Formulation development capabilities established",
    description:
      "Preformulation and pilot-scale facilities added, including high-shear granulation, fluid-bed drying and a pilot tablet press for scale-up studies.",
  },
  {
    year: 2014,
    title: "Manufacturing infrastructure expanded",
    description:
      "The Vadodara facility is commissioned with dedicated oral solid and oral liquid production blocks, packaging lines and a controlled warehouse.",
  },
  {
    year: 2017,
    title: "Dedicated analytical and quality laboratory",
    description:
      "The Pune laboratory opens with chromatography, dissolution and microbiology suites and walk-in stability chambers covering ICH climatic conditions.",
  },
  {
    year: 2019,
    title: "International distribution partnerships initiated",
    description:
      "First supply and distribution agreements signed with partners in Southeast Asia, East Africa and the Middle East.",
  },
  {
    year: 2021,
    title: "London business office opens",
    description:
      "A UK office is established to coordinate European partnerships, licensing discussions and regulatory documentation support.",
  },
  {
    year: 2022,
    title: "Research and development programmes expanded",
    description:
      "The Hyderabad R&D Centre adds modified-release, topical and taste-masking platforms, and a dedicated analytical method development group.",
  },
  {
    year: 2024,
    title: "New formulation development facility",
    description:
      "A kilo-scale pilot plant is introduced in Hyderabad to bridge laboratory development and commercial manufacture.",
  },
  {
    year: 2025,
    title: "Boston office for scientific collaboration",
    description:
      "A US office opens to support business development and collaborative research with academic and industry partners.",
  },
  {
    year: 2026,
    title: "International collaboration and portfolio expansion",
    description:
      "The portfolio passes 140 developed formulations, and new co-development partnerships begin across three continents.",
  },
];

export type OfficeRole = "headquarters" | "manufacturing" | "research" | "quality" | "business";

export interface Office {
  city: string;
  country: string;
  name: string;
  role: OfficeRole;
  address: string;
  email: string;
  phone?: string;
  description: string;
}

export const offices: Office[] = [
  {
    city: "Ahmedabad",
    country: "India",
    name: "Corporate Headquarters",
    role: "headquarters",
    address: "SG Highway, Ahmedabad, Gujarat 380054, India",
    email: "corporate@novacurepharma.example",
    description:
      "Corporate leadership, regulatory documentation, business development and the pharmacovigilance desk.",
  },
  {
    city: "London",
    country: "United Kingdom",
    name: "International Business Office",
    role: "business",
    address: "Moorgate, London EC2, United Kingdom",
    email: "europe@novacurepharma.example",
    phone: "+44 20 7946 0958",
    description:
      "Partnership management, licensing and technical documentation support for European partners.",
  },
  {
    city: "Boston",
    country: "United States",
    name: "Business Development & Scientific Collaboration",
    role: "business",
    address: "Seaport District, Boston, MA 02210, United States",
    email: "americas@novacurepharma.example",
    phone: "+1 (617) 555-0147",
    description:
      "Business development and collaborative research with academic and industry partners in the Americas.",
  },
];

/** Map pins. Coordinates are percentages on /images/world-map.svg. */
export interface MapLocation {
  id: string;
  name: string;
  type: string;
  details: string;
  sites?: string[];
  role: "headquarters" | "business";
  coords: { left: string; top: string };
}

export const mapLocations: MapLocation[] = [
  {
    id: "india",
    name: "India",
    type: "Headquarters · Manufacturing · R&D",
    role: "headquarters",
    details:
      "Corporate headquarters, formulation manufacturing, research and development, and the analytical and quality laboratory.",
    sites: ["Ahmedabad: Corporate HQ", "Vadodara: Manufacturing", "Hyderabad: R&D Centre", "Pune: Analytical & QC Lab"],
    coords: { left: "70.1%", top: "49.3%" },
  },
  {
    id: "uk",
    name: "London, United Kingdom",
    type: "International Business Office",
    role: "business",
    details: "Partnership management, licensing and documentation support for European partners.",
    coords: { left: "47.9%", top: "32.9%" },
  },
  {
    id: "us",
    name: "Boston, United States",
    type: "Business Development & Scientific Collaboration",
    role: "business",
    details: "Business development and collaborative research with partners across the Americas.",
    coords: { left: "27.2%", top: "39.4%" },
  },
];

/** ISO country codes highlighted on the "partner markets" view of the map (fictional). */
export const partnerMarketCodes = [
  "in", "gb", "us", "ae", "sa", "om", "eg", "ke", "tz", "ug", "ng", "gh", "za",
  "lk", "bd", "np", "th", "vn", "my", "ph", "id", "kh", "mm", "pe", "co", "cl",
];
