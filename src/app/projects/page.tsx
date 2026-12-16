import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { clients, projects } from "@/data/projects";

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
          {/* Client Logos Roster */}
          <div className="mb-16">
            <h2 className="mb-6 font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              Approved Client Roster
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {clients.map((client) => (
                <div
                  key={client.id}
                  className="flex flex-col justify-between rounded-xl border border-dashed border-line bg-surface p-5 text-center"
                >
                  <p className="font-mono text-xs text-muted">{client.logoPlaceholder}</p>
                  <div className="mt-4 border-t border-line pt-3">
                    <p className="text-sm font-semibold text-ink">{client.companyName}</p>
                    <p className="text-xs text-muted">{client.industry}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Project Case Studies */}
          <div>
            <h2 className="mb-6 font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              Project Case Studies
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((proj) => (
                <article
                  key={proj.slug}
                  className="flex flex-col justify-between rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent/40"
                >
                  <div className="space-y-4">
                    <PlaceholderFrame
                      src={proj.imageUrl}
                      alt={proj.title}
                      placeholderLabel={proj.imagePlaceholder}
                      aspect="video"
                    />

                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-accent">{proj.industry}</span>
                      <span className="text-muted">{proj.clientName}</span>
                    </div>

                    <h3 className="text-xl font-semibold text-ink">{proj.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {proj.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {proj.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-ink/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-line pt-4">
                    <Link
                      href={`/projects/${proj.slug}`}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
