import type { Metadata } from "next";
import { CheckCircle2, GraduationCap, Linkedin, User } from "lucide-react";
import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { teamMembers } from "@/data/team";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the leadership and engineering team at Modern Lab of Automation.",
};

export default function TeamPage() {
  const isSingle = teamMembers.length === 1;

  return (
    <div>
      <PageHeader
        eyebrow="Our Team"
        title="The people behind the systems."
        description="Led by hands-on engineering experience across Python automation, web testing, API validation, and data workflows."
      />

      <section className="bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {isSingle ? (
            teamMembers.map((member) => (
              <article
                key={member.id}
                className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-line bg-surface shadow-sm"
              >
                <div className="grid md:grid-cols-12">
                  {/* Full Portrait Column */}
                  <div className="bg-surface-alt md:col-span-5">
                    {member.photoUrl ? (
                      <div className="relative aspect-[3/4] h-full w-full overflow-hidden">
                        <Image
                          src={member.photoUrl}
                          alt={member.name}
                          fill
                          priority
                          className="object-cover object-top"
                          sizes="(max-width: 768px) 100vw, 380px"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-[3/4] flex-col items-center justify-center p-8 text-center">
                        <User className="h-10 w-10 text-muted" />
                      </div>
                    )}
                  </div>

                  {/* Bio & Expertise Column */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                    <div className="space-y-5">
                      <div>
                        <span className="inline-block rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                          {member.department}
                        </span>
                        <h2 className="mt-3 text-2xl font-bold text-ink sm:text-3xl">
                          {member.name}
                        </h2>
                        <p className="mt-0.5 text-base font-medium text-accent">
                          {member.designation}
                        </p>
                      </div>

                      <p className="text-sm leading-relaxed text-muted sm:text-base">
                        {member.bio}
                      </p>

                      {member.highlights && member.highlights.length > 0 && (
                        <ul className="space-y-2.5 text-sm text-ink/85">
                          {member.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {member.expertise.map((skill) => (
                          <span
                            key={skill}
                            className="rounded border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-ink/85"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                      {member.education && (
                        <div className="flex items-center gap-2 text-xs text-muted">
                          <GraduationCap className="h-4 w-4 text-accent" />
                          <span>{member.education}</span>
                        </div>
                      )}
                      {member.linkedinUrl && (
                        <a
                          href={member.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-hover"
                        >
                          <Linkedin className="h-4 w-4" />
                          <span>LinkedIn Profile</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {teamMembers.map((member) => (
                <article
                  key={member.id}
                  className="flex flex-col justify-between rounded-xl border border-line bg-surface p-6"
                >
                  <div className="space-y-4">
                    {member.photoUrl ? (
                      <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-line bg-surface-alt">
                        <Image
                          src={member.photoUrl}
                          alt={member.name}
                          fill
                          className="object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div
                        role="img"
                        aria-label={member.photoPlaceholder}
                        className="flex aspect-[3/4] flex-col items-center justify-center rounded-lg border border-dashed border-line bg-surface-alt p-6 text-center"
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
          )}
        </div>
      </section>
    </div>
  );
}
