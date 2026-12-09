/** Fictional NovaCure Pharma articles (demonstration content). */

export interface Insight {
  slug: string;
  title: string;
  excerpt: string;
  category: "Research" | "Manufacturing" | "Quality" | "Supply Chain";
  date: string; // ISO date
  readTime: string;
  image: string;
  imageAlt: string;
  author: string; // person slug
  sections: { heading?: string; paragraphs: string[] }[];
}

export const insights: Insight[] = [
  {
    slug: "designing-stability-programmes-across-climatic-zones",
    title: "Designing Stability Programmes Across ICH Climatic Zones",
    excerpt:
      "How storage conditions, batch selection and packaging decisions come together to support a shelf life for products supplied to many markets.",
    category: "Quality",
    date: "2026-11-18",
    readTime: "6 min read",
    image: "/images/photos/research-analytical.webp",
    imageAlt: "Analyst preparing stability samples in a laboratory",
    author: "rachel-morgan",
    sections: [
      {
        paragraphs: [
          "A stability programme answers a simple question with a great deal of data: will this product remain within its specification, in its intended packaging, for the whole of its proposed shelf life? For products supplied to many markets, the answer depends on where the product will be stored and used.",
        ],
      },
      {
        heading: "Climatic zones and storage conditions",
        paragraphs: [
          "ICH and WHO guidance groups markets into climatic zones. Temperate markets are typically supported by long-term data at 25°C/60% RH, while hot and humid markets require data at 30°C/65% RH or 30°C/75% RH. Accelerated studies at 40°C/75% RH provide early information on how the product behaves under stress.",
          "When a single product is intended for markets across several zones, we usually design the programme around the most demanding long-term condition, so that one data set can support multiple markets.",
        ],
      },
      {
        heading: "Choosing batches and time points",
        paragraphs: [
          "Formal stability studies use representative batches manufactured by a process that simulates the commercial process, packed in the proposed commercial packaging. Testing is scheduled at defined time points, commonly every three months in the first year, every six months in the second year and annually thereafter.",
        ],
      },
      {
        heading: "Packaging is part of the formulation",
        paragraphs: [
          "Moisture-sensitive products often show very different behaviour in PVC/PVDC blisters compared with cold-form Alu–Alu blisters. Running comparative packaging arms early in development allows the team to choose the least complex pack that still protects the product.",
          "Photostability testing following ICH Q1B principles determines whether light protection is needed from the primary pack, the carton or both.",
        ],
      },
      {
        heading: "Reading the data",
        paragraphs: [
          "Shelf life is not simply the last time point that passed. Trends in assay and degradation products are evaluated statistically, and the variability between batches is considered before a shelf life and storage statement are proposed.",
        ],
      },
    ],
  },
  {
    slug: "why-preformulation-shapes-every-formulation",
    title: "Why Preformulation Shapes Every Successful Formulation",
    excerpt:
      "Solubility, solid form and excipient compatibility studies made before formulation begins can prevent costly surprises later in development.",
    category: "Research",
    date: "2026-10-22",
    readTime: "5 min read",
    image: "/images/photos/lab-formulation.webp",
    imageAlt: "Scientist examining a sample vial in a research laboratory",
    author: "daniel-hughes",
    sections: [
      {
        paragraphs: [
          "Preformulation is the stage at which we learn how an active ingredient behaves as a material. The data collected here shape every formulation decision that follows, from the choice of manufacturing process to the type of packaging.",
        ],
      },
      {
        heading: "Solubility and ionisation",
        paragraphs: [
          "Solubility is measured across the physiological pH range, and the pKa is determined so we can predict how solubility changes as the drug passes through the gastrointestinal tract. Together with permeability information, this places the molecule within the Biopharmaceutics Classification System and indicates whether solubility enhancement may be needed.",
        ],
      },
      {
        heading: "Solid form",
        paragraphs: [
          "Many active ingredients can exist in more than one crystalline form, or as an amorphous solid. Different forms can have different solubility and stability. Polymorph screening using X-ray powder diffraction, thermal analysis and microscopy identifies the form to be controlled in the specification.",
        ],
      },
      {
        heading: "Particle properties and hygroscopicity",
        paragraphs: [
          "Particle size, shape and flow influence blend uniformity, compressibility and dissolution. Dynamic vapour sorption shows how much moisture the material absorbs at different humidities, which informs manufacturing environment controls and packaging choices.",
        ],
      },
      {
        heading: "Compatibility with excipients",
        paragraphs: [
          "Binary mixtures of the active ingredient and candidate excipients are stored under stress conditions and analysed for new degradation products. Known interactions, such as reducing sugars with primary amines, are screened early so that incompatible excipients are excluded before prototype work begins.",
        ],
      },
    ],
  },
  {
    slug: "inside-an-oral-solid-dosage-line",
    title: "From Granulation to Release: Inside an Oral Solid Dosage Line",
    excerpt:
      "A step-by-step look at how a tablet batch moves from dispensing to quality release in a GMP manufacturing environment.",
    category: "Manufacturing",
    date: "2026-09-30",
    readTime: "7 min read",
    image: "/images/photos/lab-cleanroom.webp",
    imageAlt: "Clean manufacturing and laboratory area with process equipment",
    author: "aarav-patel",
    sections: [
      {
        paragraphs: [
          "A single tablet batch passes through dozens of controlled steps before it is released. Each step is defined in the master batch record and recorded in the executed batch record, so that every batch can be traced and reviewed.",
        ],
      },
      {
        heading: "Dispensing",
        paragraphs: [
          "Only materials that quality assurance has released can be dispensed. Weighing takes place under downflow containment using calibrated balances, and each material is verified against the batch record before it is used.",
        ],
      },
      {
        heading: "Granulation, drying and blending",
        paragraphs: [
          "In wet granulation, the powder mix is massed with a binder solution in a high-shear granulator, dried in a fluid-bed dryer to a target loss on drying, and milled to a defined particle size. The dried granules are blended with extra-granular excipients and lubricant, and blend uniformity is confirmed where required.",
        ],
      },
      {
        heading: "Compression and coating",
        paragraphs: [
          "Tablets are compressed on a rotary press with in-process checks of weight, hardness, thickness and friability at defined intervals. Coating adds a functional or cosmetic film, with spray rate, inlet temperature and pan speed controlled within validated ranges.",
        ],
      },
      {
        heading: "Packaging and release",
        paragraphs: [
          "After line clearance, tablets are packed on blister or bottle lines with vision inspection and checkweighing. Quality control tests the finished batch, and quality assurance reviews the complete batch documentation, including any deviations, before the batch is released.",
        ],
      },
    ],
  },
  {
    slug: "temperature-controlled-distribution",
    title: "Temperature-Controlled Distribution: Protecting Quality Beyond the Factory Gate",
    excerpt:
      "Why good distribution practice, lane qualification and temperature monitoring matter as much as good manufacturing.",
    category: "Supply Chain",
    date: "2026-08-26",
    readTime: "4 min read",
    image: "/images/photos/logistics-warehouse.webp",
    imageAlt: "Pharmaceutical warehouse with racked storage and logistics systems",
    author: "olivia-mitchell",
    sections: [
      {
        paragraphs: [
          "A product released by quality assurance still has a journey ahead: warehouses, ports, airports and distributors, often across several climatic zones. Good distribution practice (GDP) aims to make sure that the quality built in at manufacture is maintained until the product reaches the end user.",
        ],
      },
      {
        heading: "Qualifying the route",
        paragraphs: [
          "Shipping lanes are assessed for transit times, handling points and seasonal temperature extremes. Packaging configurations, such as insulated shippers or temperature-controlled containers, are chosen to match the product's labelled storage conditions and the risks of each lane.",
        ],
      },
      {
        heading: "Monitoring and excursions",
        paragraphs: [
          "Calibrated data loggers record temperature throughout transit. If an excursion occurs, it is assessed against the product's stability data, sometimes using mean kinetic temperature, to determine whether product quality could have been affected.",
        ],
      },
      {
        heading: "Shared responsibility",
        paragraphs: [
          "Quality agreements with logistics providers and distributors define responsibilities for storage, transport, complaints and returns. Clear agreements and regular reviews keep everyone in the chain accountable.",
        ],
      },
    ],
  },
];

export const getInsight = (slug: string) => insights.find((i) => i.slug === slug);

export const formatInsightDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
