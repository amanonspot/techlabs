import { PROCESS_STEPS } from "@/lib/content";

export function ProcessStrip() {
  return (
    <section className="container py-16">
      <h2 className="text-3xl font-medium">Our 8-step process</h2>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PROCESS_STEPS.map((step) => (
          <article key={step.number} className="card p-4">
            <p className="text-xs text-[var(--accent-light)]">{step.number}</p>
            <h3 className="mt-2 font-medium">{step.title}</h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
