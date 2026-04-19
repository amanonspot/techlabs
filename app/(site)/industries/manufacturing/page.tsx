import { buildMetadata } from "@/lib/metadata";
import { renderIndustryPage } from "../_page";

export const metadata = buildMetadata({ title: "Manufacturing Solutions", description: "Operational digitization for manufacturing teams.", path: "/industries/manufacturing" });

export default function ManufacturingPage() {
  return renderIndustryPage("manufacturing");
}
