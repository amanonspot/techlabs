import type { Testimonial } from "@/types";

interface TestimonialCardProps {
  item: Testimonial;
}

export function TestimonialCard({ item }: TestimonialCardProps) {
  return (
    <blockquote className="card p-6">
      <p className="text-[var(--text-primary)]">“{item.quote}”</p>
      <footer className="mt-4 text-sm text-[var(--text-secondary)]">
        {item.authorName} · {item.authorTitle}
      </footer>
    </blockquote>
  );
}
