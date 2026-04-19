import { buildMetadata } from "@/lib/metadata";
import { renderIndustryPage } from "../_page";

export const metadata = buildMetadata({ title: "HR Firm Solutions", description: "Recruitment and outreach systems for HR firms.", path: "/industries/hr-firms" });

export default function HRFirmsPage() {
  return renderIndustryPage("hr-firms");
}
