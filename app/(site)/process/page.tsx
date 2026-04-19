import { CtaBanner } from "@/components/sections/CtaBanner";
import { ProcessStrip } from "@/components/sections/ProcessStrip";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Process",
  description: "Our 8-step design, delivery, and growth process.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <section className="container py-16">
        <h1 className="text-4xl font-semibold">Process</h1>
        <p className="mt-3 max-w-3xl text-[var(--text-secondary)]">
          Discovery through optimization with clear deliverables and ownership at every step.
        </p>
      </section>
      <ProcessStrip />
      <CtaBanner />
    </>
  );
}
