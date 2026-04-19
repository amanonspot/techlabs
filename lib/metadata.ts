import type { Metadata } from "next";

interface MetadataParams {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}

export function buildMetadata({ title, description, path, ogImage }: MetadataParams): Metadata {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://spototechlabs.com";

  return {
    title: `${title} | SpotoTechLabs`,
    description,
    alternates: {
      canonical: `${siteUrl}${path}`,
    },
    openGraph: {
      title: `${title} | SpotoTechLabs`,
      description,
      url: `${siteUrl}${path}`,
      siteName: "SpotoTechLabs",
      images: [
        {
          url: ogImage || `${siteUrl}/og-default.png`,
          width: 1200,
          height: 630,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage || `${siteUrl}/og-default.png`],
    },
  };
}
