import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { getFaqs } from "@/lib/sanity/fetch";
import { buildMetadata } from "@/lib/metadata";

export const revalidate = 60;

export const metadata = buildMetadata({
  title: "FAQ",
  description: "Answers on process, pricing, delivery, and growth implementation.",
  path: "/insights/faq",
});

export default async function FaqPage() {
  const faqs = await getFaqs();

  return (
    <section className="container py-16">
      <h1 className="text-4xl font-semibold">FAQ</h1>
      <FaqAccordion faqs={faqs} />
    </section>
  );
}
