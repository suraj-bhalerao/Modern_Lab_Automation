export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  department:
    | "Leadership"
    | "Python Automation"
    | "Web Testing & QA"
    | "Data Engineering"
    | "AI & Extraction"
    | "Project Management";
  expertise: string[];
  bio: string;
  linkedinUrl?: string;
  photoUrl?: string;
  photoPlaceholder: string;
  status: "placeholder" | "published";
}

export const teamMembers: TeamMember[] = [
  {
    id: "team-01",
    name: "Arjun Mehta",
    designation: "Founder & Director",
    department: "Leadership",
    expertise: ["Automation Strategy", "QA Architecture", "Engineering Delivery"],
    bio: "Leads technical architecture and client engagements, focusing on practical automation systems that teams can run and maintain reliably.",
    photoUrl: "/images/team-1.jpg",
    photoPlaceholder: "Founder portrait",
    linkedinUrl: "https://linkedin.com",
    status: "published",
  },
  {
    id: "team-02",
    name: "Elena Rostova",
    designation: "Lead QA Automation Engineer",
    department: "Web Testing & QA",
    expertise: ["Python & Pytest", "Java & TestNG", "Selenium / Playwright"],
    bio: "Designs cross-browser regression suites and Page Object Model frameworks in Python and Java for fast, dependable release cycles.",
    photoUrl: "/images/team-2.jpg",
    photoPlaceholder: "QA Engineer portrait",
    linkedinUrl: "https://linkedin.com",
    status: "published",
  },
  {
    id: "team-03",
    name: "David Chen",
    designation: "Senior Python Automation Engineer",
    department: "Python Automation",
    expertise: ["Python", "Workflow Automation", "API Integration"],
    bio: "Builds scheduled data-processing utilities, Excel/CSV pipelines, and desktop automation tools that eliminate repetitive manual tasks.",
    photoUrl: "/images/team-3.jpg",
    photoPlaceholder: "Python Engineer portrait",
    linkedinUrl: "https://linkedin.com",
    status: "published",
  },
  {
    id: "team-04",
    name: "Priya Nair",
    designation: "Data Engineering Lead",
    department: "Data Engineering",
    expertise: ["ETL/ELT Pipelines", "PostgreSQL", "Automated Reporting"],
    bio: "Architects structured ingestion pipelines, data validation rules, and reporting warehouses for operations and analytics teams.",
    photoUrl: "/images/team-4.jpg",
    photoPlaceholder: "Data Engineer portrait",
    linkedinUrl: "https://linkedin.com",
    status: "published",
  },
  {
    id: "team-05",
    name: "Marcus Vance",
    designation: "Intelligent Automation Engineer",
    department: "AI & Extraction",
    expertise: ["Document Processing", "Structured Extraction", "Applied AI"],
    bio: "Specializes in automated document parsing, scheduled web data extraction, and integrating decision-support workflows.",
    photoUrl: "/images/team-5.jpg",
    photoPlaceholder: "AI Engineer portrait",
    linkedinUrl: "https://linkedin.com",
    status: "published",
  },
  {
    id: "team-06",
    name: "Hannah Brooks",
    designation: "Engineering Project Manager",
    department: "Project Management",
    expertise: ["Project Delivery", "Client Coordination", "Quality Assurance"],
    bio: "Coordinates sprint planning, acceptance testing, and documentation handovers across all client automation engagements.",
    photoUrl: "/images/team-6.jpg",
    photoPlaceholder: "Project Manager portrait",
    linkedinUrl: "https://linkedin.com",
    status: "published",
  },
];
