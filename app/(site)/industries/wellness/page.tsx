import { buildMetadata } from "@/lib/metadata";
import { renderIndustryPage } from "../_page";

export const metadata = buildMetadata({ title: "Wellness Solutions", description: "Digital growth systems for wellness businesses.", path: "/industries/wellness" });

export default function WellnessPage() {
  return renderIndustryPage("wellness");
}
