import { buildMetadata } from "@/lib/metadata";
import { renderIndustryPage } from "../_page";

export const metadata = buildMetadata({ title: "Real Estate Solutions", description: "Lead and sales systems for real estate teams.", path: "/industries/real-estate" });

export default function RealEstatePage() {
  return renderIndustryPage("real-estate");
}
