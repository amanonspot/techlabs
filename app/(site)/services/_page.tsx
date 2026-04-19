import { notFound } from "next/navigation";

import { ServicePageTemplate } from "@/components/templates/ServicePageTemplate";
import { SERVICE_PAGE_COPY } from "@/lib/content/pageCopy";
import { getFaqs } from "@/lib/sanity/fetch";

export async function renderServicePage(slug: string) {
  const copy = SERVICE_PAGE_COPY[slug];

  if (!copy) {
    notFound();
  }

  const faqs = (await getFaqs()).filter((faq) => ["services", "process", "pricing"].includes(faq.category));

  return <ServicePageTemplate title={copy.title} promise={copy.promise} problems={copy.problems} deliverables={copy.deliverables} faqs={faqs} />;
}
