import Link from "next/link";
import { companyInfo, navigationItems } from "@/data/company";
import { capabilities } from "@/data/capabilities";
import { Mail, Phone, MapPin } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#050507] text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo variant="dark" showText size={40} />
            <p className="text-sm leading-relaxed text-white/70">
              {companyInfo.heroSubtitle}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#98E8DE]">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/75 transition-colors hover:text-[#98E8DE]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/infrastructure"
                  className="text-white/75 transition-colors hover:text-[#98E8DE]"
                >
                  Office & Workspace
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Capabilities */}
          <div>
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#98E8DE]">
              Capabilities
            </h3>
            <ul className="space-y-2 text-sm">
              {capabilities.map((cap) => (
                <li key={cap.slug}>
                  <Link
                    href={`/capabilities/${cap.slug}`}
                    className="text-white/75 transition-colors hover:text-[#98E8DE]"
                  >
                    {cap.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#98E8DE]">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#98E8DE]" />
                <span>{companyInfo.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#98E8DE]" />
                <span>{companyInfo.contact.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#98E8DE]" />
                <span>
                  {companyInfo.contact.addressLine1}
                  <br />
                  {companyInfo.contact.addressLine2}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
          </p>
          <p>
            Python Automation • Web Testing (Pytest & TestNG) • Data Engineering • Applied AI
          </p>
        </div>
      </div>
    </footer>
  );
}
