import { ButtonLink } from "@/components/ui/Button";

interface CtaBannerProps {
  headline?: string;
  subheadline?: string;
}

export function CtaBanner({
  headline = "Let's design the next phase of your business.",
  subheadline = "Book a strategy call and get an execution plan tailored to your growth goals.",
}: CtaBannerProps) {
  return (
    <section className="container py-16">
      <div className="rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--accent)]/20 p-8">
        <h2 className="text-3xl font-medium">{headline}</h2>
        <p className="mt-3 max-w-2xl text-[var(--text-secondary)]">{subheadline}</p>
        <div className="mt-6">
          <ButtonLink href="/contact">Book a Strategy Call</ButtonLink>
        </div>
      </div>
    </section>
  );
}
