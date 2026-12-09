/**
 * Fictional NovaCure Pharma product portfolio (demonstration content).
 *
 * Brand names are invented. Generic ingredients use established pharmaceutical
 * nomenclature, but none of these products is an approved, registered or
 * marketed medicine. No indications or efficacy claims are made.
 */

export type CategorySlug =
  | "tablets"
  | "capsules"
  | "oral-liquids"
  | "injectables"
  | "topicals"
  | "nutraceuticals"
  | "intermediates";

export type TherapeuticAreaSlug =
  | "cardiovascular"
  | "diabetes-metabolic"
  | "respiratory"
  | "gastrointestinal"
  | "dermatology"
  | "neurological"
  | "nutrition-wellness";

export type PackStyle = "carton" | "bottle" | "tube" | "vial" | "softgel" | "drum";

export interface ProductCategory {
  slug: CategorySlug;
  name: string;
  description: string;
}

export interface TherapeuticArea {
  slug: TherapeuticAreaSlug;
  name: string;
}

export interface Product {
  slug: string;
  code: string;
  brand: string;
  generic: string;
  category: CategorySlug;
  dosageForm: string;
  strengths: string[];
  therapeuticArea: TherapeuticAreaSlug;
  pharmacologicalClass: string;
  summary: string;
  description: string[];
  composition: string;
  packaging: string[];
  storage: string;
  shelfLife: string;
  packStyle: PackStyle;
}

export const productCategories: ProductCategory[] = [
  {
    slug: "tablets",
    name: "Tablets",
    description:
      "Immediate-release, film-coated, gastro-resistant and prolonged-release tablets manufactured by direct compression and wet granulation.",
  },
  {
    slug: "capsules",
    name: "Capsules",
    description:
      "Hard capsules filled with powders or functionally coated multiparticulate pellets for gastro-resistant and modified release.",
  },
  {
    slug: "oral-liquids",
    name: "Oral Liquids & Syrups",
    description:
      "Oral solutions, syrups and suspensions with taste-masked, preservative-optimised bases and calibrated dosing devices.",
  },
  {
    slug: "injectables",
    name: "Injectables",
    description:
      "Illustrative sterile presentations, including terminally sterilised solutions and lyophilised powders in Type I glass.",
  },
  {
    slug: "topicals",
    name: "Topical Formulations",
    description:
      "Creams, ointments and gels developed for consistent rheology, content uniformity and tube-fill stability.",
  },
  {
    slug: "nutraceuticals",
    name: "Nutraceuticals",
    description:
      "Vitamin, mineral and omega-3 formulations in tablets and soft gelatin capsules, manufactured to pharmaceutical quality practices.",
  },
  {
    slug: "intermediates",
    name: "Pharmaceutical Intermediates",
    description:
      "Advanced intermediates supplied to API manufacturers, with defined purity specifications and impurity profiles.",
  },
];

export const therapeuticAreas: TherapeuticArea[] = [
  { slug: "cardiovascular", name: "Cardiovascular" },
  { slug: "diabetes-metabolic", name: "Diabetes & Metabolic" },
  { slug: "respiratory", name: "Respiratory" },
  { slug: "gastrointestinal", name: "Gastrointestinal" },
  { slug: "dermatology", name: "Dermatology" },
  { slug: "neurological", name: "Neurological" },
  { slug: "nutrition-wellness", name: "Nutrition & Wellness" },
];

export const products: Product[] = [
  // ───────────── Tablets ─────────────
  {
    slug: "cardionex",
    code: "NCP-TB-101",
    brand: "Cardionex",
    generic: "Amlodipine Besylate Tablets",
    category: "tablets",
    dosageForm: "Uncoated tablet",
    strengths: ["2.5 mg", "5 mg", "10 mg"],
    therapeuticArea: "cardiovascular",
    pharmacologicalClass: "Dihydropyridine calcium channel blocker",
    summary: "Immediate-release amlodipine tablets manufactured by direct compression.",
    description: [
      "Cardionex is an immediate-release tablet of amlodipine besylate, a dihydropyridine calcium channel blocker. The formulation uses a direct-compression process with microcrystalline cellulose and dibasic calcium phosphate as diluents, which avoids exposing the active ingredient to granulation moisture and heat.",
      "Strengths are dose-proportional and debossed for identification. Dissolution is tested in a compendial-type medium with a single-point specification, and the tablets are packed in light-protective blisters because amlodipine is photosensitive.",
    ],
    composition: "Each uncoated tablet contains amlodipine besylate equivalent to amlodipine 2.5 mg, 5 mg or 10 mg.",
    packaging: [
      "Alu–PVC/PVDC blister of 10 tablets; 10 blisters per carton",
      "HDPE bottle of 30 tablets with child-resistant closure",
    ],
    storage: "Store below 30°C. Protect from light and moisture.",
    shelfLife: "36 months (illustrative)",
    packStyle: "carton",
  },
  {
    slug: "lipovance",
    code: "NCP-TB-104",
    brand: "Lipovance",
    generic: "Atorvastatin Calcium Tablets",
    category: "tablets",
    dosageForm: "Film-coated tablet",
    strengths: ["10 mg", "20 mg", "40 mg", "80 mg"],
    therapeuticArea: "cardiovascular",
    pharmacologicalClass: "HMG-CoA reductase inhibitor (statin)",
    summary: "Film-coated atorvastatin tablets with an alkalising agent for chemical stability.",
    description: [
      "Lipovance is a film-coated tablet of atorvastatin calcium. Because atorvastatin can degrade to its lactone under acidic micro-environmental conditions, the wet-granulated core includes calcium carbonate as an alkalising agent.",
      "A hypromellose-based film coat provides taste masking and handling protection. The tablets are packed in cold-form Alu–Alu blisters to limit moisture uptake over the product's shelf life.",
    ],
    composition: "Each film-coated tablet contains atorvastatin calcium equivalent to atorvastatin 10 mg, 20 mg, 40 mg or 80 mg.",
    packaging: [
      "Cold-form Alu–Alu blister of 10 tablets; 3 or 10 blisters per carton",
    ],
    storage: "Store below 30°C. Store in the original package to protect from moisture.",
    shelfLife: "24 months (illustrative)",
    packStyle: "carton",
  },
  {
    slug: "glycora-xr",
    code: "NCP-TB-112",
    brand: "Glycora XR",
    generic: "Metformin Hydrochloride Prolonged-Release Tablets",
    category: "tablets",
    dosageForm: "Prolonged-release tablet",
    strengths: ["500 mg", "750 mg", "1000 mg"],
    therapeuticArea: "diabetes-metabolic",
    pharmacologicalClass: "Biguanide",
    summary: "Hydrophilic matrix tablets designed for once-daily dosing presentations.",
    description: [
      "Glycora XR is a prolonged-release tablet of metformin hydrochloride based on a hydrophilic hypromellose matrix. On contact with aqueous media the polymer hydrates to form a gel layer that controls drug release by diffusion and erosion.",
      "Release is characterised by a multi-point dissolution specification. Because metformin is highly water soluble and the dose is high, the formulation balances polymer level and tablet hardness to achieve consistent release and acceptable tablet size.",
    ],
    composition: "Each prolonged-release tablet contains metformin hydrochloride 500 mg, 750 mg or 1000 mg.",
    packaging: [
      "Alu–PVC blister of 10 tablets; 10 blisters per carton",
      "HDPE bottle of 60 tablets with induction seal and desiccant",
    ],
    storage: "Store below 30°C.",
    shelfLife: "36 months (illustrative)",
    packStyle: "bottle",
  },
  {
    slug: "respivon",
    code: "NCP-TB-118",
    brand: "Respivon",
    generic: "Montelukast Sodium Tablets",
    category: "tablets",
    dosageForm: "Film-coated tablet",
    strengths: ["10 mg (film-coated)", "4 mg (chewable)", "5 mg (chewable)"],
    therapeuticArea: "respiratory",
    pharmacologicalClass: "Leukotriene receptor antagonist",
    summary: "Montelukast tablets processed under humidity and light control.",
    description: [
      "Respivon is available as a 10 mg film-coated tablet and as 4 mg and 5 mg chewable tablets of montelukast sodium. The active ingredient is hygroscopic and sensitive to light and oxidation, so dispensing and compression take place under controlled humidity and low-UV lighting.",
      "The film coat and Alu–Alu packaging provide additional protection. Chewable strengths use a mannitol-based, cherry-flavoured matrix.",
    ],
    composition: "Each tablet contains montelukast sodium equivalent to montelukast 10 mg, 5 mg or 4 mg.",
    packaging: ["Cold-form Alu–Alu blister of 10 tablets; 3 blisters per carton"],
    storage: "Store below 30°C. Protect from light and moisture.",
    shelfLife: "24 months (illustrative)",
    packStyle: "carton",
  },
  {
    slug: "pantozen",
    code: "NCP-TB-121",
    brand: "Pantozen",
    generic: "Pantoprazole Sodium Gastro-resistant Tablets",
    category: "tablets",
    dosageForm: "Gastro-resistant tablet",
    strengths: ["20 mg", "40 mg"],
    therapeuticArea: "gastrointestinal",
    pharmacologicalClass: "Proton pump inhibitor",
    summary: "Enteric-coated pantoprazole tablets with a protective seal coat.",
    description: [
      "Pantozen is a gastro-resistant tablet of pantoprazole sodium sesquihydrate. Pantoprazole is acid-labile, so the tablet core is protected by a seal coat followed by a methacrylic acid copolymer enteric coat.",
      "Gastro-resistance is verified with a two-stage dissolution test: an acid stage in 0.1 N hydrochloric acid followed by a buffer stage at pH 6.8.",
    ],
    composition: "Each gastro-resistant tablet contains pantoprazole sodium sesquihydrate equivalent to pantoprazole 20 mg or 40 mg.",
    packaging: ["Alu–Alu blister of 10 or 15 tablets; 1, 3 or 10 blisters per carton"],
    storage: "Store below 30°C. Protect from moisture.",
    shelfLife: "24 months (illustrative)",
    packStyle: "carton",
  },

  // ───────────── Capsules ─────────────
  {
    slug: "gastrovia",
    code: "NCP-CP-201",
    brand: "Gastrovia",
    generic: "Omeprazole Gastro-resistant Capsules",
    category: "capsules",
    dosageForm: "Gastro-resistant hard capsule",
    strengths: ["20 mg", "40 mg"],
    therapeuticArea: "gastrointestinal",
    pharmacologicalClass: "Proton pump inhibitor",
    summary: "Hard capsules filled with enteric-coated omeprazole pellets.",
    description: [
      "Gastrovia contains omeprazole drug-layered onto inert sugar spheres, followed by a sub-coat and a methacrylic acid copolymer enteric coat applied by fluid-bed (Wurster) coating.",
      "The multiparticulate design distributes the dose across many coated pellets. The pellets are filled into hard gelatin capsules, and gastro-resistance is verified by two-stage dissolution testing.",
    ],
    composition: "Each hard capsule contains gastro-resistant pellets equivalent to omeprazole 20 mg or 40 mg.",
    packaging: [
      "Alu–Alu blister of 10 capsules; 3 or 10 blisters per carton",
      "HDPE bottle of 30 capsules with desiccant canister",
    ],
    storage: "Store below 25°C. Protect from moisture.",
    shelfLife: "24 months (illustrative)",
    packStyle: "carton",
  },
  {
    slug: "neurovia",
    code: "NCP-CP-207",
    brand: "Neurovia",
    generic: "Duloxetine Gastro-resistant Capsules",
    category: "capsules",
    dosageForm: "Gastro-resistant hard capsule",
    strengths: ["20 mg", "30 mg", "60 mg"],
    therapeuticArea: "neurological",
    pharmacologicalClass: "Serotonin–noradrenaline reuptake inhibitor",
    summary: "Duloxetine pellets with an enteric polymer layer for acid protection.",
    description: [
      "Neurovia is a gastro-resistant capsule of duloxetine hydrochloride. Duloxetine degrades in acidic conditions, so drug-layered pellets are protected by a separating layer and an enteric coat of hypromellose acetate succinate.",
      "The separating layer prevents interaction between the active ingredient and the enteric polymer, a known compatibility consideration for this molecule.",
    ],
    composition: "Each hard capsule contains duloxetine hydrochloride equivalent to duloxetine 20 mg, 30 mg or 60 mg.",
    packaging: ["Alu–PVC/PVDC blister of 7 or 14 capsules; 2 or 4 blisters per carton"],
    storage: "Store below 30°C. Protect from moisture.",
    shelfLife: "24 months (illustrative)",
    packStyle: "carton",
  },
  {
    slug: "dermazole",
    code: "NCP-CP-212",
    brand: "Dermazole",
    generic: "Itraconazole Capsules",
    category: "capsules",
    dosageForm: "Hard capsule (pellets)",
    strengths: ["100 mg", "200 mg"],
    therapeuticArea: "dermatology",
    pharmacologicalClass: "Triazole antifungal",
    summary: "Solid-dispersion pellets designed to improve the dissolution of a poorly soluble API.",
    description: [
      "Itraconazole is practically insoluble in water and is classified as a BCS Class II compound. In Dermazole, an amorphous solid dispersion of itraconazole and hypromellose is spray-layered onto inert spheres to improve the dissolution rate.",
      "Physical stability of the amorphous form is monitored through stability studies using X-ray powder diffraction and dissolution trending.",
    ],
    composition: "Each hard capsule contains itraconazole 100 mg or 200 mg as solid-dispersion pellets.",
    packaging: ["Alu–PVC/PVDC blister of 4 or 10 capsules; 1 or 3 blisters per carton"],
    storage: "Store below 30°C. Protect from light and moisture.",
    shelfLife: "24 months (illustrative)",
    packStyle: "carton",
  },

  // ───────────── Oral liquids ─────────────
  {
    slug: "novacalm",
    code: "NCP-OL-301",
    brand: "Novacalm",
    generic: "Cetirizine Hydrochloride Oral Solution",
    category: "oral-liquids",
    dosageForm: "Oral solution",
    strengths: ["5 mg/5 mL"],
    therapeuticArea: "respiratory",
    pharmacologicalClass: "Second-generation H1 antihistamine",
    summary: "Clear, sugar-free oral solution supplied with a calibrated measuring cup.",
    description: [
      "Novacalm is a clear, colourless, sugar-free oral solution of cetirizine hydrochloride in a glycerol and sorbitol base. The pH is controlled with a buffer system to support chemical stability, and the preservative system is chosen to meet antimicrobial effectiveness criteria.",
      "The solution is filled into amber PET bottles with a child-resistant closure and supplied with a 5 mL measuring cup.",
    ],
    composition: "Each 5 mL contains cetirizine hydrochloride 5 mg.",
    packaging: ["Amber PET bottle of 60 mL or 100 mL with child-resistant cap and 5 mL measuring cup"],
    storage: "Store below 30°C. Do not freeze.",
    shelfLife: "24 months unopened; 3 months after first opening (illustrative)",
    packStyle: "bottle",
  },
  {
    slug: "bronchova",
    code: "NCP-OL-305",
    brand: "Bronchova",
    generic: "Ambroxol Hydrochloride Syrup",
    category: "oral-liquids",
    dosageForm: "Syrup",
    strengths: ["15 mg/5 mL", "30 mg/5 mL"],
    therapeuticArea: "respiratory",
    pharmacologicalClass: "Mucolytic",
    summary: "Flavoured syrup of ambroxol hydrochloride with a controlled-viscosity base.",
    description: [
      "Bronchova is a flavoured syrup of ambroxol hydrochloride. Viscosity is controlled with a cellulose-based thickener to give consistent pourability and dosing accuracy across the shelf life.",
      "Manufacture uses a closed vessel system with in-line filtration, and fill volume is verified gravimetrically during filling.",
    ],
    composition: "Each 5 mL contains ambroxol hydrochloride 15 mg or 30 mg.",
    packaging: ["Amber PET bottle of 100 mL with tamper-evident cap and measuring cup"],
    storage: "Store below 30°C. Protect from light.",
    shelfLife: "24 months unopened (illustrative)",
    packStyle: "bottle",
  },
  {
    slug: "lactovia",
    code: "NCP-OL-311",
    brand: "Lactovia",
    generic: "Lactulose Oral Solution",
    category: "oral-liquids",
    dosageForm: "Oral solution",
    strengths: ["10 g/15 mL"],
    therapeuticArea: "gastrointestinal",
    pharmacologicalClass: "Osmotic laxative",
    summary: "Viscous lactulose oral solution in multiple pack sizes.",
    description: [
      "Lactovia is a clear, viscous oral solution of lactulose. Lactulose concentrate is sourced from qualified suppliers, and the related sugars (galactose, lactose, epilactose and tagatose) are controlled to defined limits.",
      "Because of its high viscosity, the solution is filled on volumetric piston fillers with heated product lines.",
    ],
    composition: "Each 15 mL contains lactulose 10 g.",
    packaging: ["HDPE bottle of 100 mL, 200 mL or 450 mL with measuring cup"],
    storage: "Store below 25°C. Do not refrigerate.",
    shelfLife: "36 months unopened (illustrative)",
    packStyle: "bottle",
  },

  // ───────────── Injectables (illustrative) ─────────────
  {
    slug: "nauzora",
    code: "NCP-IN-401",
    brand: "Nauzora",
    generic: "Ondansetron Injection",
    category: "injectables",
    dosageForm: "Solution for injection",
    strengths: ["2 mg/mL (2 mL)", "2 mg/mL (4 mL)"],
    therapeuticArea: "gastrointestinal",
    pharmacologicalClass: "5-HT3 receptor antagonist",
    summary: "Illustrative aqueous injection in Type I glass ampoules.",
    description: [
      "Nauzora is presented as an illustrative sterile product: an isotonic aqueous solution of ondansetron hydrochloride dihydrate in Type I glass ampoules, terminally sterilised by moist heat.",
      "Sterility assurance would rely on validated sterilisation cycles, container closure integrity testing, and sterility and bacterial endotoxin testing.",
    ],
    composition: "Each mL contains ondansetron hydrochloride dihydrate equivalent to ondansetron 2 mg.",
    packaging: ["Type I clear glass ampoule of 2 mL or 4 mL; 5 ampoules per tray carton"],
    storage: "Store below 30°C. Protect from light. Do not freeze.",
    shelfLife: "36 months (illustrative)",
    packStyle: "vial",
  },
  {
    slug: "pantozen-iv",
    code: "NCP-IN-406",
    brand: "Pantozen IV",
    generic: "Pantoprazole Sodium for Injection",
    category: "injectables",
    dosageForm: "Powder for solution for injection",
    strengths: ["40 mg/vial"],
    therapeuticArea: "gastrointestinal",
    pharmacologicalClass: "Proton pump inhibitor",
    summary: "Illustrative lyophilised powder in Type I glass vials.",
    description: [
      "Pantozen IV is an illustrative lyophilised presentation of pantoprazole sodium. The solution is aseptically filtered, filled into Type I tubular glass vials and freeze-dried, then sealed with bromobutyl stoppers and aluminium flip-off seals.",
      "Lyophilisation cycle development would focus on the collapse temperature of the formulation, residual moisture and reconstitution time.",
    ],
    composition: "Each vial contains pantoprazole sodium sesquihydrate equivalent to pantoprazole 40 mg.",
    packaging: ["Type I glass vial with bromobutyl stopper and flip-off seal; 1 vial per carton"],
    storage: "Store below 25°C. Keep the vial in the outer carton to protect from light.",
    shelfLife: "24 months (illustrative)",
    packStyle: "vial",
  },
  {
    slug: "cobanova",
    code: "NCP-IN-410",
    brand: "Cobanova",
    generic: "Methylcobalamin Injection",
    category: "injectables",
    dosageForm: "Solution for injection",
    strengths: ["500 mcg/mL", "1500 mcg/mL"],
    therapeuticArea: "neurological",
    pharmacologicalClass: "Vitamin B12 analogue",
    summary: "Illustrative light-protected injection in amber ampoules.",
    description: [
      "Cobanova is an illustrative aqueous injection of methylcobalamin. Methylcobalamin is highly sensitive to light, so compounding and filling take place under low-light conditions and the product is filled into amber Type I glass ampoules.",
      "Photostability is assessed according to ICH Q1B principles to confirm the protective function of the primary pack.",
    ],
    composition: "Each mL contains methylcobalamin 500 mcg or 1500 mcg.",
    packaging: ["Amber Type I glass ampoule of 1 mL or 2 mL; 5 ampoules per carton"],
    storage: "Store below 25°C. Protect from light.",
    shelfLife: "24 months (illustrative)",
    packStyle: "vial",
  },

  // ───────────── Topicals ─────────────
  {
    slug: "dermacure",
    code: "NCP-TP-501",
    brand: "Dermacure",
    generic: "Clobetasol Propionate Cream",
    category: "topicals",
    dosageForm: "Cream",
    strengths: ["0.05% w/w"],
    therapeuticArea: "dermatology",
    pharmacologicalClass: "Topical corticosteroid",
    summary: "Oil-in-water cream with controlled globule size and rheology.",
    description: [
      "Dermacure is an oil-in-water cream of clobetasol propionate. The active ingredient is dissolved in the oil phase before emulsification under controlled shear and temperature, which supports uniform drug distribution at a low concentration.",
      "Rheology, globule size and assay uniformity across the tube (top, middle and bottom) are monitored during stability studies.",
    ],
    composition: "Each gram contains clobetasol propionate 0.5 mg (0.05% w/w).",
    packaging: ["Laminated tube of 15 g or 30 g with tamper-evident seal; 1 tube per carton"],
    storage: "Store below 25°C. Do not freeze.",
    shelfLife: "24 months (illustrative)",
    packStyle: "tube",
  },
  {
    slug: "mupicure",
    code: "NCP-TP-506",
    brand: "Mupicure",
    generic: "Mupirocin Ointment",
    category: "topicals",
    dosageForm: "Ointment",
    strengths: ["2% w/w"],
    therapeuticArea: "dermatology",
    pharmacologicalClass: "Topical antibacterial",
    summary: "Water-miscible ointment in a polyethylene glycol base.",
    description: [
      "Mupicure is an ointment of mupirocin in a water-miscible polyethylene glycol base. The base is prepared by melting and controlled cooling to give a consistent, smooth texture without crystallisation.",
      "The ointment is filled into aluminium tubes with an internal lacquer, and content uniformity is tested across tube sections.",
    ],
    composition: "Each gram contains mupirocin 20 mg (2% w/w).",
    packaging: ["Aluminium tube of 5 g or 15 g; 1 tube per carton"],
    storage: "Store below 25°C.",
    shelfLife: "24 months (illustrative)",
    packStyle: "tube",
  },
  {
    slug: "ketoderm",
    code: "NCP-TP-512",
    brand: "Ketoderm",
    generic: "Ketoconazole Cream",
    category: "topicals",
    dosageForm: "Cream",
    strengths: ["2% w/w"],
    therapeuticArea: "dermatology",
    pharmacologicalClass: "Imidazole antifungal",
    summary: "Ketoconazole cream with an antioxidant system for oxidative stability.",
    description: [
      "Ketoderm is a ketoconazole cream in an oil-in-water base. An antioxidant is included to limit oxidative degradation, and the pH is buffered to support stability of both the active ingredient and the emulsion.",
      "The product is filled into laminated tubes on an automatic tube-filling and sealing machine with in-line weight checks.",
    ],
    composition: "Each gram contains ketoconazole 20 mg (2% w/w).",
    packaging: ["Laminated tube of 15 g or 30 g; 1 tube per carton"],
    storage: "Store below 30°C. Do not freeze.",
    shelfLife: "24 months (illustrative)",
    packStyle: "tube",
  },

  // ───────────── Nutraceuticals ─────────────
  {
    slug: "vitacore-d3",
    code: "NCP-NU-601",
    brand: "Vitacore D3",
    generic: "Cholecalciferol Soft Gelatin Capsules",
    category: "nutraceuticals",
    dosageForm: "Soft gelatin capsule",
    strengths: ["1,000 IU", "60,000 IU"],
    therapeuticArea: "nutrition-wellness",
    pharmacologicalClass: "Vitamin D3",
    summary: "Oil-based vitamin D3 softgels with antioxidant protection.",
    description: [
      "Vitacore D3 contains cholecalciferol dissolved in a medium-chain triglyceride oil with an antioxidant, encapsulated in soft gelatin shells.",
      "Because cholecalciferol is sensitive to oxygen, light and heat, the fill is prepared under a nitrogen blanket and the capsules are packed in opaque blisters or bottles.",
    ],
    composition: "Each soft gelatin capsule contains cholecalciferol 1,000 IU (25 mcg) or 60,000 IU (1.5 mg).",
    packaging: [
      "Opaque Alu–PVC/PVDC blister of 4 capsules (60,000 IU)",
      "HDPE bottle of 60 capsules (1,000 IU)",
    ],
    storage: "Store below 25°C. Protect from light and moisture.",
    shelfLife: "24 months (illustrative)",
    packStyle: "softgel",
  },
  {
    slug: "ferronova",
    code: "NCP-NU-605",
    brand: "Ferronova",
    generic: "Ferrous Bisglycinate, Folic Acid & Methylcobalamin Tablets",
    category: "nutraceuticals",
    dosageForm: "Film-coated tablet",
    strengths: ["Elemental iron 30 mg + folic acid 400 mcg + methylcobalamin 500 mcg"],
    therapeuticArea: "nutrition-wellness",
    pharmacologicalClass: "Mineral and vitamin combination",
    summary: "Combination tablet using a chelated iron source.",
    description: [
      "Ferronova combines ferrous bisglycinate, an amino-acid chelated iron source, with folic acid and methylcobalamin in a film-coated tablet.",
      "The low-dose vitamins are pre-blended geometrically to achieve content uniformity, and an opaque film coat protects the light-sensitive methylcobalamin.",
    ],
    composition:
      "Each film-coated tablet contains ferrous bisglycinate equivalent to elemental iron 30 mg, folic acid 400 mcg and methylcobalamin 500 mcg.",
    packaging: ["Alu–PVC/PVDC blister of 10 tablets; 3 blisters per carton"],
    storage: "Store below 30°C. Protect from light and moisture.",
    shelfLife: "24 months (illustrative)",
    packStyle: "carton",
  },
  {
    slug: "omegacore",
    code: "NCP-NU-610",
    brand: "Omegacore",
    generic: "Omega-3 Fatty Acid (EPA/DHA) Soft Gelatin Capsules",
    category: "nutraceuticals",
    dosageForm: "Soft gelatin capsule",
    strengths: ["1000 mg fish oil (EPA 180 mg / DHA 120 mg)"],
    therapeuticArea: "nutrition-wellness",
    pharmacologicalClass: "Omega-3 fatty acids",
    summary: "Refined fish-oil softgels with oxidation markers controlled.",
    description: [
      "Omegacore contains refined fish oil standardised for EPA and DHA content, encapsulated in soft gelatin capsules.",
      "Oxidation is controlled through peroxide value, anisidine value and TOTOX specifications for the incoming oil and the finished product, with mixed tocopherols added as antioxidants.",
    ],
    composition: "Each soft gelatin capsule contains fish oil 1000 mg providing EPA 180 mg and DHA 120 mg.",
    packaging: ["HDPE bottle of 60 capsules", "Alu–PVC/PVDC blister of 10 capsules; 3 blisters per carton"],
    storage: "Store below 25°C. Protect from heat and light.",
    shelfLife: "24 months (illustrative)",
    packStyle: "softgel",
  },

  // ───────────── Intermediates ─────────────
  {
    slug: "ats-8-intermediate",
    code: "NCI-ATS-08",
    brand: "NovaCure ATS-8",
    generic: "tert-Butyl (4R,6R)-6-(cyanomethyl)-2,2-dimethyl-1,3-dioxane-4-acetate",
    category: "intermediates",
    dosageForm: "Crystalline powder",
    strengths: ["Purity NLT 99.0% (HPLC)"],
    therapeuticArea: "cardiovascular",
    pharmacologicalClass: "Side-chain intermediate for atorvastatin calcium",
    summary: "Chiral side-chain intermediate for atorvastatin synthesis.",
    description: [
      "NovaCure ATS-8 is a chiral side-chain intermediate used in the synthesis of atorvastatin calcium. It is supplied to API manufacturers with a defined purity specification and control of stereoisomeric impurities.",
      "Each batch is supplied with a certificate of analysis covering identification, assay, related substances, diastereomeric purity, loss on drying and residual solvents.",
    ],
    composition: "Single chemical entity. Appearance: white to off-white crystalline powder.",
    packaging: ["25 kg HDPE drum with double LDPE liner", "5 kg sample pack on request"],
    storage: "Store below 25°C in tightly closed containers. Protect from moisture.",
    shelfLife: "Retest period 24 months (illustrative)",
    packStyle: "drum",
  },
  {
    slug: "montelukast-diol",
    code: "NCI-MTK-04",
    brand: "NovaCure MTK-Diol",
    generic: "Montelukast Diol Intermediate",
    category: "intermediates",
    dosageForm: "Crystalline powder",
    strengths: ["Purity NLT 98.5% (HPLC)"],
    therapeuticArea: "respiratory",
    pharmacologicalClass: "Key intermediate for montelukast sodium",
    summary: "Diol intermediate for montelukast sodium API manufacture.",
    description: [
      "This intermediate, 2-[2-[3(S)-[3-[2-(7-chloro-2-quinolinyl)ethenyl]phenyl]-3-hydroxypropyl]phenyl]-2-propanol, is a key intermediate in montelukast sodium synthesis.",
      "Chiral purity and the related E/Z isomer content are controlled because they carry through to the API impurity profile. The material is light-sensitive and is packed in light-resistant liners.",
    ],
    composition: "Single chemical entity. Appearance: pale yellow crystalline powder.",
    packaging: ["25 kg HDPE drum with black LDPE inner liner", "1 kg sample pack on request"],
    storage: "Store below 25°C. Protect from light and moisture.",
    shelfLife: "Retest period 18 months (illustrative)",
    packStyle: "drum",
  },
  {
    slug: "pantoprazole-sulfide",
    code: "NCI-PNT-02",
    brand: "NovaCure PNT-Sulfide",
    generic: "Pantoprazole Sulfide Intermediate",
    category: "intermediates",
    dosageForm: "Powder",
    strengths: ["Purity NLT 99.0% (HPLC)"],
    therapeuticArea: "gastrointestinal",
    pharmacologicalClass: "Penultimate intermediate for pantoprazole sodium",
    summary: "Thioether intermediate oxidised to pantoprazole in API manufacture.",
    description: [
      "Pantoprazole sulfide, 5-(difluoromethoxy)-2-[[(3,4-dimethoxy-2-pyridinyl)methyl]thio]-1H-benzimidazole, is the penultimate intermediate that is oxidised to form pantoprazole.",
      "Control of over-oxidation precursors and related benzimidazole impurities supports downstream control of sulfone and N-oxide impurities in the API.",
    ],
    composition: "Single chemical entity. Appearance: off-white to light brown powder.",
    packaging: ["25 kg fibre drum with double LDPE liner"],
    storage: "Store below 25°C in tightly closed containers.",
    shelfLife: "Retest period 24 months (illustrative)",
    packStyle: "drum",
  },
];

// ───────────── Helpers ─────────────

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const getCategory = (slug: string) => productCategories.find((c) => c.slug === slug);

export const getTherapeuticArea = (slug: string) => therapeuticAreas.find((t) => t.slug === slug);

export const productsInCategory = (slug: CategorySlug) => products.filter((p) => p.category === slug);

export const dosageForms = Array.from(new Set(products.map((p) => p.dosageForm))).sort();

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameArea = products.filter(
    (p) => p.slug !== product.slug && p.therapeuticArea === product.therapeuticArea,
  );
  const sameCategory = products.filter(
    (p) => p.slug !== product.slug && p.category === product.category && !sameArea.includes(p),
  );
  return [...sameArea, ...sameCategory].slice(0, limit);
}

export interface ProductDocument {
  name: string;
  description: string;
  availability: "download" | "request";
}

export function getProductDocuments(product: Product): ProductDocument[] {
  const datasheet: ProductDocument = {
    name: "Product Datasheet",
    description: "Technical summary: identification, composition, packaging and storage.",
    availability: "download",
  };
  if (product.category === "intermediates") {
    return [
      datasheet,
      { name: "Specimen Certificate of Analysis", description: "Example batch test results against specification.", availability: "request" },
      { name: "Safety Data Sheet", description: "Handling, hazard and transport information.", availability: "request" },
      { name: "Route of Synthesis Summary", description: "Overview of the synthetic route and impurity origins.", availability: "request" },
    ];
  }
  return [
    datasheet,
    { name: "Specimen Certificate of Analysis", description: "Example finished-product test results against specification.", availability: "request" },
    { name: "Stability Data Summary", description: "Summary of long-term and accelerated stability data.", availability: "request" },
    { name: "Packaging Specification", description: "Primary and secondary packaging component details.", availability: "request" },
  ];
}

export const datasheetHref = (slug: string) => `/datasheets/${slug}.pdf`;
export const enquiryHref = (slug: string) => `/contact?product=${slug}#enquiry`;
