import { notFound } from "next/navigation";

import { IndustryPageTemplate } from "@/components/templates/IndustryPageTemplate";
import { INDUSTRY_PAGE_COPY } from "@/lib/content/pageCopy";
import { getAllCaseStudies } from "@/lib/sanity/fetch";

export async function renderIndustryPage(slug: string) {
  const copy = INDUSTRY_PAGE_COPY[slug];

  if (!copy) {
    notFound();
  }

  const caseStudy = (await getAllCaseStudies()).find((item) => item.sector === slug) || (await getAllCaseStudies())[0];

  return (
    <IndustryPageTemplate
      hero={copy.hero}
      sector={copy.sector}
      problems={copy.problems}
      solutions={copy.solutions}
      productModules={copy.productModules}
      caseStudy={caseStudy}
      services={copy.services}
    />
  );
}
