import { buildMetadata } from "@/lib/metadata";
import { renderIndustryPage } from "../_page";

export const metadata = buildMetadata({
  title: "D2C Brand Solutions",
  description: "Conversion-focused commerce, inventory intelligence, and influencer attribution systems.",
  path: "/industries/d2c-brands",
});

export default function D2CBrandsPage() {
  return renderIndustryPage("d2c-brands");
}
