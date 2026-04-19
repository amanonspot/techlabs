import { SERVICES } from "@/lib/content";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Services",
  description: "Full-stack design, engineering, growth, lead generation, and cloud delivery services.",
  path: "/services",
});

export default function ServicesOverviewPage() {
  return (
    <>
      <section className="container py-16">
        <h1 className="text-4xl font-semibold">Services</h1>
        <p className="mt-3 max-w-3xl text-[var(--text-secondary)]">
          One accountable team for strategy, implementation, and growth outcomes.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.slug} name={service.name} outcome={service.outcome} href={`/services/${service.slug}`} />
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
