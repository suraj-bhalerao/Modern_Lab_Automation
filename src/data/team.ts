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
  highlights?: string[];
  education?: string;
  linkedinUrl?: string;
  photoUrl?: string;
  photoPlaceholder: string;
  status: "placeholder" | "published";
}

export const teamMembers: TeamMember[] = [
  {
    id: "team-01",
    name: "Suraj Bhalerao",
    designation: "Founder, Director & CEO",
    department: "Leadership",
    expertise: [
      "Vision & Leadership",
      "Client Partnerships",
      "Automation Strategy",
      "Quality Culture",
      "Engineering Delivery",
    ],
    bio: "Suraj founded Modern Lab of Automation with a simple belief: technology should give people back their time and make everyday work calmer and more dependable. As Director & CEO, he focuses on building lasting relationships with clients, nurturing an open and supportive engineering culture, and ensuring every engagement is delivered with care, integrity, and long-term value.",
    highlights: [
      "Putting clients' real goals first—listening carefully before recommending any solution.",
      "Empowering teams with practical automation so people can focus on meaningful, creative work.",
      "Committed to transparent communication, dependable delivery, and long-term partnership.",
    ],
    education: "B.E., Jaihind College of Engineering",
    photoUrl: "/images/suraj-bhalerao.jpg",
    photoPlaceholder: "Suraj Bhalerao",
    linkedinUrl: "https://linkedin.com",
    status: "published",
  },
  /*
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
  */
];
