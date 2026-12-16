"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { capabilities, type Capability } from "@/data/capabilities";
import { CapabilityDiagram } from "@/components/ui/CapabilityDiagram";

const filterGroups = [
  { id: "all", label: "All Capabilities" },
  { id: "testing", label: "Web Testing & QA" },
  { id: "automation", label: "Automation & AI" },
  { id: "data", label: "Data & Extraction" },
] as const;

type FilterGroup = (typeof filterGroups)[number]["id"];

function matchesFilter(cap: Capability, filter: FilterGroup) {
  if (filter === "all") return true;
  if (filter === "testing") {
    return cap.visualType === "testing";
  }
  if (filter === "automation") {
    return cap.visualType === "python" || cap.visualType === "ai";
  }
  return cap.visualType === "data" || cap.visualType === "scraping";
}

export function CapabilitiesBrowser() {
  const [activeFilter, setActiveFilter] = useState<FilterGroup>("all");
  const filtered = capabilities.filter((c) => matchesFilter(c, activeFilter));

  return (
    <div className="space-y-8">
      {/* Filter Bar */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter engineering capabilities"
      >
        {filterGroups.map((group) => {
          const active = activeFilter === group.id;
          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveFilter(group.id)}
              className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-accent text-white"
                  : "border border-line bg-surface text-muted hover:bg-surface-alt hover:text-ink"
              }`}
            >
              {group.label}
            </button>
          );
        })}
      </div>

      {/* Capability Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((cap) => (
          <article
            key={cap.slug}
            className="group flex flex-col justify-between rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent-hover/50"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-start">
                <span className="rounded bg-mint-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink">
                  {cap.shortTitle}
                </span>
              </div>

              <CapabilityDiagram type={cap.visualType} />

              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-ink transition-colors group-hover:text-accent">
                  {cap.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {cap.description}
                </p>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Technologies & Tools
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {cap.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-ink/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Typical Applications
                </p>
                <ul className="space-y-1.5 text-sm text-ink/80">
                  {cap.applications.slice(0, 3).map((app) => (
                    <li key={app} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-hover" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-line pt-4">
              <Link
                href={`/capabilities/${cap.slug}`}
                className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
              >
                <span>View Details</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
