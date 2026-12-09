/**
 * Fictional leadership and scientific team for the NovaCure Pharma demonstration.
 * These people do not exist. Any resemblance to real persons is coincidental.
 *
 * To use real photography, add an `image` path (e.g. "/images/people/ananya-mehta.webp").
 * Until then the Portrait component renders a monogram portrait card.
 */

export interface Person {
  slug: string;
  name: string;
  role: string;
  nationality: "Indian" | "American" | "British";
  location: string;
  group: "leadership" | "research";
  image?: string;
  summary: string;
  bio: string[];
  expertise: string[];
  responsibilities: string[];
  education: string;
}

export const leadership: Person[] = [
  {
    slug: "ananya-mehta",
    name: "Dr. Ananya Mehta",
    role: "Chairperson & Chief Executive Officer",
    nationality: "Indian",
    location: "Ahmedabad, India",
    group: "leadership",
    summary:
      "Founder of NovaCure. Leads corporate strategy, partnerships and the long-term scientific direction of the organisation.",
    bio: [
      "Dr. Ananya Mehta founded NovaCure Pharma in 2008 after more than a decade in formulation development and technology transfer roles within the Indian generics industry. She has guided the company from a single development laboratory to an integrated development and manufacturing organisation with partners in over twenty-five markets.",
      "Ananya is known for insisting that every product decision is supported by documented science, a principle that continues to shape NovaCure's development and quality culture.",
    ],
    expertise: ["Corporate strategy", "Formulation science", "Technology transfer", "International partnerships"],
    responsibilities: [
      "Overall corporate strategy and governance",
      "Board relations and long-term investment planning",
      "Strategic partnerships and co-development agreements",
    ],
    education: "PhD, Pharmaceutics · M.Pharm, Pharmaceutical Technology",
  },
  {
    slug: "emily-carter",
    name: "Dr. Emily Carter",
    role: "Chief Scientific Officer",
    nationality: "American",
    location: "Boston, United States",
    group: "leadership",
    summary:
      "Leads NovaCure's scientific strategy across formulation research, drug delivery platforms and analytical science.",
    bio: [
      "Dr. Emily Carter joined NovaCure in 2019 from a contract development organisation in the United States, where she led oral drug delivery programmes for modified-release and poorly soluble compounds.",
      "As Chief Scientific Officer she sets the research agenda across the Hyderabad R&D Centre and the Boston collaboration office, with a particular focus on biopharmaceutics, dissolution science and solubility-enhancement platforms.",
    ],
    expertise: ["Oral drug delivery", "Biopharmaceutics", "Solubility enhancement", "Scientific portfolio strategy"],
    responsibilities: [
      "Research strategy and platform technology roadmap",
      "Scientific governance of development programmes",
      "Academic and industry research collaborations",
    ],
    education: "PhD, Pharmaceutical Sciences · BS, Chemical Engineering",
  },
  {
    slug: "priya-shah",
    name: "Dr. Priya Shah",
    role: "Chief Operating Officer",
    nationality: "Indian",
    location: "Ahmedabad, India",
    group: "leadership",
    summary:
      "Oversees manufacturing operations, supply chain, engineering and site performance across all Indian facilities.",
    bio: [
      "Dr. Priya Shah has led NovaCure's operations since 2016. She previously held manufacturing and supply chain leadership roles at a large multinational generics manufacturer, where she managed oral solid dosage operations across multiple sites.",
      "Priya introduced NovaCure's operational excellence programme, which links production planning, equipment reliability and right-first-time batch performance into a single set of site metrics.",
    ],
    expertise: ["Pharmaceutical operations", "Supply chain planning", "Operational excellence", "Capacity planning"],
    responsibilities: [
      "Manufacturing, engineering and site operations",
      "Supply chain, procurement and distribution planning",
      "Health, safety and environment",
    ],
    education: "PhD, Industrial Pharmacy · MBA, Operations Management",
  },
  {
    slug: "charlotte-bennett",
    name: "Dr. Charlotte Bennett",
    role: "Chief Quality & Regulatory Affairs Officer",
    nationality: "British",
    location: "London, United Kingdom",
    group: "leadership",
    summary:
      "Responsible for the pharmaceutical quality system, quality assurance, quality control and regulatory documentation.",
    bio: [
      "Dr. Charlotte Bennett brings more than twenty years of experience in pharmaceutical quality assurance and regulatory affairs, including senior roles supporting regulatory submissions and quality systems for products supplied to the United Kingdom and Europe.",
      "At NovaCure she leads the quality organisation across all sites, including deviation management, CAPA, change control, supplier qualification and the preparation of technical documentation for partners.",
    ],
    expertise: ["Pharmaceutical quality systems", "Regulatory documentation", "Quality risk management", "Audit readiness"],
    responsibilities: [
      "Pharmaceutical quality system and batch release governance",
      "Regulatory documentation strategy",
      "Supplier and partner quality agreements",
    ],
    education: "PhD, Analytical Chemistry · MSc, Pharmaceutical Quality Management",
  },
  {
    slug: "riya-desai",
    name: "Dr. Riya Desai",
    role: "Vice President, Research & Development",
    nationality: "Indian",
    location: "Hyderabad, India",
    group: "leadership",
    summary:
      "Heads the Hyderabad R&D Centre, leading formulation, analytical and process development teams.",
    bio: [
      "Dr. Riya Desai leads more than one hundred scientists at the Hyderabad R&D Centre. She joined NovaCure in 2012 as a formulation scientist and has since led the development of many of the company's modified-release and gastro-resistant products.",
      "Riya champions Quality by Design in development, using risk assessment and designed experiments to define robust formulation and process ranges before scale-up.",
    ],
    expertise: ["Modified-release formulations", "Quality by Design", "Pellet technology", "Scale-up"],
    responsibilities: [
      "Formulation, analytical and process development",
      "Development pipeline delivery and prioritisation",
      "Technology transfer to manufacturing",
    ],
    education: "PhD, Pharmaceutics · M.Pharm, Industrial Pharmacy",
  },
  {
    slug: "olivia-mitchell",
    name: "Dr. Olivia Mitchell",
    role: "Vice President, Global Business Development",
    nationality: "British",
    location: "London, United Kingdom",
    group: "leadership",
    summary:
      "Leads licensing, distribution partnerships and co-development agreements across international markets.",
    bio: [
      "Dr. Olivia Mitchell trained as a pharmacologist before moving into pharmaceutical business development, where she has spent fifteen years building licensing and supply partnerships across Europe, Africa and Asia.",
      "She leads NovaCure's partnering teams in London and Boston, working closely with R&D and Quality so that partners receive complete technical and documentation packages.",
    ],
    expertise: ["Licensing and partnering", "Market access strategy", "Distribution partnerships", "Pharmacology"],
    responsibilities: [
      "Global partnering and licensing strategy",
      "Distribution and supply agreements",
      "Partner relationship management",
    ],
    education: "PhD, Pharmacology · MBA, International Business",
  },
  {
    slug: "james-anderson",
    name: "James Anderson",
    role: "Chief Financial Officer",
    nationality: "American",
    location: "Boston, United States",
    group: "leadership",
    summary:
      "Responsible for finance, investor relations, capital allocation and corporate risk.",
    bio: [
      "James Anderson joined NovaCure in 2021 after a career in healthcare finance, including senior roles in life-sciences corporate finance and capital planning.",
      "He oversees financial planning, capital investment in facilities and research, and the company's governance and risk framework.",
    ],
    expertise: ["Corporate finance", "Capital planning", "Investor relations", "Risk management"],
    responsibilities: [
      "Financial planning and reporting",
      "Capital investment and facility funding",
      "Corporate governance and risk",
    ],
    education: "MBA, Finance · BA, Economics · Chartered Financial Analyst",
  },
  {
    slug: "aarav-patel",
    name: "Dr. Aarav Patel",
    role: "Director, Pharmaceutical Manufacturing",
    nationality: "Indian",
    location: "Vadodara, India",
    group: "leadership",
    summary:
      "Leads the Vadodara formulation manufacturing facility, covering production, packaging and engineering.",
    bio: [
      "Dr. Aarav Patel has led manufacturing at Vadodara since its commissioning in 2014. He began his career in production and validation roles for oral solid dosage forms and has deep experience in granulation, compression and coating processes.",
      "Aarav oversees process validation, equipment qualification and continuous improvement across the site's oral solid, oral liquid and topical production blocks.",
    ],
    expertise: ["Oral solid dosage manufacturing", "Process validation", "Equipment qualification", "Lean manufacturing"],
    responsibilities: [
      "Production, packaging and site engineering",
      "Process validation and equipment qualification",
      "Manufacturing performance and continuous improvement",
    ],
    education: "PhD, Pharmaceutical Engineering · B.Pharm",
  },
];

export const researchTeam: Person[] = [
  {
    slug: "kavya-iyer",
    name: "Dr. Kavya Iyer",
    role: "Head, Formulation Research",
    nationality: "Indian",
    location: "Hyderabad, India",
    group: "research",
    summary:
      "Leads oral solid and oral liquid formulation programmes, from prototype design to scale-up readiness.",
    bio: [
      "Dr. Kavya Iyer specialises in immediate-release and gastro-resistant oral solid dosage forms. Her team designs prototype formulations, defines critical material attributes and runs the designed experiments that establish formulation ranges.",
    ],
    expertise: ["Oral solid dosage design", "Enteric coating", "Design of experiments"],
    responsibilities: ["Formulation prototype design", "Excipient selection", "Scale-up readiness reviews"],
    education: "PhD, Pharmaceutics",
  },
  {
    slug: "sarah-whitfield",
    name: "Dr. Sarah Whitfield",
    role: "Head, Analytical Development",
    nationality: "British",
    location: "Hyderabad, India",
    group: "research",
    summary:
      "Leads analytical method development and validation, including stability-indicating chromatographic methods.",
    bio: [
      "Dr. Sarah Whitfield relocated from the United Kingdom to lead NovaCure's analytical development group. She focuses on stability-indicating HPLC methods, impurity profiling and dissolution method development.",
    ],
    expertise: ["HPLC / UPLC method development", "Impurity profiling", "Method validation"],
    responsibilities: ["Analytical method development", "Method validation and transfer", "Specification setting support"],
    education: "PhD, Analytical Chemistry",
  },
  {
    slug: "meera-nair",
    name: "Dr. Meera Nair",
    role: "Principal Scientist, Drug Delivery",
    nationality: "Indian",
    location: "Hyderabad, India",
    group: "research",
    summary:
      "Develops modified-release, orally disintegrating and taste-masked delivery platforms.",
    bio: [
      "Dr. Meera Nair works on drug delivery platforms, including hydrophilic matrix systems, multiparticulate pellets and orally disintegrating tablets. She leads NovaCure's taste-masking research for paediatric-friendly formats.",
    ],
    expertise: ["Modified-release systems", "Multiparticulates", "Taste masking"],
    responsibilities: ["Drug delivery platform research", "Release-profile design", "Patient-centric dosage forms"],
    education: "PhD, Pharmaceutical Technology",
  },
  {
    slug: "rachel-morgan",
    name: "Dr. Rachel Morgan",
    role: "Lead, Stability & Compatibility Studies",
    nationality: "American",
    location: "Pune, India",
    group: "research",
    summary:
      "Designs stability programmes and drug–excipient and container compatibility studies.",
    bio: [
      "Dr. Rachel Morgan leads stability science, designing long-term, intermediate and accelerated studies and interpreting degradation trends to support shelf-life and packaging decisions.",
    ],
    expertise: ["Stability study design", "Degradation kinetics", "Container compatibility"],
    responsibilities: ["Stability protocol design", "Shelf-life data evaluation", "Packaging compatibility studies"],
    education: "PhD, Physical Chemistry",
  },
  {
    slug: "vikram-rao",
    name: "Dr. Vikram Rao",
    role: "Principal Scientist, Process Development",
    nationality: "Indian",
    location: "Hyderabad, India",
    group: "research",
    summary:
      "Leads process development, scale-up and technology transfer to the Vadodara manufacturing facility.",
    bio: [
      "Dr. Vikram Rao focuses on granulation, drying, blending and coating processes, translating laboratory processes into robust, scalable manufacturing processes with defined critical process parameters.",
    ],
    expertise: ["Process scale-up", "Granulation and coating", "Technology transfer"],
    responsibilities: ["Process development", "Critical process parameter studies", "Technology transfer packages"],
    education: "PhD, Chemical Engineering",
  },
  {
    slug: "daniel-hughes",
    name: "Dr. Daniel Hughes",
    role: "Senior Scientist, Preformulation",
    nationality: "British",
    location: "Hyderabad, India",
    group: "research",
    summary:
      "Characterises active ingredients: solubility, solid form, particle properties and excipient compatibility.",
    bio: [
      "Dr. Daniel Hughes leads preformulation characterisation, including solubility and pKa profiling, polymorph screening, particle size analysis and drug–excipient compatibility studies using thermal and spectroscopic techniques.",
    ],
    expertise: ["Solid-state characterisation", "Polymorph screening", "Compatibility studies"],
    responsibilities: ["API characterisation", "Solid-form risk assessment", "Excipient compatibility screening"],
    education: "PhD, Pharmaceutical Materials Science",
  },
];

export const allPeople = [...leadership, ...researchTeam];

export const getPerson = (slug: string) => allPeople.find((p) => p.slug === slug);
