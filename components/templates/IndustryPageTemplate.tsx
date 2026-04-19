import { CtaBanner } from "@/components/sections/CtaBanner";
import { CaseStudyCard } from "@/components/cards/CaseStudyCard";
import { Tag } from "@/components/ui/Tag";
import type { CaseStudy } from "@/types";

interface IndustryPageTemplateProps {
  hero: { headline: string; subheadline: string };
  sector: string;
  problems: { title: string; description: string }[];
  solutions: { title: string; description: string }[];
  productModules?: { title: string; items: string[] }[];
  caseStudy: CaseStudy;
  services: string[];
}

export function IndustryPageTemplate({
  hero,
  sector,
  problems,
  solutions,
  productModules,
  caseStudy,
  services,
}: IndustryPageTemplateProps) {
  return (
    <>
      <section className="container py-16">
        <Tag>{sector}</Tag>
        <h1 className="mt-3 text-4xl font-semibold">{hero.headline}</h1>
        <p className="mt-3 max-w-3xl text-[var(--text-secondary)]">{hero.subheadline}</p>
      </section>

      <section className="container py-10">
        <h2 className="text-2xl font-medium">Common challenges</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {problems.map((problem) => (
            <article key={problem.title} className="card p-4">
              <h3 className="font-medium">{problem.title}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{problem.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container py-10">
        <h2 className="text-2xl font-medium">Solution modules</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {solutions.map((solution) => (
            <article key={solution.title} className="card p-4">
              <h3 className="font-medium">{solution.title}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{solution.description}</p>
            </article>
          ))}
        </div>
      </section>

      {productModules?.length ? (
        <section className="container py-10">
          <h2 className="text-2xl font-medium">Product modules</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {productModules.map((module) => (
              <article key={module.title} className="card p-4">
                <h3 className="font-medium">{module.title}</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--text-secondary)]">
                  {module.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="container py-10">
        <h2 className="text-2xl font-medium">Related services</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {services.map((service) => (
            <Tag key={service}>{service}</Tag>
          ))}
        </div>
      </section>

      <section className="container py-10">
        <h2 className="text-2xl font-medium">Case study highlight</h2>
        <div className="mt-6 max-w-3xl">
          <CaseStudyCard item={caseStudy} />
        </div>
      </section>

      <CtaBanner headline="Get a proposal for your industry roadmap" />
    </>
  );
}
