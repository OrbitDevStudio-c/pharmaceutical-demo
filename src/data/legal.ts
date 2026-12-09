/** Demonstration legal pages for the fictional NovaCure Pharma website. */

export interface LegalDocument {
  slug: string;
  title: string;
  description: string;
  updated: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export const legalDocuments: LegalDocument[] = [
  {
    slug: "demonstration-disclaimer",
    title: "Demonstration Disclaimer",
    description: "Important information about the fictional nature of this website.",
    updated: "December 2026",
    sections: [
      {
        heading: "A fictional company",
        paragraphs: [
          "NovaCure Pharma is a fictional pharmaceutical company. This website was designed and built by OrbitDevStudio to demonstrate a corporate website for the life-sciences sector.",
          "All people, biographies, portraits, products, brand names, facilities, addresses, statistics, development programmes, milestones and testimonials are invented for demonstration purposes.",
        ],
      },
      {
        heading: "No approved medicines",
        paragraphs: [
          "The products shown use established generic ingredient names for realism, but none is an approved, registered or marketed medicine of NovaCure Pharma. No indications, efficacy or safety claims are made, and nothing on this website is medical advice.",
        ],
      },
      {
        heading: "No certifications",
        paragraphs: [
          "References to WHO GMP, Schedule M, ICH guidelines, ISO 9001 and other frameworks describe real industry standards for context only. NovaCure Pharma holds no certification, licence, inspection outcome or regulatory approval of any kind.",
        ],
      },
      {
        heading: "Forms and downloads",
        paragraphs: [
          "Enquiry and subscription forms are demonstration forms. Submissions are not transmitted to any person or system. Downloadable datasheets are sample documents generated for this demonstration.",
        ],
      },
    ],
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    description: "How this demonstration website handles information.",
    updated: "December 2026",
    sections: [
      {
        heading: "Information you enter",
        paragraphs: [
          "The forms on this demonstration website validate your input in your browser and display a confirmation. The information is not sent to a server, not stored by NovaCure Pharma (a fictional company) and not shared with any third party.",
        ],
      },
      {
        heading: "Hosting and technical data",
        paragraphs: [
          "Like any website, the hosting provider may process standard technical information such as IP addresses and request logs to deliver pages securely. This website does not set advertising or analytics cookies.",
        ],
      },
      {
        heading: "In a live deployment",
        paragraphs: [
          "A production version of this website would publish a full privacy notice describing the data controller, the legal basis for processing, retention periods, international transfers and individuals' rights under applicable data protection laws.",
        ],
      },
    ],
  },
  {
    slug: "terms-of-use",
    title: "Terms of Use",
    description: "Terms that apply to this demonstration website.",
    updated: "December 2026",
    sections: [
      {
        heading: "Purpose of the website",
        paragraphs: [
          "This website is provided for demonstration purposes only. Its content is illustrative and must not be relied on for medical, commercial, regulatory or investment decisions.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "The design and implementation of this website are the work of OrbitDevStudio. The fictional NovaCure Pharma name, logo and content are part of the demonstration.",
        ],
      },
      {
        heading: "No warranty",
        paragraphs: [
          "The website is provided as-is, without warranties of any kind, and may change or be withdrawn at any time.",
        ],
      },
    ],
  },
  {
    slug: "pharmacovigilance",
    title: "Pharmacovigilance & Product Safety",
    description: "How product safety reporting would work on a live pharmaceutical website.",
    updated: "December 2026",
    sections: [
      {
        heading: "This is a demonstration",
        paragraphs: [
          "NovaCure Pharma is fictional and markets no products, so no adverse event reports can be received through this website. If you have experienced a side effect from any real medicine, contact your doctor or pharmacist, or report it to your national medicines regulator.",
        ],
      },
      {
        heading: "What a live page would include",
        paragraphs: [
          "A live pharmaceutical company website would explain how patients and healthcare professionals can report suspected adverse reactions, product quality complaints and medication errors. It would provide a monitored telephone line and email address, and links to national reporting schemes.",
          "Reports would be handled by a qualified pharmacovigilance team, assessed and, where required, forwarded to the relevant authorities within regulatory timelines.",
        ],
      },
    ],
  },
];

export const getLegalDocument = (slug: string) => legalDocuments.find((d) => d.slug === slug);
