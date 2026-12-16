import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { CapabilitiesBrowser } from "@/components/capabilities/CapabilitiesBrowser";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Explore Modern Lab of Automation's engineering capabilities: Python Automation, Web Testing & QA Automation (Python, Java, TestNG, Pytest), Data Engineering, Web Scraping & Extraction, and AI & Intelligent Automation.",
};

export default function CapabilitiesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Engineering Capabilities"
        title="Automation, web testing, and data built to work together."
        description="Explore the technical disciplines we deliver. Filter by domain or open any capability for practical applications, tools, and typical deliverables."
      />

      <section className="bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CapabilitiesBrowser />
        </div>
      </section>
    </div>
  );
}
