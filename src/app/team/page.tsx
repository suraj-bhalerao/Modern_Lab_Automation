import type { Metadata } from "next";
import { Linkedin, User } from "lucide-react";
import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { teamMembers } from "@/data/team";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the engineering and QA automation team at Modern Lab of Automation.",
};

export default function TeamPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Our Team"
        title="The people behind the systems."
        description="Our team brings together Python automation, web testing & QA, data pipelines, applied AI, and project delivery."
      />

      <section className="bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={
              teamMembers.length === 1
                ? "mx-auto max-w-md"
                : "grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            }
          >
            {teamMembers.map((member) => (
              <article
                key={member.id}
                className="flex flex-col justify-between rounded-xl border border-line bg-surface p-6"
              >
                <div className="space-y-4">
                  {member.photoUrl ? (
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-surface-alt">
                      <Image
                        src={member.photoUrl}
                        alt={member.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      role="img"
                      aria-label={member.photoPlaceholder}
                      className="flex aspect-[4/3] flex-col items-center justify-center rounded-lg border border-dashed border-line bg-surface-alt p-6 text-center"
                    >
                      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-line bg-surface text-muted">
                        <User className="h-7 w-7" strokeWidth={1.5} />
                      </div>
                      <p className="font-mono text-xs text-muted">
                        {member.photoPlaceholder}
                      </p>
                    </div>
                  )}

                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                      {member.department}
                    </span>
                    <h2 className="mt-1 text-lg font-semibold text-ink">
                      {member.name}
                    </h2>
                    <p className="text-sm font-medium text-muted">
                      {member.designation}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-muted">
                    {member.bio}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {member.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="rounded border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-ink/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {member.linkedinUrl ? (
                  <div className="mt-5 border-t border-line pt-4">
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover"
                    >
                      <Linkedin className="h-4 w-4" />
                      <span>LinkedIn Profile</span>
                    </a>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
