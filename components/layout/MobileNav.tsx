"use client";

import Link from "next/link";
import { X } from "lucide-react";

import { INDUSTRIES, SERVICES } from "@/lib/content";
import { ButtonLink } from "@/components/ui/Button";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] bg-[var(--bg-primary)]/98 p-6 lg:hidden">
      <button className="ml-auto flex" onClick={onClose} aria-label="Close menu">
        <X />
      </button>
      <div className="mt-8 grid gap-8 overflow-y-auto pb-24">
        <section>
          <h2 className="text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">Services</h2>
          <div className="mt-3 grid gap-2">
            {SERVICES.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} onClick={onClose}>
                {service.name}
              </Link>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">Industries</h2>
          <div className="mt-3 grid gap-2">
            {INDUSTRIES.map((industry) => (
              <Link key={industry.slug} href={`/industries/${industry.slug}`} onClick={onClose}>
                {industry.name}
              </Link>
            ))}
          </div>
        </section>
        <ButtonLink href="/contact" className="w-full" variant="primary">
          Book a Strategy Call
        </ButtonLink>
      </div>
    </div>
  );
}
