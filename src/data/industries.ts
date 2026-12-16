export interface Industry {
  slug: string;
  name: string;
  code: string;
  summary: string;
  problemsSolved: string[];
  relevantCapabilities: string[];
  imageUrl?: string;
  imagePlaceholder: string;
}

export const industries: Industry[] = [
  {
    slug: "manufacturing",
    name: "Manufacturing",
    code: "IND-01",
    summary:
      "Production teams need accurate shift reporting, inventory reconciliation, and dependable internal portals tested before every release.",
    problemsSolved: [
      "Automated daily and weekly shift reporting pipelines",
      "Regression testing internal ERP and inventory web portals",
      "Syncing order, inventory, and supplier data across systems",
    ],
    relevantCapabilities: ["Python-Based Automation", "Data Engineering & Pipelines", "Web Testing & QA Automation"],
    imageUrl: "/images/work-4.jpg",
    imagePlaceholder: "Manufacturing operations",
  },
  {
    slug: "automotive",
    name: "Automotive",
    code: "IND-02",
    summary:
      "Component suppliers and service networks rely on clean traceability data, supplier catalog tracking, and automated test-log processing.",
    problemsSolved: [
      "Automated parsing and archiving of inspection and test logs",
      "Supplier part availability and catalog monitoring",
      "Automated QA suites for dealer and warranty web portals",
    ],
    relevantCapabilities: ["Python-Based Automation", "Web Scraping & Data Extraction", "Web Testing & QA Automation"],
    imageUrl: "/images/work-3.jpg",
    imagePlaceholder: "Automotive engineering",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    code: "IND-03",
    summary:
      "Clinics, labs, and administrative teams benefit from structured document extraction, reliable patient/lab portals, and clean reporting.",
    problemsSolved: [
      "Extracting structured fields from forms, invoices, and lab PDFs",
      "Cross-browser Pytest & TestNG suites for healthcare portals",
      "Consolidating operational records into validated databases",
    ],
    relevantCapabilities: ["AI & Intelligent Automation", "Web Testing & QA Automation", "Data Engineering & Pipelines"],
    imageUrl: "/images/work-5.jpg",
    imagePlaceholder: "Healthcare operations",
  },
  {
    slug: "agriculture",
    name: "Agriculture",
    code: "IND-04",
    summary:
      "Agribusinesses and supply networks need structured commodity tracking, weather/market data collection, and reliable procurement portals.",
    problemsSolved: [
      "Scheduled collection of market pricing and weather datasets",
      "Automated batch and supply-chain reporting",
      "Testing procurement and dispatch web applications",
    ],
    relevantCapabilities: ["Web Scraping & Data Extraction", "Data Engineering & Pipelines", "Python-Based Automation"],
    imageUrl: "/images/work-1.jpg",
    imagePlaceholder: "Agriculture data analytics",
  },
  {
    slug: "logistics-warehousing",
    name: "Logistics and Warehousing",
    code: "IND-05",
    summary:
      "Distribution operations rely on synchronized order data, automated manifest generation, and thoroughly tested tracking portals.",
    problemsSolved: [
      "Syncing warehouse spreadsheets and CSVs with ERP portals",
      "Automated dispatch manifest and invoice document processing",
      "End-to-end UI and API testing for shipment tracking portals",
    ],
    relevantCapabilities: ["Python-Based Automation", "Web Testing & QA Automation", "AI & Intelligent Automation"],
    imageUrl: "/images/work-6.jpg",
    imagePlaceholder: "Logistics and warehousing",
  },
  {
    slug: "energy-utilities",
    name: "Energy and Utilities",
    code: "IND-06",
    summary:
      "Utility and energy teams manage large volumes of billing, consumption, and compliance records across sites.",
    problemsSolved: [
      "Automated ingestion and validation of consumption logs",
      "Scheduled compliance and regulatory reporting pipelines",
      "Automated regression testing for customer billing portals",
    ],
    relevantCapabilities: ["Data Engineering & Pipelines", "Python-Based Automation", "Web Testing & QA Automation"],
    imageUrl: "/images/work-2.jpg",
    imagePlaceholder: "Energy and utilities analytics",
  },
  {
    slug: "infrastructure",
    name: "Infrastructure",
    code: "IND-07",
    summary:
      "Facility and project teams need centralized maintenance logs, inspection document processing, and vendor tracking.",
    problemsSolved: [
      "Consolidating maintenance schedules and inspection records",
      "Extracting structured summaries from contractor reports",
      "Automated QA checks for internal asset portals",
    ],
    relevantCapabilities: ["AI & Intelligent Automation", "Data Engineering & Pipelines", "Web Testing & QA Automation"],
    imageUrl: "/images/office-1.jpg",
    imagePlaceholder: "Infrastructure operations",
  },
  {
    slug: "industrial-equipment",
    name: "Industrial Equipment",
    code: "IND-08",
    summary:
      "Equipment distributors and service teams need accurate parts catalogs, quote automation, and dependable dealer portals.",
    problemsSolved: [
      "Keeping distributor and spare-parts catalogs synchronized",
      "Automating quote and specification sheet generation",
      "Cross-browser testing for customer service and warranty portals",
    ],
    relevantCapabilities: ["Web Scraping & Data Extraction", "Python-Based Automation", "Web Testing & QA Automation"],
    imageUrl: "/images/office-4.jpg",
    imagePlaceholder: "Industrial equipment operations",
  },
  {
    slug: "information-technology",
    name: "Information Technology",
    code: "IND-09",
    summary:
      "IT and engineering teams need fast, reliable regression suites, automated cross-system syncs, and structured data pipelines.",
    problemsSolved: [
      "Building Pytest and TestNG automation suites for CI/CD releases",
      "Automating cross-system data syncs and API integrations",
      "Scheduled data extraction, validation, and alerting services",
    ],
    relevantCapabilities: ["Web Testing & QA Automation", "Python-Based Automation", "Web Scraping & Data Extraction"],
    imageUrl: "/images/office-3.jpg",
    imagePlaceholder: "Software engineering workspace",
  },
  {
    slug: "research-development",
    name: "Research and Development",
    code: "IND-10",
    summary:
      "R&D teams need automated experiment log parsing, structured datasets, and internal tools to organize findings.",
    problemsSolved: [
      "Automating batch log parsing and CSV/Excel aggregation",
      "Structuring experimental datasets for repeatable analysis",
      "Internal knowledge search and document triage tools",
    ],
    relevantCapabilities: ["Python-Based Automation", "Data Engineering & Pipelines", "AI & Intelligent Automation"],
    imageUrl: "/images/office-2.jpg",
    imagePlaceholder: "R&D workspace",
  },
];
