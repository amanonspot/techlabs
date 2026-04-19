import { buildMetadata } from "@/lib/metadata";
import { renderIndustryPage } from "../_page";

export const metadata = buildMetadata({ title: "Skincare Solutions", description: "D2C and retention systems for skincare brands.", path: "/industries/skincare" });

export default function SkincarePage() {
  return renderIndustryPage("skincare");
}
