export interface InfrastructureSpace {
  id: string;
  code: string;
  title: string;
  category:
    | "Office Exterior"
    | "Office Interior"
    | "Engineering Workspace"
    | "Testing & QA";
  description: string;
  equipmentNotes: string[];
  imageUrl?: string;
  imagePlaceholder: string;
}

export const infrastructureSpaces: InfrastructureSpace[] = [
  {
    id: "infra-01",
    code: "FAC-01",
    title: "Main Office & Collaboration Lounge",
    category: "Office Interior",
    description:
      "Open, well-lit meeting and collaboration area used for sprint planning, architecture reviews, and client workshops.",
    equipmentNotes: ["Client meeting room", "Whiteboard planning wall"],
    imageUrl: "/images/office-1.jpg",
    imagePlaceholder: "Office interior photograph",
  },
  {
    id: "infra-02",
    code: "FAC-02",
    title: "Executive & Project Review Suite",
    category: "Office Exterior",
    description:
      "Quiet review space for project kickoffs, test-coverage walkthroughs, and quarterly operational reviews.",
    equipmentNotes: ["Presentation display", "Dedicated client conferencing"],
    imageUrl: "/images/office-2.jpg",
    imagePlaceholder: "Project review room photograph",
  },
  {
    id: "infra-03",
    code: "FAC-03",
    title: "Automation & QA Engineering Floor",
    category: "Engineering Workspace",
    description:
      "Collaborative workstations where our Python, Java, and data engineers pair on test frameworks and data pipelines.",
    equipmentNotes: ["Dual-monitor setups", "Local CI test runners"],
    imageUrl: "/images/office-3.jpg",
    imagePlaceholder: "Engineering workspace photograph",
  },
  {
    id: "infra-04",
    code: "FAC-04",
    title: "Staging & Continuous Testing Lab",
    category: "Testing & QA",
    description:
      "Dedicated staging environment for running parallel Pytest and TestNG browser suites, ETL soak tests, and extraction jobs.",
    equipmentNotes: ["Headless browser grid", "Automated reporting server", "Data validation sandboxes"],
    imageUrl: "/images/office-4.jpg",
    imagePlaceholder: "Testing environment photograph",
  },
];
