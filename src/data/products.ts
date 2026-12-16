export interface Product {
  slug: string;
  code: string;
  name: string;
  category:
    | "QA & Testing Frameworks"
    | "Automation Tools"
    | "Data Utilities"
    | "Proprietary Solutions";
  status: "placeholder" | "published";
  shortDescription: string;
  fullDescription: string;
  features: string[];
  technologies: string[];
  specifications: { label: string; value: string }[];
  imageUrl?: string;
  imagePlaceholder: string;
}

export const products: Product[] = [
  {
    slug: "workflow-automation-suite",
    code: "PRD-01",
    name: "PyFlow Batch Runner",
    category: "Automation Tools",
    status: "published",
    shortDescription:
      "A lightweight Python task scheduler and file-processing utility for automating daily Excel, CSV, and API reconciliation jobs.",
    fullDescription:
      "PyFlow Batch Runner gives operations teams a dependable way to schedule Python automation scripts, validate incoming spreadsheets, and route clean outputs to databases or email alerts with full execution logs.",
    features: [
      "Automated Excel and CSV schema validation before import",
      "Cron and Windows Task Scheduler integration with retry logic",
      "Structured audit logs with instant failure notifications",
      "Simple YAML configuration for non-developers",
    ],
    technologies: ["Python", "PostgreSQL", "REST APIs"],
    specifications: [
      { label: "Deployment", value: "Windows / Linux Server" },
      { label: "Supported Formats", value: "CSV, XLSX, JSON, Parquet" },
      { label: "Database", value: "PostgreSQL / SQLite" },
      { label: "Licensing", value: "Annual Team License" },
    ],
    imageUrl: "/images/work-1.jpg",
    imagePlaceholder: "PyFlow Batch Runner interface",
  },
  {
    slug: "web-testing-starter-framework",
    code: "PRD-02",
    name: "Veritas QA Framework",
    category: "QA & Testing Frameworks",
    status: "published",
    shortDescription:
      "Production-ready Page Object Model test automation starter kits for Python (Pytest) and Java (TestNG) teams.",
    fullDescription:
      "Veritas QA Framework accelerates test automation adoption by providing pre-configured parallel browser execution, API assertion helpers, screenshot-on-failure capture, and clean Allure HTML reporting.",
    features: [
      "Modular Page Object Model architecture for easy maintenance",
      "Parallel cross-browser execution via Playwright and Selenium",
      "Allure & Extent HTML reports with embedded failure screenshots",
      "Ready-to-use GitHub Actions and Jenkins pipeline templates",
    ],
    technologies: ["Python", "Pytest", "Java", "TestNG", "Selenium / Playwright"],
    specifications: [
      { label: "Languages", value: "Python 3.11+ / Java 17+" },
      { label: "Test Runners", value: "Pytest / TestNG" },
      { label: "Reporting", value: "Allure / Extent HTML" },
      { label: "Licensing", value: "Enterprise / Per-Repo" },
    ],
    imageUrl: "/images/work-2.jpg",
    imagePlaceholder: "Veritas QA Framework dashboard",
  },
  {
    slug: "data-pipeline-tool",
    code: "PRD-03",
    name: "Harvester ETL Studio",
    category: "Data Utilities",
    status: "published",
    shortDescription:
      "Scheduled web data extraction and ETL validation utility built for catalog monitoring and structured database syncing.",
    fullDescription:
      "Harvester ETL Studio combines resilient Playwright-based extraction with automated deduplication, change detection, and direct PostgreSQL syncing so analysts always work with fresh, clean records.",
    features: [
      "Headless browser and structured API extraction workers",
      "Automated deduplication and type normalization",
      "Price and catalog change-detection alerts",
      "Direct sync to PostgreSQL, CSV, or BI dashboards",
    ],
    technologies: ["Python", "Playwright", "ETL Pipelines", "PostgreSQL"],
    specifications: [
      { label: "Runtime", value: "Docker / Python 3.11+" },
      { label: "Output Targets", value: "PostgreSQL, CSV, JSON" },
      { label: "Scheduling", value: "Hourly / Daily / Webhook" },
      { label: "Documentation", value: "Full Runbook Included" },
    ],
    imageUrl: "/images/work-3.jpg",
    imagePlaceholder: "Harvester ETL Studio pipeline",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
