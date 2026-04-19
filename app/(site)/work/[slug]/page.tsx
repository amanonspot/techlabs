import { notFound } from "next/navigation";

import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PortableTextRenderer } from "@/components/ui/PortableTextRenderer";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/sanity/fetch";
import { buildMetadata } from "@/lib/metadata";

interface CaseStudyDetailPageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const items = await getAllCaseStudies();
  return items.map((item) => ({ slug: item.slug.current }));
}

export async function generateMetadata({ params }: CaseStudyDetailPageProps) {
  const item = await getCaseStudyBySlug(params.slug);

  if (!item) {
    return buildMetadata({
      title: "Case Study",
      description: "Case study details",
      path: `/work/${params.slug}`,
    });
  }

  return buildMetadata({
    title: item.headline,
    description: item.excerpt || "Case study detail.",
    path: `/work/${params.slug}`,
  });
}

export default async function CaseStudyDetailPage({ params }: CaseStudyDetailPageProps) {
  const item = await getCaseStudyBySlug(params.slug);

  if (!item) {
    notFound();
  }

  return (
    <>
      <section className="container py-16">
        <h1 className="text-4xl font-semibold">{item.headline}</h1>
        <p className="mt-3 text-[var(--text-secondary)]">{item.clientDescriptor}</p>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <article className="card p-4">
            <h3 className="text-sm text-[var(--text-muted)]">Sector</h3>
            <p className="mt-2">{item.sector}</p>
          </article>
          <article className="card p-4">
            <h3 className="text-sm text-[var(--text-muted)]">Services</h3>
            <p className="mt-2">{item.services.join(", ")}</p>
          </article>
          <article className="card p-4">
            <h3 className="text-sm text-[var(--text-muted)]">Deliverables</h3>
            <p className="mt-2">{item.deliverables?.length || 0}</p>
          </article>
        </div>
      </section>

      {item.businessChallenge ? (
        <section className="container py-10">
          <h2 className="text-2xl font-medium">Business challenge</h2>
          <PortableTextRenderer value={item.businessChallenge} />
        </section>
      ) : null}

      <section className="container py-10">
        <h2 className="text-2xl font-medium">Outcomes</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {item.outcomes.map((outcome) => (
            <AnimatedCounter key={outcome.label} value={outcome.value} label={outcome.label} />
          ))}
        </div>
      </section>

      <CtaBanner headline="Want results like these?" />
    </>
  );
}
