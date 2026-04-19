import { SERVICES } from "@/lib/content";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ServicesGrid() {
  return (
    <section className="container py-16">
      <h2 className="text-3xl font-medium">Services designed for outcomes</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, index) => (
          <ScrollReveal key={service.slug} delay={index * 60}>
            <ServiceCard name={service.name} outcome={service.outcome} href={`/services/${service.slug}`} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
