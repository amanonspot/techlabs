import { Suspense } from "react";

import { CaseStudyGrid } from "@/components/work/CaseStudyGrid";
import { getAllCaseStudies } from "@/lib/sanity/fetch";
import { buildMetadata } from "@/lib/metadata";

export const revalidate = 60;

export const metadata = buildMetadata({
  title: "Work",
  description: "Case studies across product, engineering, cloud, and growth transformations.",
  path: "/work",
});

export default async function WorkPage() {
  const items = await getAllCaseStudies();

  return (
    <section className="container py-16">
      <h1 className="text-4xl font-semibold">Work</h1>
      <p className="mt-3 max-w-3xl text-[var(--text-secondary)]">Filter by sector and services to find relevant transformation stories.</p>
      <Suspense fallback={<p className="mt-6 text-sm text-[var(--text-secondary)]">Loading filters...</p>}>
        <CaseStudyGrid items={items} />
      </Suspense>
    </section>
  );
}
