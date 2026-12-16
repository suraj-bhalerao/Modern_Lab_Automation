"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, type ProjectCaseStudy } from "@/data/projects";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";

type DetailTab = "challenges" | "solution" | "results";

function ProjectCard({ proj }: { proj: ProjectCaseStudy }) {
  const [tab, setTab] = useState<DetailTab>("challenges");

  const tabContent =
    tab === "challenges"
      ? proj.challenges
      : tab === "solution"
        ? proj.solution
        : proj.results;

  return (
    <article className="flex flex-col justify-between rounded-xl border border-line bg-surface p-6 transition-all hover:border-accent-hover/50 hover:shadow-md">
      <div className="space-y-4">
        <PlaceholderFrame
          src={proj.imageUrl}
          alt={proj.title}
          placeholderLabel={proj.imagePlaceholder}
          aspect="video"
        />

        <div className="flex items-center justify-between text-xs">
          <span className="rounded bg-accent-soft px-2 py-0.5 font-mono font-medium text-accent">
            {proj.industry}
          </span>
          <span className="font-medium text-ink">{proj.clientName}</span>
        </div>

        <h3 className="text-xl font-semibold text-ink">{proj.title}</h3>
        <p className="text-sm leading-relaxed text-muted">{proj.summary}</p>

        {/* Interactive Challenge / Solution / Results Tabs */}
        <div className="rounded-lg border border-line bg-canvas p-3">
          <div className="mb-2.5 flex gap-1" role="tablist" aria-label="Case study details">
            {(
              [
                { id: "challenges", label: "Challenge" },
                { id: "solution", label: "Solution" },
                { id: "results", label: "Results" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                onClick={() => setTab(item.id)}
                className={`flex-1 rounded px-2 py-1 text-xs font-medium transition-colors ${
                  tab === item.id
                    ? "bg-accent text-white"
                    : "text-muted hover:bg-surface hover:text-ink"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="min-h-[60px] text-xs leading-relaxed text-ink/85">
            {tabContent}
          </p>
        </div>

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
          <span>Read Full Case Study</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

export function InteractiveProjects() {
  const industries = ["All", ...Array.from(new Set(projects.map((p) => p.industry)))];
  const [selectedIndustry, setSelectedIndustry] = useState("All");

  const visible =
    selectedIndustry === "All"
      ? projects
      : projects.filter((p) => p.industry === selectedIndustry);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by industry">
        {industries.map((ind) => (
          <button
            key={ind}
            type="button"
            role="tab"
            aria-selected={selectedIndustry === ind}
            onClick={() => setSelectedIndustry(ind)}
            className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
              selectedIndustry === ind
                ? "bg-accent text-white"
                : "border border-line bg-surface text-muted hover:bg-surface-alt hover:text-ink"
            }`}
          >
            {ind}
          </button>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((proj) => (
          <ProjectCard key={proj.slug} proj={proj} />
        ))}
      </div>
    </div>
  );
}
