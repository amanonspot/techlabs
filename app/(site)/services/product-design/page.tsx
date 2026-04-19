import { buildMetadata } from "@/lib/metadata";
import { renderServicePage } from "../_page";

export const metadata = buildMetadata({
  title: "Software Product Design",
  description: "UX research, product design systems, and high-conversion interface delivery.",
  path: "/services/product-design",
});

export default function ProductDesignPage() {
  return renderServicePage("product-design");
}
