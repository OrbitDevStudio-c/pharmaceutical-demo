/**
 * Fictional NovaCure Pharma manufacturing and quality content (demonstration only).
 * Capacities and practices are illustrative. NovaCure holds no real certifications.
 */

export interface DosageCapability {
  title: string;
  description: string;
  processes: string[];
  capacity: string;
  illustrative?: boolean;
}

export const dosageCapabilities: DosageCapability[] = [
  {
    title: "Tablets",
    description:
      "Immediate-release, film-coated, gastro-resistant and prolonged-release tablets produced by direct compression, wet granulation or dry granulation.",
    processes: ["Dispensing & sifting", "High-shear granulation", "Fluid-bed drying", "Compression", "Film & enteric coating"],
    capacity: "Illustrative capacity: 1.2 billion tablets / year",
  },
  {
    title: "Capsules",
    description:
      "Hard capsules filled with powder blends or functionally coated pellets produced on Wurster fluid-bed coaters.",
    processes: ["Pellet drug layering", "Functional coating", "Automatic capsule filling", "Weight checking"],
    capacity: "Illustrative capacity: 300 million capsules / year",
  },
  {
    title: "Oral Liquids",
    description:
      "Solutions, syrups and suspensions manufactured in closed stainless-steel vessels with in-line filtration and homogenisation.",
    processes: ["Purified water generation", "Closed-vessel compounding", "Homogenisation", "Volumetric filling & capping"],
    capacity: "Illustrative capacity: 12 million bottles / year",
  },
  {
    title: "Topical Formulations",
    description:
      "Creams, ointments and gels produced in vacuum emulsifying mixers and filled on automatic tube-filling machines.",
    processes: ["Phase preparation", "Vacuum emulsification", "Controlled cooling", "Tube filling & sealing"],
    capacity: "Illustrative capacity: 18 million tubes / year",
  },
  {
    title: "Sterile Formulations",
    description:
      "Shown for illustration only: terminally sterilised solutions and lyophilised powders in Type I glass, described to demonstrate how a sterile capability would be presented.",
    processes: ["Aseptic filtration", "Ampoule / vial filling", "Terminal sterilisation", "Lyophilisation"],
    capacity: "Illustrative capability only",
    illustrative: true,
  },
];

export interface InfrastructureArea {
  id: string;
  title: string;
  description: string;
  points: string[];
}

export const infrastructure: InfrastructureArea[] = [
  {
    id: "production",
    title: "Production Facilities",
    description:
      "Segregated production blocks for oral solids, oral liquids and topicals, each with dedicated air-handling units, pressure cascades and controlled personnel and material flows.",
    points: ["Dedicated HVAC per block", "Pressure-differential monitoring", "Unidirectional material flow"],
  },
  {
    id: "raw-materials",
    title: "Raw Material Handling",
    description:
      "Incoming materials are received, quarantined, sampled under a sampling booth and dispensed under downflow containment before release to production.",
    points: ["Quarantine and status labelling", "Reverse laminar-flow sampling & dispensing", "First-expiry, first-out issue"],
  },
  {
    id: "processing",
    title: "Formulation & Processing",
    description:
      "Granulation suites, compression and coating cubicles, encapsulation rooms and liquid and semi-solid compounding areas, equipped with qualified process equipment.",
    points: ["Equipment qualified (IQ/OQ/PQ)", "Cleaning validated between products", "Electronic batch-record ready"],
  },
  {
    id: "packaging",
    title: "Packaging Operations",
    description:
      "Blister, bottle, tube and carton lines with vision inspection, checkweighers and print verification, designed to accommodate serialisation requirements.",
    points: ["Vision inspection of print and seal", "Checkweighers on every line", "Serialisation-ready coding"],
  },
  {
    id: "warehouse",
    title: "Warehouse & Storage",
    description:
      "A temperature-mapped warehouse with separate areas for quarantine, approved, rejected and returned goods, and controlled cold storage.",
    points: ["Temperature mapping & continuous monitoring", "Segregated status areas", "2–8°C cold room"],
  },
  {
    id: "laboratories",
    title: "Analytical Laboratories",
    description:
      "An in-plant QC laboratory for raw material, in-process and finished product testing, supported by the Pune laboratory for stability and microbiology.",
    points: ["Chromatography & dissolution suites", "Microbiology laboratory", "Laboratory information management"],
  },
];

export const processFlow = [
  {
    step: 1,
    title: "Raw Material Procurement",
    description: "Active ingredients and excipients are purchased only from qualified suppliers under approved specifications.",
  },
  {
    step: 2,
    title: "Incoming Material Inspection",
    description: "Consignments are checked for identity, container integrity and documentation, then placed in quarantine.",
  },
  {
    step: 3,
    title: "Material Sampling & Testing",
    description: "Representative samples are tested against pharmacopoeial or in-house specifications before QA releases the material.",
  },
  {
    step: 4,
    title: "Manufacturing & Processing",
    description: "Approved materials are dispensed and processed according to the master batch record and validated parameters.",
  },
  {
    step: 5,
    title: "In-process Quality Checks",
    description: "Weight variation, hardness, thickness, friability, disintegration, pH or viscosity are monitored during production.",
  },
  {
    step: 6,
    title: "Packaging & Labelling",
    description: "Line clearance, label reconciliation and print verification protect against mix-ups during packaging.",
  },
  {
    step: 7,
    title: "Finished Product Testing",
    description: "Quality control tests the finished batch for identity, assay, impurities, dissolution and microbiological quality as applicable.",
  },
  {
    step: 8,
    title: "Quality Review & Release",
    description: "QA reviews the complete batch record, deviations and test results before the batch is certified for release.",
  },
];

export const qualityPhilosophy =
  "Quality at NovaCure is the responsibility of every function, not only the quality department. The pharmaceutical quality system is designed so that products are developed with an understanding of risk, manufactured under controlled and documented conditions, and released only when the evidence shows they meet every specification.";

export const qualityElements = [
  {
    title: "Quality Assurance",
    description: "Oversight of the quality system, batch disposition, audits and quality agreements with partners and suppliers.",
  },
  {
    title: "Quality Control",
    description: "Testing of materials, intermediates and finished products against approved specifications using validated methods.",
  },
  {
    title: "Good Manufacturing Practice",
    description: "Facilities, equipment, people and procedures organised so that products are consistently produced and controlled.",
  },
  {
    title: "Documentation Practices",
    description: "Records that are attributable, legible, contemporaneous, original and accurate (ALCOA+), on paper and electronically.",
  },
  {
    title: "Deviation Management",
    description: "Unplanned events are recorded, assessed for product impact and investigated to identify the root cause.",
  },
  {
    title: "CAPA",
    description: "Corrective and preventive actions address root causes and are checked for effectiveness after implementation.",
  },
  {
    title: "Change Control",
    description: "Proposed changes to materials, processes, equipment or documents are assessed, approved and verified before and after implementation.",
  },
  {
    title: "Supplier Qualification",
    description: "Suppliers are approved through questionnaires, audits and testing, and their performance is monitored over time.",
  },
  {
    title: "Batch Documentation",
    description: "Batch manufacturing and packaging records capture each step, parameter and check for full traceability.",
  },
  {
    title: "Stability Monitoring",
    description: "Ongoing stability programmes confirm that commercial batches remain within specification throughout their shelf life.",
  },
];

export const testingCapabilities = [
  {
    test: "Identification",
    technique: "FTIR spectroscopy, HPLC retention time, UV spectrum",
    appliesTo: "Raw materials, finished products",
  },
  {
    test: "Assay",
    technique: "HPLC / UPLC, titrimetry, UV-Vis spectrophotometry",
    appliesTo: "Raw materials, finished products, stability samples",
  },
  {
    test: "Related Substances",
    technique: "Stability-indicating HPLC with PDA detection",
    appliesTo: "Finished products, stability samples, intermediates",
  },
  {
    test: "Dissolution",
    technique: "Basket and paddle apparatus with automated sampling",
    appliesTo: "Tablets and capsules",
  },
  {
    test: "Content Uniformity",
    technique: "Individual-unit HPLC assay against pharmacopoeial acceptance criteria",
    appliesTo: "Low-dose tablets and capsules",
  },
  {
    test: "Microbiological Testing",
    technique: "Total aerobic microbial count, total yeast and mould count, specified organisms",
    appliesTo: "Non-sterile products and raw materials, where applicable",
  },
  {
    test: "Stability Studies",
    technique: "Long-term, intermediate and accelerated storage with scheduled testing",
    appliesTo: "Development and commercial batches",
  },
  {
    test: "Packaging Integrity",
    technique: "Vacuum leak testing, seal strength, tube and closure torque checks",
    appliesTo: "Blisters, bottles, tubes",
  },
];

export const qualityFrameworks = [
  {
    name: "WHO Good Manufacturing Practices",
    covers: "Main principles for the manufacture of pharmaceutical products, published by the World Health Organization.",
  },
  {
    name: "Schedule M (India)",
    covers: "Good manufacturing practice requirements under India's Drugs and Cosmetics Rules for pharmaceutical premises and processes.",
  },
  {
    name: "ICH Q8, Q9 and Q10",
    covers: "Pharmaceutical development, quality risk management and the pharmaceutical quality system.",
  },
  {
    name: "ICH Q1A and Q1B",
    covers: "Stability testing of drug substances and products, and photostability testing.",
  },
  {
    name: "ICH Q7",
    covers: "Good manufacturing practice for active pharmaceutical ingredients, relevant to intermediates manufacture.",
  },
  {
    name: "ISO 9001",
    covers: "A general quality management system standard applicable across industries.",
  },
  {
    name: "Good Documentation Practices",
    covers: "Principles for complete, accurate and traceable records, often summarised as ALCOA+.",
  },
];
