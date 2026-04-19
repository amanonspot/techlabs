import { INDUSTRIES } from "@/lib/content";
import { IndustryCard } from "@/components/cards/IndustryCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function IndustriesGrid() {
  return (
    <section className="container py-16">
      <h2 className="text-3xl font-medium">Industry expertise with system depth</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {INDUSTRIES.map((industry, index) => (
          <ScrollReveal key={industry.slug} delay={index * 50}>
            <IndustryCard name={industry.name} challenge={industry.challenge} href={`/industries/${industry.slug}`} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
