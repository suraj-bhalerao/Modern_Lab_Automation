import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { InfrastructureGallery } from "@/components/infrastructure/InfrastructureGallery";
import { companyInfo } from "@/data/company";

export const metadata: Metadata = {
  title: "Office & Workspace",
  description:
    "Explore the office, engineering workspace, and testing environment at Modern Lab of Automation.",
};

export default function InfrastructurePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Office & Workspace"
        title="Where systems are designed, built, and tested."
        description="Our office spaces, engineering workstations, and staging environment."
      />

      <section className="bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InfrastructureGallery />

          {/* Office Address & Map Placeholder */}
          <div className="mt-14 rounded-xl border border-line bg-surface p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-3 lg:col-span-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                  Facility Location
                </p>
                <h2 className="text-2xl font-semibold text-ink">Office Address</h2>
                <div className="flex items-start gap-2.5 text-sm text-muted">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <p>{companyInfo.contact.addressLine1}</p>
                    <p>{companyInfo.contact.addressLine2}</p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7">
                {companyInfo.contact.mapEmbedUrl ? (
                  <iframe
                    src={companyInfo.contact.mapEmbedUrl}
                    title="MLA Office Location"
                    className="h-64 w-full rounded-lg border border-line"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-56 items-center justify-center rounded-lg border border-dashed border-line bg-surface-alt p-6 text-center font-mono text-xs text-muted">
                    Office map location will appear here once address details are published.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
