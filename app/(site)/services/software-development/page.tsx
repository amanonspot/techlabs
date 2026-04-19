import { buildMetadata } from "@/lib/metadata";
import { renderServicePage } from "../_page";

export const metadata = buildMetadata({
  title: "Software Development",
  description: "MVPs, platforms, APIs, and internal systems engineered for scale.",
  path: "/services/software-development",
});

export default function SoftwareDevelopmentPage() {
  return renderServicePage("software-development");
}
