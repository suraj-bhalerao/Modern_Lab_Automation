"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { infrastructureSpaces, type InfrastructureSpace } from "@/data/infrastructure";

const categories: ("All" | InfrastructureSpace["category"])[] = [
  "All",
  "Office Exterior",
  "Office Interior",
  "Engineering Workspace",
  "Testing & QA",
];

export function InfrastructureGallery() {
  const [selected, setSelected] = useState<"All" | InfrastructureSpace["category"]>("All");

  const visible =
    selected === "All"
      ? infrastructureSpaces
      : infrastructureSpaces.filter((s) => s.category === selected);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter facility spaces">
        {categories.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(cat)}
              className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                active
                  ? "bg-accent text-white"
                  : "border border-line bg-surface text-muted hover:bg-surface-alt hover:text-ink"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {visible.map((space, idx) => (
          <motion.article
            key={space.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: idx * 0.03 }}
            className="flex flex-col justify-between rounded-xl border border-line bg-surface p-6"
          >
            <div className="space-y-4">
              <PlaceholderFrame
                src={space.imageUrl}
                alt={space.title}
                placeholderLabel={space.imagePlaceholder}
                aspect="video"
              />
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  {space.category}
                </span>
                <h2 className="mt-1 text-xl font-semibold text-ink">
                  {space.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {space.description}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
              {space.equipmentNotes.map((note) => (
                <span
                  key={note}
                  className="rounded border border-line bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink/80"
                >
                  {note}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
