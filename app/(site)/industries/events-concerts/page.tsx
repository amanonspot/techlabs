import { buildMetadata } from "@/lib/metadata";
import { renderIndustryPage } from "../_page";

export const metadata = buildMetadata({
  title: "Events and Concerts Industry Solutions",
  description: "Ticketing, venue POS, entry systems, and organizer dashboards for live event growth.",
  path: "/industries/events-concerts",
});

export default function EventsConcertsPage() {
  return renderIndustryPage("events-concerts");
}
