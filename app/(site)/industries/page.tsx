import { INDUSTRIES } from "@/lib/content";
import { IndustryCard } from "@/components/cards/IndustryCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Industries",
  description: "Industry-focused digital systems and growth architectures tailored to your domain.",
  path: "/industries",
});

export default function IndustriesOverviewPage() {
  return (
    <>
      <section className="container py-16">
        <h1 className="text-4xl font-semibold">Industries</h1>
        <p className="mt-3 max-w-3xl text-[var(--text-secondary)]">
          Explore the verticals where we combine domain-specific workflows with high-converting digital execution.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry) => (
            <IndustryCard
              key={industry.slug}
              name={industry.name}
              challenge={industry.challenge}
              href={`/industries/${industry.slug}`}
            />
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
