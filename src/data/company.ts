export interface NavItem {
  label: string;
  href: string;
}

export interface WorkPrinciple {
  step: string;
  title: string;
  description: string;
}

export interface DisciplineSummary {
  title: string;
  summary: string;
}

export const companyInfo = {
  name: "Modern Lab of Automation",
  tagline: "Engineering Tomorrow. Automating Today.",
  heroSubtitle:
    "We build Python automation, web testing frameworks, data pipelines, and intelligent workflows that make everyday operations dependable.",
  metaDescription:
    "Modern Lab of Automation is an engineering company focused on Python automation, web testing in Python/Java (Pytest & TestNG), data engineering, web data extraction, and intelligent automation.",
  about: {
    intro:
      "At Modern Lab of Automation, we enjoy solving practical operational and quality problems. Sometimes that means building an automated test suite in Pytest or TestNG so releases ship without regressions. Sometimes it means writing a data pipeline that eliminates hours of manual reporting.",
    whoWeAre:
      "Modern Lab of Automation is an automation and quality engineering company built around clear, dependable code. We focus on test frameworks, scripts, and data systems that teams can actually use, understand, and maintain over time.",
    whatWeDo:
      "We help businesses automate repetitive work, verify web applications through structured testing, and organize their data. From Python workflow utilities and Java/Python test automation to scheduled data extraction and applied AI, we prioritize reliability and clarity.",
    mission:
      "To deliver dependable, well-engineered automation and testing systems that reduce manual effort, catch defects early, and hold up in day-to-day operations.",
    vision:
      "To be a trusted engineering partner for growing businesses and technical teams looking to simplify complex workflows with practical automation and quality assurance.",
    disciplines: [
      {
        title: "Python Automation",
        summary: "Automated file handling, spreadsheet processing, API syncs, and scheduled jobs.",
      },
      {
        title: "Web Testing & QA",
        summary: "Automated regression and API test suites in Python, Java, Pytest, and TestNG.",
      },
      {
        title: "Data Engineering",
        summary: "ETL/ELT pipelines, data validation, warehousing, and automated reporting.",
      },
      {
        title: "Extraction & AI",
        summary: "Structured web data extraction, document processing, and workflow assistants.",
      },
    ] satisfies DisciplineSummary[],
    howWeWork: [
      {
        step: "01",
        title: "Understand the Workflow",
        description:
          "Before writing code, we look at how your team handles the work today—including edge cases, test scenarios, and bottlenecks.",
      },
      {
        step: "02",
        title: "Design Cleanly",
        description:
          "We keep architectures modular and readable, choosing proven frameworks like Pytest, TestNG, and Python ETL tools over unnecessary complexity.",
      },
      {
        step: "03",
        title: "Verify With Real Data",
        description:
          "Scripts, test suites, and pipelines are validated against realistic inputs and failure cases before handover.",
      },
      {
        step: "04",
        title: "Document & Hand Over",
        description:
          "We deliver clean source code, clear execution reports, and straightforward setup instructions so your team stays in control.",
      },
    ] satisfies WorkPrinciple[],
  },
  contact: {
    email: "bhaleraosurajsa@gmail.com",
    phone: "+91-9730922327",
    addressLine1: "Baner, Pune",
    addressLine2: "Maharashtra, India",
    hours: "Mon – Fri, 9:00 AM – 6:00 PM IST",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Baner,Pune,Maharashtra,India&t=&z=14&ie=UTF8&iwloc=&output=embed",
    socials: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      youtube: "",
    },
  },
};

export const navigationItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Industries", href: "/industries" },
  { label: "Products", href: "/products" },
  { label: "Projects", href: "/projects" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];
