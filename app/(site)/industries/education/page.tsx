import { buildMetadata } from "@/lib/metadata";
import { renderIndustryPage } from "../_page";

export const metadata = buildMetadata({ title: "Education Solutions", description: "Admissions and student experience systems for institutions.", path: "/industries/education" });

export default function EducationPage() {
  return renderIndustryPage("education");
}
