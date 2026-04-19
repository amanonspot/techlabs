import Link from "next/link";

import type { CaseStudy } from "@/types";
import { Tag } from "@/components/ui/Tag";

interface CaseStudyCardProps {
  item: CaseStudy;
}

export function CaseStudyCard({ item }: CaseStudyCardProps) {
  return (
    <article className="card p-5">
      <Tag>{item.sector}</Tag>
      <h3 className="mt-4 text-xl font-medium">{item.headline}</h3>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">{item.excerpt}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {item.outcomes.slice(0, 2).map((outcome) => (
          <Tag key={outcome.label}>{`${outcome.label}: ${outcome.value}`}</Tag>
        ))}
      </div>
      <Link className="mt-4 inline-flex text-sm text-[var(--accent-light)]" href={`/work/${item.slug.current}`}>
        Read case study
      </Link>
    </article>
  );
}
