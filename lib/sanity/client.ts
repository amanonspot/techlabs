import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const hasSanityConfig = Boolean(projectId);

export const sanityClient = createClient({
  projectId: projectId || "demo",
  dataset,
  apiVersion: "2024-10-01",
  useCdn: true,
  token: process.env.SANITY_API_TOKEN,
  perspective: "published",
});
