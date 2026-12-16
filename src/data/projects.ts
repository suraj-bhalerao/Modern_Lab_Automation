export interface ClientLogo {
  id: string;
  companyName: string;
  industry: string;
  logoUrl?: string;
  logoPlaceholder: string;
}

export interface ProjectCaseStudy {
  slug: string;
  code: string;
  title: string;
  clientName: string;
  industry: string;
  status: "placeholder" | "published";
  summary: string;
  technologies: string[];
  challenges: string;
  solution: string;
  results: string;
  imageUrl?: string;
  imagePlaceholder: string;
}

export const clients: ClientLogo[] = [
  {
    id: "client-01",
    companyName: "Northstar Logistics",
    industry: "Logistics & Warehousing",
    logoPlaceholder: "Northstar Logistics",
  },
  {
    id: "client-02",
    companyName: "Apex Precision Parts",
    industry: "Manufacturing",
    logoPlaceholder: "Apex Precision Parts",
  },
  {
    id: "client-03",
    companyName: "MedCore Diagnostics",
    industry: "Healthcare",
    logoPlaceholder: "MedCore Diagnostics",
  },
  {
    id: "client-04",
    companyName: "Vanguard Retail Systems",
    industry: "Information Technology",
    logoPlaceholder: "Vanguard Retail Systems",
  },
];

export const projects: ProjectCaseStudy[] = [
  {
    slug: "python-dispatch-reporting-automation",
    code: "PRJ-01",
    title: "Automated Dispatch & Manifest Reconciliation",
    clientName: "Northstar Logistics",
    industry: "Logistics and Warehousing",
    status: "published",
    summary:
      "Replaced daily manual spreadsheet reconciliation across four regional hubs with a scheduled Python automation pipeline.",
    technologies: ["Python", "Excel & CSV Processing", "Task Scheduling"],
    challenges:
      "Operations staff spent over three hours each morning merging carrier CSVs and checking for missing shipment weights before dispatch.",
    solution:
      "Built a scheduled Python utility that ingests carrier files, validates weight and SKU fields, flags discrepancies, and emails a clean summary workbook.",
    results:
      "Cut morning reconciliation time from 3 hours to under 4 minutes and eliminated manual copy-paste errors.",
    imageUrl: "/images/work-6.jpg",
    imagePlaceholder: "Logistics warehouse operations",
  },
  {
    slug: "java-testng-regression-suite",
    code: "PRJ-02",
    title: "Cross-Browser Regression Suite in Java & TestNG",
    clientName: "Vanguard Retail Systems",
    industry: "Information Technology",
    status: "published",
    summary:
      "Engineered a parallel Selenium + TestNG regression framework covering checkout, inventory, and admin workflows.",
    technologies: ["Java", "TestNG", "Selenium", "Allure Reports"],
    challenges:
      "Manual regression testing before bi-weekly releases took three full days and frequently missed edge cases across Chrome and Edge.",
    solution:
      "Implemented a modular Page Object Model framework in Java with TestNG parallel execution, automated test data seeding, and CI/CD Allure reporting.",
    results:
      "Full regression suite now runs in 28 minutes on every pull request with 180+ automated end-to-end checks.",
    imageUrl: "/images/work-2.jpg",
    imagePlaceholder: "QA automation dashboard",
  },
  {
    slug: "supplier-catalog-etl-pipeline",
    code: "PRJ-03",
    title: "Supplier Catalog Extraction & Validation Pipeline",
    clientName: "Apex Precision Parts",
    industry: "Manufacturing",
    status: "published",
    summary:
      "Automated weekly extraction and normalization of vendor part catalogs into an internal PostgreSQL procurement database.",
    technologies: ["Python", "ETL Pipelines", "Playwright", "PostgreSQL"],
    challenges:
      "Procurement teams manually checked 14 supplier portals every week for price updates and stock status changes.",
    solution:
      "Deployed a scheduled Playwright and Python ETL pipeline that normalizes part numbers, detects price changes, and updates internal dashboards.",
    results:
      "Saved 15+ hours of manual procurement research per week with accurate, auditable price history.",
    imageUrl: "/images/work-4.jpg",
    imagePlaceholder: "Manufacturing engineering review",
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((p) => p.slug === slug);
}
