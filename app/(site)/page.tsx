import { CaseStudiesPreview } from "@/components/sections/CaseStudiesPreview";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { HeroSection } from "@/components/sections/HeroSection";
import { IndustriesGrid } from "@/components/sections/IndustriesGrid";
import { InsightsPreview } from "@/components/sections/InsightsPreview";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { ProcessStrip } from "@/components/sections/ProcessStrip";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { TechStack } from "@/components/sections/TechStack";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { getHomePageData } from "@/lib/sanity/fetch";
import { buildMetadata } from "@/lib/metadata";

export const revalidate = 60;

export const metadata = buildMetadata({
  title: "Digital Growth & Software Partner",
  description:
    "SpotoTechLabs designs, builds, and scales software and growth systems for businesses across India, GCC, UK, and the US.",
  path: "/",
});

export default async function HomePage() {
  const data = await getHomePageData();

  return (
    <>
      <HeroSection
        headline="We design, build, grow & scale digital businesses."
        subheadline="We diagnose business friction, build better experiences, deploy scalable systems, and drive measurable lead generation."
        primaryCta={{ label: "Book a Strategy Call", href: "/contact" }}
        secondaryCta={{ label: "See Our Work", href: "/work" }}
        backgroundType="gradient"
      />
      <MarqueeStrip
        items={[
          "Product Design",
          "Software Development",
          "Growth Marketing",
          "Lead Generation",
          "Cloud & DevOps",
          "India",
          "GCC",
          "UK",
          "US",
        ]}
      />
      <ServicesGrid />
      <IndustriesGrid />
      <CaseStudiesPreview cases={data.featuredCaseStudies} />
      <WhyUsSection />
      <ProcessStrip />
      <TechStack />
      <TestimonialsSection testimonials={data.testimonials} />
      <InsightsPreview posts={data.latestPosts} />
      <FaqAccordion faqs={data.featuredFaqs} />
      <CtaBanner />
    </>
  );
}
