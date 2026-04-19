import { buildMetadata } from "@/lib/metadata";
import { renderIndustryPage } from "../_page";

export const metadata = buildMetadata({ title: "Accounting Solutions", description: "Workflow and client systems for accounting enterprises.", path: "/industries/accounting" });

export default function AccountingPage() {
  return renderIndustryPage("accounting");
}
