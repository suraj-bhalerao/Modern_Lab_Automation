export interface Capability {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  practicalOverview: string;
  technologies: string[];
  applications: string[];
  deliverables: string[];
  visualType: "python" | "testing" | "data" | "scraping" | "ai";
}

export const capabilities: Capability[] = [
  {
    slug: "python-based-automation",
    code: "01",
    title: "Python-Based Automation",
    shortTitle: "Python Automation",
    tagline: "Eliminating repetitive desktop, spreadsheet, and file-handling tasks.",
    description:
      "We build practical Python utilities and background services that take over hours of manual data entry, file processing, and routine reporting.",
    practicalOverview:
      "Every operations and engineering team has tasks that involve copying numbers between Excel sheets, renaming folders of logs, or manually checking APIs. We replace those brittle manual steps with dependable Python scripts and scheduled utilities that run consistently and log every action.",
    technologies: [
      "Python",
      "Desktop Application Automation",
      "Excel & CSV Processing",
      "Database Automation",
      "REST & GraphQL APIs",
      "Task Scheduling",
      "Custom CLI & GUI Utilities",
    ],
    applications: [
      "Automated log parsing and Excel report generation",
      "Batch file conversion, validation, and archiving",
      "Syncing inventory or order data across disconnected tools",
      "Scheduled background jobs for routine back-office tasks",
    ],
    deliverables: [
      "Packaged Python scripts or standalone executables",
      "Automated error logging and notification hooks",
      "Scheduled execution setup (Windows Task Scheduler / cron)",
      "Clear usage documentation for non-developers",
    ],
    visualType: "python",
  },
  {
    slug: "web-testing-qa-automation",
    code: "02",
    title: "Web Testing & QA Automation",
    shortTitle: "Web Testing (Python & Java)",
    tagline: "Reliable automated test suites in Python, Java, TestNG, and Pytest.",
    description:
      "We build maintainable end-to-end, regression, and API test automation frameworks that catch defects early and keep web releases dependable.",
    practicalOverview:
      "Manual regression testing slows down every release and still misses edge cases. We engineer structured Page Object Model (POM) test suites in Python (Pytest, Playwright, Selenium) and Java (TestNG, Selenium, RestAssured) that run cross-browser checks in CI/CD pipelines and produce clear pass/fail reports.",
    technologies: [
      "Python & Pytest",
      "Java & TestNG",
      "Selenium WebDriver",
      "Playwright",
      "REST API Testing",
      "Page Object Model (POM)",
      "CI/CD & Allure / Extent Reports",
    ],
    applications: [
      "Automated end-to-end regression suites for web applications",
      "Cross-browser and responsive UI verification",
      "Data-driven API and backend contract testing",
      "Nightly scheduled smoke tests integrated into CI pipelines",
    ],
    deliverables: [
      "Modular Python (Pytest) or Java (TestNG) test framework",
      "Reusable page objects and test data fixtures",
      "Automated HTML / Allure execution reports with failure screenshots",
      "CI/CD pipeline integration and team handover guide",
    ],
    visualType: "testing",
  },
  {
    slug: "data-engineering-pipelines",
    code: "03",
    title: "Data Engineering & Pipelines",
    shortTitle: "Data Engineering",
    tagline: "Structured ETL/ELT pipelines, validation, and automated operational reporting.",
    description:
      "We turn scattered logs, spreadsheets, and database tables into clean, validated datasets ready for reporting and analysis.",
    practicalOverview:
      "Data is only useful when it is accurate, consistent, and available when decisions need to be made. We build automated ETL and ELT pipelines that collect records from internal databases and external APIs, validate them against clear rules, and feed structured warehouses and dashboards.",
    technologies: [
      "ETL / ELT Pipelines",
      "Python & SQL",
      "Data Validation",
      "PostgreSQL / Data Warehouses",
      "Automated Reporting",
      "Data Visualization",
      "Batch & Scheduled Ingestion",
    ],
    applications: [
      "Consolidating company-wide operational and quality metrics",
      "Automated daily and weekly management reports",
      "Cleaning and migrating legacy operational databases",
      "Preparing structured datasets for analytics teams",
    ],
    deliverables: [
      "Automated ingestion and transformation pipelines",
      "Data quality checks and failure alerts",
      "Documented warehouse schema",
      "Connected reporting views or BI dashboards",
    ],
    visualType: "data",
  },
  {
    slug: "web-scraping-data-extraction",
    code: "04",
    title: "Web Scraping & Data Extraction",
    shortTitle: "Data Extraction",
    tagline: "Scheduled, structured extraction from web portals, catalogs, and public sources.",
    description:
      "We build reliable data collection systems that gather, clean, and monitor structured information from external web sources on a schedule.",
    practicalOverview:
      "Tracking supplier catalogs, regulatory updates, or market pricing manually across dozens of pages wastes valuable procurement and analyst hours. We build compliant, structured extraction pipelines that normalize the data, detect changes over time, and deliver clean records straight to your database or spreadsheet.",
    technologies: [
      "Python Extraction Pipelines",
      "Playwright / Headless Browsers",
      "Structured HTML & API Parsing",
      "Data Cleaning & Deduplication",
      "Scheduled Monitoring",
      "Change Detection Alerts",
    ],
    applications: [
      "Supplier catalog and availability tracking",
      "Automated price and specification monitoring",
      "Extracting structured records from legacy web portals",
      "Feeding normalized external data into internal databases",
    ],
    deliverables: [
      "Automated extraction and cleaning scripts",
      "Structured output (CSV, JSON, or direct DB sync)",
      "Scheduled runner with retry and change logging",
      "Monitoring alerts when source layouts change",
    ],
    visualType: "scraping",
  },
  {
    slug: "ai-intelligent-automation",
    code: "05",
    title: "AI & Intelligent Automation",
    shortTitle: "AI & Intelligent Systems",
    tagline: "Practical document processing, workflow assistance, and decision-support tools.",
    description:
      "We apply AI where it solves concrete operational problems—such as reading unstructured documents, classifying records, or spotting patterns in business data.",
    practicalOverview:
      "Rather than adding AI as a buzzword, we focus on measurable tasks where traditional rules fall short. That includes extracting fields from invoices and inspection sheets, assisting teams with triage and search, and integrating language or predictive models cleanly into existing business software.",
    technologies: [
      "Intelligent Document Processing",
      "Predictive Analytics",
      "LLM Workflow Integration",
      "Anomaly Detection",
      "Python ML Stack",
      "API-Driven Decision Support",
    ],
    applications: [
      "Extracting structured data from PDFs, forms, and work orders",
      "Automated document classification and routing",
      "Trend and anomaly detection on operational datasets",
      "Internal knowledge search and triage assistants",
    ],
    deliverables: [
      "Evaluated pipeline with clear accuracy benchmarks",
      "Integration into existing software or workflow",
      "Human-in-the-loop review interface where needed",
      "Deployment and monitoring documentation",
    ],
    visualType: "ai",
  },
];

export function getCapabilityBySlug(slug: string): Capability | undefined {
  return capabilities.find((c) => c.slug === slug);
}
