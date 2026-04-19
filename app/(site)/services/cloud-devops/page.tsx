import { buildMetadata } from "@/lib/metadata";
import { renderServicePage } from "../_page";

export const metadata = buildMetadata({
  title: "Cloud and DevOps",
  description: "Cloud architecture, CI/CD pipelines, and reliability engineering for scale.",
  path: "/services/cloud-devops",
});

export default function CloudDevopsPage() {
  return renderServicePage("cloud-devops");
}
