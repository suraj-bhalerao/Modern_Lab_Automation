import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { listEnquiries } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Enquiries",
  description: "Submitted project enquiries stored in SQLite.",
};

export default async function EnquiriesPage() {
  const enquiries = await listEnquiries();

  return (
    <div>
      <PageHeader
        eyebrow="Enquiries"
        title="Submitted Project Enquiries"
        description="Enquiries submitted through the contact form are stored locally in SQLite."
      />

      <section className="bg-canvas py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {enquiries.length === 0 ? (
            <div className="rounded-xl border border-line bg-surface p-8 text-center text-sm text-muted">
              No enquiries submitted yet. Submit one from the Contact page to see it here.
            </div>
          ) : (
            <div className="space-y-4">
              {enquiries.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-line bg-surface p-6 shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                    <div>
                      <h2 className="text-lg font-semibold text-ink">
                        {item.name}{" "}
                        <span className="text-sm font-normal text-muted">
                          • {item.company}
                        </span>
                      </h2>
                      <p className="text-xs text-muted">
                        {item.email}
                        {item.phone ? ` • ${item.phone}` : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-accent-soft px-2.5 py-1 font-mono text-xs font-medium text-accent">
                        {item.service}
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {item.created_at}
                      </span>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink/85">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
