import { productCategories } from "./products";

export interface NavChild {
  name: string;
  href: string;
  description?: string;
}

export interface NavItem {
  name: string;
  href: string;
  /** Path prefix used for active-page highlighting. */
  match?: string;
  /** Short introduction shown in the dropdown's feature panel. */
  feature?: { title: string; text: string };
  children?: NavChild[];
}

export const mainNav: NavItem[] = [
  { name: "Home", href: "/", match: "/" },
  {
    name: "Company",
    href: "/about",
    match: "/about",
    feature: { title: "An Indian pharmaceutical company with global partners", text: "Eighteen years of formulation science, manufacturing and quality, headquartered in Ahmedabad." },
    children: [
      { name: "Company Overview", href: "/about#overview", description: "Who we are and how we started" },
      { name: "Leadership", href: "/about#leadership", description: "Our executive team" },
      { name: "Milestones", href: "/about#milestones", description: "2008 to today" },
      { name: "Facilities", href: "/about#facilities", description: "Four sites across India" },
    ],
  },
  {
    name: "Products",
    href: "/products",
    match: "/products",
    feature: { title: "23 products across 7 categories", text: "Search the portfolio, filter by dosage form and therapeutic area, and download datasheets." },
    children: [
      { name: "All Products", href: "/products", description: "Search the full portfolio" },
      ...productCategories.map((c) => ({ name: c.name, href: `/products?category=${c.slug}` })),
    ],
  },
  {
    name: "Research",
    href: "/research",
    match: "/research",
    feature: { title: "Formulation science from Hyderabad", text: "Preformulation, analytical development, drug delivery and stability under one roof." },
    children: [
      { name: "Research Capabilities", href: "/research#capabilities", description: "Five scientific platforms" },
      { name: "Therapeutic Areas", href: "/research#therapeutic-areas", description: "Where our work is focused" },
      { name: "Development Lifecycle", href: "/research#lifecycle", description: "From concept to supply" },
      { name: "Innovation Pipeline", href: "/research#pipeline", description: "Illustrative development programmes" },
      { name: "Research Team", href: "/research#team", description: "The scientists behind the work" },
    ],
  },
  {
    name: "Manufacturing",
    href: "/manufacturing",
    match: "/manufacturing",
    feature: { title: "Disciplined manufacturing in Vadodara", text: "Segregated production blocks, in-plant QC and a documented quality system." },
    children: [
      { name: "Manufacturing Capabilities", href: "/manufacturing#capabilities", description: "Dosage-form platforms" },
      { name: "Infrastructure", href: "/manufacturing#infrastructure", description: "Facilities and controlled flows" },
      { name: "Manufacturing Process", href: "/manufacturing#process", description: "Eight controlled stages" },
      { name: "Quality Management", href: "/manufacturing#quality", description: "Our quality system" },
      { name: "Testing & Standards", href: "/manufacturing#testing", description: "Analytical testing and frameworks" },
    ],
  },
  { name: "Global Presence", href: "/about#global-presence" },
  { name: "Insights", href: "/insights", match: "/insights" },
];

export const footerNav = {
  company: [
    { name: "Company Overview", href: "/about" },
    { name: "Leadership", href: "/about#leadership" },
    { name: "Milestones", href: "/about#milestones" },
    { name: "Facilities", href: "/about#facilities" },
    { name: "Global Presence", href: "/about#global-presence" },
    { name: "Insights", href: "/insights" },
  ],
  products: productCategories.map((c) => ({ name: c.name, href: `/products?category=${c.slug}` })),
  research: [
    { name: "Research & Development", href: "/research" },
    { name: "Innovation Pipeline", href: "/research#pipeline" },
    { name: "Manufacturing", href: "/manufacturing" },
    { name: "Quality Management", href: "/manufacturing#quality" },
    { name: "Quality Frameworks", href: "/manufacturing#standards" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/legal/privacy-policy" },
    { name: "Terms of Use", href: "/legal/terms-of-use" },
    { name: "Pharmacovigilance", href: "/legal/pharmacovigilance" },
    { name: "Demonstration Disclaimer", href: "/legal/demonstration-disclaimer" },
  ],
};
