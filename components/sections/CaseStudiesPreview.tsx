import type { CaseStudy } from "@/types";
import { CaseStudyCard } from "@/components/cards/CaseStudyCard";

interface CaseStudiesPreviewProps {
  cases: CaseStudy[];
}

export function CaseStudiesPreview({ cases }: CaseStudiesPreviewProps) {
  return (
    <section className="container py-16">
      <h2 className="text-3xl font-medium">Proof from recent builds</h2>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {cases.map((item) => (
          <CaseStudyCard key={item._id} item={item} />
        ))}
      </div>
    </section>
  );
}
