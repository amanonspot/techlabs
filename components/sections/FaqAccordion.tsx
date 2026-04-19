import type { FaqEntry } from "@/types";
import { PortableTextRenderer } from "@/components/ui/PortableTextRenderer";

interface FaqAccordionProps {
  faqs: FaqEntry[];
}

export function FaqAccordion({ faqs }: FaqAccordionProps) {
  const grouped = faqs.reduce<Record<string, FaqEntry[]>>((acc, faq) => {
    const key = faq.category || "general";
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(faq);
    return acc;
  }, {});

  return (
    <section className="container py-16">
      <h2 className="text-3xl font-medium">Frequently asked questions</h2>
      <div className="mt-8 space-y-10">
        {Object.entries(grouped).map(([category, entries]) => (
          <div key={category}>
            <h3 className="mb-3 text-sm uppercase tracking-[0.08em] text-[var(--text-muted)]">{category}</h3>
            <div className="space-y-3">
              {entries.map((faq) => (
                <details key={faq._id} className="card p-4">
                  <summary className="cursor-pointer font-medium">{faq.question}</summary>
                  <div className="answer overflow-hidden">
                    <PortableTextRenderer value={faq.answer} />
                  </div>
                </details>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
