import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  name: string;
  outcome: string;
  href: string;
}

export function ServiceCard({ name, outcome, href }: ServiceCardProps) {
  return (
    <article className="card group p-5 transition hover:border-[var(--border-hover)] hover:shadow-[0_0_0_1px_var(--accent-glow)]">
      <h3 className="text-xl font-medium">{name}</h3>
      <p className="mt-3 text-sm text-[var(--text-secondary)]">{outcome}</p>
      <Link href={href} className="mt-4 inline-flex items-center gap-2 text-sm text-[var(--accent-light)]">
        Learn more <ArrowRight size={14} />
      </Link>
    </article>
  );
}
