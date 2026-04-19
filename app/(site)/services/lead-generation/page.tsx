import { buildMetadata } from "@/lib/metadata";
import { renderServicePage } from "../_page";

export const metadata = buildMetadata({
  title: "Lead Generation",
  description: "Outbound and inbound pipeline systems that improve qualified meeting volume.",
  path: "/services/lead-generation",
});

export default function LeadGenerationPage() {
  return renderServicePage("lead-generation");
}
