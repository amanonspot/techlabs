import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { PROCESS_STEPS } from "@/lib/content";
import type { FaqEntry } from "@/types";

interface ServicePageTemplateProps {
  title: string;
  promise: string;
  problems: string[];
  deliverables: string[];
  faqs: FaqEntry[];
}

export function ServicePageTemplate({ title, promise, problems, deliverables, faqs }: ServicePageTemplateProps) {
  return (
    <>
      <section className="container py-16">
        <h1 className="text-4xl font-semibold">{title}</h1>
        <p className="mt-3 max-w-3xl text-[var(--text-secondary)]">{promise}</p>
      </section>

      <section className="container py-10">
        <h2 className="text-2xl font-medium">Problems we solve</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {problems.map((problem) => (
            <article key={problem} className="card p-4 text-sm text-[var(--text-secondary)]">
              {problem}
            </article>
          ))}
        </div>
      </section>

      <section className="container py-10">
        <h2 className="text-2xl font-medium">What we deliver</h2>
        <ul className="mt-6 grid gap-2 text-sm text-[var(--text-secondary)] md:grid-cols-2">
          {deliverables.map((deliverable) => (
            <li key={deliverable} className="card p-4">
              {deliverable}
            </li>
          ))}
        </ul>
      </section>

      <section className="container py-10">
        <h2 className="text-2xl font-medium">Process</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.slice(0, 6).map((step) => (
            <article key={step.number} className="card p-4">
              <p className="text-xs text-[var(--accent-light)]">{step.number}</p>
              <h3 className="mt-2 font-medium">{step.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <FaqAccordion faqs={faqs} />
      <CtaBanner />
    </>
  );
}
