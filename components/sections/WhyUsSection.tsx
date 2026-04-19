const pillars = [
  { title: "Design for Outcomes", body: "Decisions tied to business metrics, not surface-level polish." },
  { title: "Build for Scale", body: "Architecture and delivery practices designed for growth." },
  { title: "Grow with Systems", body: "Acquisition and retention loops embedded into implementation." },
  { title: "Partnership", body: "One accountable team across strategy, product, and execution." },
];

export function WhyUsSection() {
  return (
    <section className="container py-16">
      <h2 className="text-3xl font-medium">Why SpotoTechLabs</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {pillars.map((pillar) => (
          <article key={pillar.title} className="card p-5">
            <h3 className="text-xl font-medium">{pillar.title}</h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">{pillar.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
