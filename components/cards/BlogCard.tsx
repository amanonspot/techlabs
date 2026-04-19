import Link from "next/link";

import type { BlogArticle } from "@/types";
import { Tag } from "@/components/ui/Tag";

interface BlogCardProps {
  item: BlogArticle;
}

export function BlogCard({ item }: BlogCardProps) {
  return (
    <article className="card p-5">
      {item.category ? <Tag>{item.category}</Tag> : null}
      <h3 className="mt-3 text-lg font-medium">{item.title}</h3>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">{item.excerpt}</p>
      <Link className="mt-4 inline-flex text-sm text-[var(--accent-light)]" href={`/insights/blog/${item.slug.current}`}>
        Read article
      </Link>
    </article>
  );
}
