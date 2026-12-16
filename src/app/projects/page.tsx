import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { InteractiveProjects } from "@/components/projects/InteractiveProjects";
import { clients } from "@/data/projects";

export const metadata: Metadata = {
  title: "Clients & Projects",
  description:
    "Client collaborations and automation project case studies from Modern Lab of Automation.",
};

export default function ProjectsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Clients & Projects"
        title="Project case studies and client collaborations."
        description="Selected client engagements, engineering challenges, implemented solutions, and outcomes."
      />

      <section className="bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Client Roster */}
          <div className="mb-16">
            <h2 className="mb-6 font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              Client Roster
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {clients.map((client) => (
                <div
                  key={client.id}
                  className="flex flex-col justify-between rounded-xl border border-line bg-surface p-5 text-center shadow-2xs"
                >
                  <p className="text-base font-semibold text-ink">
                    {client.companyName}
                  </p>
                  <p className="mt-2 text-xs text-muted">{client.industry}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Case Studies */}
          <div>
            <h2 className="mb-6 font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              Project Case Studies
            </h2>
            <InteractiveProjects />
          </div>
        </div>
      </section>
    </div>
  );
}
