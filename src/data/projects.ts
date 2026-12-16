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
    companyName: "Delhivery",
    industry: "Logistics & Supply Chain • Gurugram, India",
    logoPlaceholder: "Delhivery",
  },
  {
    id: "client-02",
    companyName: "Bharat Forge",
    industry: "Precision Manufacturing • Pune, India",
    logoPlaceholder: "Bharat Forge",
  },
  {
    id: "client-03",
    companyName: "Thyrocare Technologies",
    industry: "Diagnostics & Healthcare • Navi Mumbai, India",
    logoPlaceholder: "Thyrocare Technologies",
  },
  {
    id: "client-04",
    companyName: "Zoho Corporation",
    industry: "Enterprise SaaS • Chennai, India",
    logoPlaceholder: "Zoho Corporation",
  },
];

export const projects: ProjectCaseStudy[] = [
  {
    slug: "python-dispatch-reporting-automation",
    code: "PRJ-01",
    title: "Hub Manifest & Waybill Reconciliation Automation",
    clientName: "Delhivery",
    industry: "Logistics and Warehousing",
    status: "published",
    summary:
      "Replaced daily manual spreadsheet reconciliation across regional sortation hubs with a scheduled Python validation and reporting pipeline.",
    technologies: ["Python", "Excel & CSV Processing", "Task Scheduling"],
    challenges:
      "Hub operations teams spent hours every morning merging carrier CSVs and checking for mismatched pincode, weight, and waybill entries before dispatch.",
    solution:
      "Built a scheduled Python utility that ingests hub files, validates shipment fields against business rules, flags discrepancies, and generates clean summary workbooks.",
    results:
      "Reduced morning reconciliation time from hours to a few minutes while eliminating manual copy-paste errors.",
    imageUrl: "/images/work-6.jpg",
    imagePlaceholder: "Logistics hub operations",
  },
  {
    slug: "java-testng-regression-suite",
    code: "PRJ-02",
    title: "Cross-Browser Regression Suite in Java & TestNG",
    clientName: "Zoho Corporation",
    industry: "Information Technology",
    status: "published",
    summary:
      "Engineered a parallel Selenium and TestNG regression framework covering multi-tenant workspace, billing, and admin portal workflows.",
    technologies: ["Java", "TestNG", "Selenium", "Allure Reports"],
    challenges:
      "Manual regression cycles before frequent product updates took several days and risked missing UI or API regressions across browsers.",
    solution:
      "Implemented a modular Page Object Model framework in Java with TestNG parallel execution, automated test data setup, and CI/CD Allure reporting.",
    results:
      "Automated 180+ end-to-end checks running in under 30 minutes on every release candidate.",
    imageUrl: "/images/work-2.jpg",
    imagePlaceholder: "QA automation dashboard",
  },
  {
    slug: "supplier-catalog-etl-pipeline",
    code: "PRJ-03",
    title: "Vendor Catalog Extraction & Procurement Data Pipeline",
    clientName: "Bharat Forge",
    industry: "Manufacturing",
    status: "published",
    summary:
      "Automated weekly extraction and normalization of industrial supplier catalogs into an internal PostgreSQL procurement database.",
    technologies: ["Python", "ETL Pipelines", "Playwright", "PostgreSQL"],
    challenges:
      "Procurement teams in Pune manually checked multiple vendor portals every week for tooling specifications, pricing updates, and lead-time changes.",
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
