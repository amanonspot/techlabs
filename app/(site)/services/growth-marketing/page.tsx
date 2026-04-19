import { buildMetadata } from "@/lib/metadata";
import { renderServicePage } from "../_page";

export const metadata = buildMetadata({
  title: "Growth Marketing",
  description: "Funnel strategy, CRO, and lifecycle automation for measurable revenue growth.",
  path: "/services/growth-marketing",
});

export default function GrowthMarketingPage() {
  return renderServicePage("growth-marketing");
}
