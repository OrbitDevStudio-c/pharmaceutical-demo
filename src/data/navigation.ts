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
  children?: NavChild[];
}

export const mainNav: NavItem[] = [
  { name: "Home", href: "/", match: "/" },
  {
    name: "Company",
    href: "/about",
    match: "/about",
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
    children: [
      { name: "All Products", href: "/products", description: "Search the full portfolio" },
      ...productCategories.map((c) => ({ name: c.name, href: `/products?category=${c.slug}` })),
    ],
  },
  {
    name: "Research",
    href: "/research",
    match: "/research",
    children: [
      { name: "Research Capabilities", href: "/research#capabilities" },
      { name: "Therapeutic Areas", href: "/research#therapeutic-areas" },
      { name: "Development Lifecycle", href: "/research#lifecycle" },
      { name: "Innovation Pipeline", href: "/research#pipeline" },
      { name: "Research Team", href: "/research#team" },
    ],
  },
  {
    name: "Manufacturing",
    href: "/manufacturing",
    match: "/manufacturing",
    children: [
      { name: "Manufacturing Capabilities", href: "/manufacturing#capabilities" },
      { name: "Infrastructure", href: "/manufacturing#infrastructure" },
      { name: "Manufacturing Process", href: "/manufacturing#process" },
      { name: "Quality Management", href: "/manufacturing#quality" },
      { name: "Testing & Standards", href: "/manufacturing#testing" },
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
