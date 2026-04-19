import Link from "next/link";

import { INDUSTRIES, SERVICES } from "@/lib/content";

interface MegaMenuProps {
  type: "services" | "industries";
  onClose: () => void;
}

export function MegaMenu({ type, onClose }: MegaMenuProps) {
  if (type === "services") {
    return (
      <div className="megaWrap">
        <div className="container grid gap-6 py-6 lg:grid-cols-[2fr_1fr_1fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            {SERVICES.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} onClick={onClose} className="card p-4">
                <div className="font-medium">{service.name}</div>
                <div className="mt-1 text-sm text-[var(--text-secondary)]">{service.outcome}</div>
              </Link>
            ))}
          </div>
          <div className="card p-4">
            <div className="text-xs text-[var(--text-muted)]">Featured case study</div>
            <h4 className="mt-2 font-medium">Regional events platform</h4>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">Ticket conversion up 38% after platform redesign.</p>
            <Link href="/work/regional-events-platform" onClick={onClose} className="mt-3 inline-flex text-sm text-[var(--accent-light)]">
              Explore case study
            </Link>
          </div>
          <div className="card p-4">
            <div className="text-xs text-[var(--text-muted)]">Quick actions</div>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <Link href="/work" onClick={onClose}>
                View all work
              </Link>
              <Link href="/process" onClick={onClose}>
                See our process
              </Link>
              <Link href="/contact" onClick={onClose}>
                Book a strategy call
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="megaWrap">
      <div className="container py-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry) => (
            <Link key={industry.slug} href={`/industries/${industry.slug}`} onClick={onClose} className="card p-4">
              <div className="font-medium">{industry.name}</div>
              <div className="mt-1 text-sm text-[var(--text-secondary)]">{industry.challenge}</div>
            </Link>
          ))}
        </div>
        <Link href="/industries" onClick={onClose} className="mt-5 inline-flex text-sm text-[var(--accent-light)]">
          See all industries →
        </Link>
      </div>
    </div>
  );
}
