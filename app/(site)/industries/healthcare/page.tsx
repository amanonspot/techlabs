import { buildMetadata } from "@/lib/metadata";
import { renderIndustryPage } from "../_page";

export const metadata = buildMetadata({ title: "Healthcare Solutions", description: "Digital systems for healthcare delivery.", path: "/industries/healthcare" });

export default function HealthcarePage() {
  return renderIndustryPage("healthcare");
}
