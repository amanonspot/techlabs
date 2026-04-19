import { cache } from "react";

import type { GlobalSettings, HomePageQueryResult, CaseStudy, BlogArticle, FaqEntry } from "@/types";
import { INDUSTRIES, SERVICES } from "@/lib/content";
import { hasSanityConfig, sanityClient } from "./client";
import {
  BLOG_ARTICLE_QUERY,
  BLOG_LISTING_QUERY,
  CASE_STUDIES_QUERY,
  CASE_STUDY_QUERY,
  FAQ_QUERY,
  GLOBAL_SETTINGS_QUERY,
  HOMEPAGE_QUERY,
} from "./queries";

async function query<T>(groq: string, params: Record<string, unknown> = {}): Promise<T | null> {
  if (!hasSanityConfig) {
    return null;
  }

  try {
    const data = await sanityClient.fetch<T>(groq, params, {
      next: { revalidate: 60 },
    });
    return data;
  } catch (error) {
    console.error("Sanity fetch failed", error);
    return null;
  }
}

export const getGlobalSettings = cache(async (): Promise<GlobalSettings> => {
  const data = await query<GlobalSettings>(GLOBAL_SETTINGS_QUERY);
  return (
    data || {
      navCtaText: "Book a Strategy Call",
      navCtaUrl: "/contact",
      contactEmail: "hello@spototechlabs.com",
      footerTagline: "Design, build, grow, and scale with one accountable partner.",
      announcementBar: {
        active: true,
        text: "Now booking strategy calls for Q2 delivery",
        url: "/contact",
      },
    }
  );
});

export const getHomePageData = cache(async (): Promise<HomePageQueryResult> => {
  const data = await query<HomePageQueryResult>(HOMEPAGE_QUERY);

  if (data) {
    return data;
  }

  return {
    featuredCaseStudies: [],
    latestPosts: [],
    featuredFaqs: [
      {
        _id: "faq-1",
        question: "How quickly can we launch?",
        answer: [{ _type: "block", children: [{ _type: "span", text: "Most MVP scopes launch in 8-12 weeks." }] }],
        category: "process",
      },
    ],
    testimonials: [
      {
        _id: "testimonial-1",
        quote: "SpotoTechLabs became our growth and product team in one.",
        authorName: "CMO",
        authorTitle: "D2C Brand",
        company: "Confidential",
      },
    ],
  };
});

export const getAllCaseStudies = cache(async (): Promise<CaseStudy[]> => {
  const data = await query<CaseStudy[]>(CASE_STUDIES_QUERY);
  if (data?.length) {
    return data;
  }

  return [
    {
      _id: "cs-events",
      clientDescriptor: "Regional live events organizer",
      sector: "events-concerts",
      slug: { current: "regional-events-platform" },
      services: ["software-development", "growth-marketing"],
      headline: "Ticket conversion up 38% with a full event operations rebuild",
      outcomes: [
        { label: "Ticket conversion", value: "+38%", trend: "up" },
        { label: "Repeat attendance", value: "+22%", trend: "up" },
      ],
      excerpt: "Unified ticketing, organizer dashboard, and post-event retention flows.",
      deliverables: ["Ticketing flow", "Organizer dashboard", "CRM segments"],
    },
  ];
});

export const getCaseStudyBySlug = cache(async (slug: string): Promise<CaseStudy | null> => {
  const data = await query<CaseStudy>(CASE_STUDY_QUERY, { slug });
  if (data) {
    return data;
  }

  const fallback = (await getAllCaseStudies()).find((item) => item.slug.current === slug);
  return fallback || null;
});

export const getAllPosts = cache(async (): Promise<BlogArticle[]> => {
  const data = await query<BlogArticle[]>(BLOG_LISTING_QUERY);
  if (data?.length) {
    return data;
  }

  return [
    {
      _id: "post-1",
      title: "How to build a ticketing app without killing conversion",
      slug: { current: "build-ticketing-app-conversion" },
      excerpt: "A practical blueprint for product, operations, and growth teams.",
      category: "industry",
      publishedAt: new Date().toISOString(),
    },
  ];
});

export const getPostBySlug = cache(async (slug: string): Promise<BlogArticle | null> => {
  const data = await query<BlogArticle>(BLOG_ARTICLE_QUERY, { slug });
  if (data) {
    return data;
  }

  const fallback = (await getAllPosts()).find((item) => item.slug.current === slug);
  return fallback || null;
});

export const getFaqs = cache(async (): Promise<FaqEntry[]> => {
  const data = await query<FaqEntry[]>(FAQ_QUERY);

  if (data?.length) {
    return data;
  }

  return [
    {
      _id: "faq-default-1",
      question: "Do you only build websites?",
      answer: [{ _type: "block", children: [{ _type: "span", text: "No. We handle product, development, cloud, and growth systems." }] }],
      category: "services",
      sortOrder: 1,
      active: true,
    },
    {
      _id: "faq-default-2",
      question: "Can you support enterprise teams?",
      answer: [{ _type: "block", children: [{ _type: "span", text: "Yes, including regulated industries and complex integrations." }] }],
      category: "industries",
      sortOrder: 2,
      active: true,
    },
  ];
});

export function getServiceBySlug(slug: string) {
  return SERVICES.find((service) => service.slug === slug) || null;
}

export function getIndustryBySlug(slug: string) {
  return INDUSTRIES.find((industry) => industry.slug === slug) || null;
}
