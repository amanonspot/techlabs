import Link from "next/link";

import type { GlobalSettings } from "@/types";

interface FooterProps {
  settings: GlobalSettings;
}

export function Footer({ settings }: FooterProps) {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-surface)] py-10">
      <div className="container grid gap-8 md:grid-cols-3">
        <div>
          <h2 className="text-lg font-semibold">SpotoTechLabs</h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {settings.footerTagline || "Diagnose friction, build systems, and drive measurable growth."}
          </p>
        </div>
        <div>
          <h3 className="text-sm font-medium">Company</h3>
          <div className="mt-3 grid gap-2 text-sm text-[var(--text-secondary)]">
            <Link href="/services">Services</Link>
            <Link href="/industries">Industries</Link>
            <Link href="/work">Work</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-medium">Contact</h3>
          <div className="mt-3 grid gap-2 text-sm text-[var(--text-secondary)]">
            <a href={`mailto:${settings.contactEmail || "hello@spototechlabs.com"}`}>
              {settings.contactEmail || "hello@spototechlabs.com"}
            </a>
            <span>{settings.contactPhone || "+91 00000 00000"}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
