import { buildMetadata } from "@/lib/metadata";
import { renderIndustryPage } from "../_page";

export const metadata = buildMetadata({ title: "Hospital Solutions", description: "Operational and patient experience systems for hospitals.", path: "/industries/hospitals" });

export default function HospitalsPage() {
  return renderIndustryPage("hospitals");
}
