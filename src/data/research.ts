/**
 * Fictional NovaCure Pharma research content (demonstration only).
 * Pipeline entries are internal formulation development programmes, NOT clinical trials.
 */

import type { TherapeuticAreaSlug } from "./products";

export const researchOverview = [
  {
    title: "Preformulation Research",
    description: "Physicochemical characterisation of active ingredients before formulation design begins.",
  },
  {
    title: "Formulation Development",
    description: "Designing dosage forms, selecting excipients and defining composition ranges.",
  },
  {
    title: "Drug Delivery Systems",
    description: "Modified-release, multiparticulate and patient-centric delivery platforms.",
  },
  {
    title: "Analytical Development",
    description: "Test methods that measure identity, strength, purity and performance.",
  },
  {
    title: "Analytical Method Development",
    description: "Stability-indicating methods developed, validated and transferred to QC.",
  },
  {
    title: "Stability Studies",
    description: "Evidence for shelf life, storage conditions and packaging selection.",
  },
  {
    title: "Process Development",
    description: "Scalable manufacturing processes with defined critical parameters.",
  },
];

export interface Capability {
  id: string;
  title: string;
  lead: string;
  description: string;
  activities: string[];
  techniques: string[];
}

export const capabilities: Capability[] = [
  {
    id: "formulation",
    title: "Formulation Research",
    lead: "Designing the dosage form around the molecule and the patient.",
    description:
      "Formulation scientists translate preformulation data into prototype compositions, using risk assessment and designed experiments to understand how excipient levels and process choices affect critical quality attributes such as dissolution, hardness, content uniformity and stability.",
    activities: [
      "Prototype formulation design for tablets, capsules, liquids and topicals",
      "Excipient selection and functionality assessment",
      "Design of experiments (DoE) to define formulation ranges",
      "Comparative dissolution profiling against reference profiles",
    ],
    techniques: ["High-shear granulation", "Fluid-bed processing", "Roller compaction", "Film and enteric coating"],
  },
  {
    id: "analytical",
    title: "Analytical Research",
    lead: "Measuring what matters, reliably and reproducibly.",
    description:
      "The analytical development group creates stability-indicating methods able to separate the active ingredient from its degradation products and process impurities. Methods are validated for specificity, accuracy, precision, linearity, range and robustness before transfer to quality control.",
    activities: [
      "Stability-indicating HPLC/UPLC method development",
      "Forced degradation (acid, base, oxidative, thermal, photolytic)",
      "Dissolution method development and discrimination studies",
      "Method validation and technology transfer to QC",
    ],
    techniques: ["HPLC / UPLC with PDA detection", "LC–MS for impurity identification", "Gas chromatography", "Karl Fischer titration"],
  },
  {
    id: "delivery",
    title: "Drug Delivery Innovation",
    lead: "Controlling where, when and how a drug is released.",
    description:
      "Drug delivery research focuses on platforms that improve the consistency and usability of medicines: hydrophilic matrix systems for prolonged release, enteric-coated pellets for acid-labile drugs, solid dispersions for poorly soluble molecules and orally disintegrating formats for patients who find tablets difficult to swallow.",
    activities: [
      "Hydrophilic and lipid matrix prolonged-release systems",
      "Multiparticulate pellet layering and functional coating",
      "Amorphous solid dispersions for solubility enhancement",
      "Taste masking and orally disintegrating tablets",
    ],
    techniques: ["Wurster fluid-bed coating", "Spray drying", "Hot-melt extrusion (pilot)", "Extrusion–spheronisation"],
  },
  {
    id: "process",
    title: "Process Optimisation",
    lead: "From laboratory batch to robust commercial process.",
    description:
      "Process development scientists identify critical process parameters, establish proven acceptable ranges and prepare technology transfer packages. The kilo-scale pilot plant in Hyderabad allows processes to be confirmed at intermediate scale before transfer to Vadodara.",
    activities: [
      "Critical process parameter identification and risk assessment",
      "Scale-up from laboratory to pilot and commercial scale",
      "Process analytical technology (PAT) feasibility studies",
      "Technology transfer protocols and reports",
    ],
    techniques: ["Granulation end-point monitoring", "NIR blend uniformity (feasibility)", "Compaction simulation", "Coating process modelling"],
  },
  {
    id: "stability",
    title: "Stability & Compatibility Studies",
    lead: "Evidence for shelf life, storage and packaging.",
    description:
      "Stability science provides the data that support shelf life, storage statements and packaging choices. Studies follow ICH principles for long-term, intermediate and accelerated conditions, supported by photostability testing and drug–excipient and container–closure compatibility studies.",
    activities: [
      "Stability protocol design across ICH climatic zones",
      "Drug–excipient compatibility screening",
      "Photostability studies following ICH Q1B principles",
      "Container–closure and packaging compatibility",
    ],
    techniques: [
      "25°C/60% RH, 30°C/65% RH and 30°C/75% RH long-term storage",
      "40°C/75% RH accelerated storage",
      "Differential scanning calorimetry (DSC)",
      "X-ray powder diffraction (XRPD)",
    ],
  },
];

export const researchTherapeuticAreas: {
  slug: TherapeuticAreaSlug;
  name: string;
  description: string;
  formats: string[];
}[] = [
  {
    slug: "cardiovascular",
    name: "Cardiovascular Health",
    description:
      "Formulation work on established cardiovascular molecules, including dose-proportional immediate-release tablets and fixed-dose combination feasibility.",
    formats: ["Immediate-release tablets", "Bilayer tablets"],
  },
  {
    slug: "diabetes-metabolic",
    name: "Diabetes & Metabolic Health",
    description:
      "Prolonged-release matrix systems and combination formats designed around high-dose, highly soluble active ingredients.",
    formats: ["Prolonged-release tablets", "Fixed-dose combinations"],
  },
  {
    slug: "respiratory",
    name: "Respiratory Health",
    description:
      "Oral solutions, chewable tablets and early inhalation blend characterisation for moisture- and light-sensitive molecules.",
    formats: ["Oral solutions", "Chewable tablets", "Inhalation blends (research)"],
  },
  {
    slug: "gastrointestinal",
    name: "Gastrointestinal Health",
    description:
      "Gastro-resistant tablets and pellets for acid-labile molecules, and orally disintegrating formats.",
    formats: ["Gastro-resistant pellets", "Enteric-coated tablets", "ODTs"],
  },
  {
    slug: "dermatology",
    name: "Dermatology",
    description:
      "Semi-solid formulations with controlled rheology, plus in-vitro release and permeation testing to characterise performance.",
    formats: ["Creams", "Ointments", "Gels"],
  },
  {
    slug: "neurological",
    name: "Neurological Health",
    description:
      "Delayed-release multiparticulates and orodispersible film feasibility for patients with swallowing difficulties.",
    formats: ["Delayed-release capsules", "Orodispersible films (research)"],
  },
  {
    slug: "nutrition-wellness",
    name: "Nutritional & Wellness Formulations",
    description:
      "Vitamin, mineral and lipid formulations developed with pharmaceutical-grade controls for content uniformity and oxidative stability.",
    formats: ["Soft gelatin capsules", "Film-coated tablets", "Dispersible powders"],
  },
];

export const lifecycle = [
  {
    step: 1,
    title: "Research & Discovery",
    description:
      "Assess the scientific and technical feasibility of a product concept: molecule, dosage form, target product profile and intellectual property landscape.",
    output: "Target product profile",
  },
  {
    step: 2,
    title: "Preformulation",
    description:
      "Characterise the active ingredient: solubility across pH, pKa, solid form, particle size, hygroscopicity and compatibility with candidate excipients.",
    output: "Preformulation report",
  },
  {
    step: 3,
    title: "Formulation Development",
    description:
      "Design prototype formulations and processes, then use designed experiments to understand the effect of composition and process variables.",
    output: "Optimised formulation & process",
  },
  {
    step: 4,
    title: "Analytical Evaluation",
    description:
      "Develop and validate stability-indicating methods, and characterise performance through dissolution and other critical quality attribute tests.",
    output: "Validated methods & specifications",
  },
  {
    step: 5,
    title: "Stability Assessment",
    description:
      "Place representative batches on long-term, intermediate and accelerated stability to establish shelf life and packaging.",
    output: "Stability data package",
  },
  {
    step: 6,
    title: "Clinical & Regulatory Pathways",
    description:
      "Where applicable, partners plan the bioequivalence or clinical studies and regulatory submissions required in each target market. NovaCure supports these with technical documentation.",
    output: "Technical documentation support",
  },
  {
    step: 7,
    title: "Commercialisation Readiness",
    description:
      "Scale up, transfer technology to manufacturing, and qualify the process and supply chain for consistent commercial production.",
    output: "Technology transfer package",
  },
];

export const pipelineStages = [
  "Research",
  "Preformulation",
  "Formulation Development",
  "Analytical Evaluation",
  "Stability Assessment",
] as const;

export type PipelineStage = (typeof pipelineStages)[number];

export interface PipelineProgramme {
  code: string;
  area: string;
  dosageForm: string;
  stage: PipelineStage;
  description: string;
}

export const pipeline: PipelineProgramme[] = [
  {
    code: "NCR-104",
    area: "Cardiovascular",
    dosageForm: "Bilayer fixed-dose combination tablet",
    stage: "Formulation Development",
    description:
      "Bilayer design separating two established actives to limit physical and chemical interaction. Current work focuses on layer-weight control and interlayer adhesion.",
  },
  {
    code: "NCR-211",
    area: "Diabetes & Metabolic",
    dosageForm: "Prolonged-release matrix tablet",
    stage: "Stability Assessment",
    description:
      "Hypromellose matrix tablets under accelerated and long-term storage, with dissolution profiles compared using the f2 similarity factor.",
  },
  {
    code: "NCR-307",
    area: "Respiratory",
    dosageForm: "Capsule-based dry powder inhalation blend",
    stage: "Preformulation",
    description:
      "Characterising micronised active ingredient and lactose carrier grades. Aerodynamic particle size distribution studies are planned.",
  },
  {
    code: "NCR-412",
    area: "Gastrointestinal",
    dosageForm: "Taste-masked orally disintegrating tablet",
    stage: "Analytical Evaluation",
    description:
      "Polymer-coated taste-masked granules compressed into ODTs. Disintegration and discriminating dissolution methods are under development.",
  },
  {
    code: "NCR-518",
    area: "Dermatology",
    dosageForm: "Topical emulgel",
    stage: "Research",
    description:
      "Feasibility of an emulgel base for a lipophilic active, assessed with in-vitro release testing and Franz diffusion cell permeation studies.",
  },
  {
    code: "NCR-623",
    area: "Neurological",
    dosageForm: "Orodispersible film",
    stage: "Formulation Development",
    description:
      "Film-forming polymer and plasticiser screening for a low-dose active, targeting uniform film thickness and dose content per unit.",
  },
  {
    code: "NCR-735",
    area: "Nutrition & Wellness",
    dosageForm: "Cold-water-dispersible vitamin D3 powder",
    stage: "Stability Assessment",
    description:
      "Microencapsulated cholecalciferol in a sachet format, monitored for potency retention and oxidative stability.",
  },
];
