export interface SanityImage {
  _type?: "image";
  asset?: {
    _ref?: string;
    _type?: "reference";
  };
  alt?: string;
}

export interface BlogArticle {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  body?: unknown[];
  category?: string;
  publishedAt?: string;
  featuredImage?: SanityImage;
  seoTitle?: string;
  seoDescription?: string;
  tags?: string[];
  featured?: boolean;
}

export interface FaqEntry {
  _id: string;
  question: string;
  answer: unknown[];
  category: string;
  sortOrder?: number;
  active?: boolean;
}

export interface CaseStudyOutcome {
  label: string;
  value: string;
  trend?: "up" | "down" | "neutral";
}

export interface CaseStudy {
  _id: string;
  clientDescriptor: string;
  sector: string;
  slug: { current: string };
  services: string[];
  headline: string;
  excerpt?: string;
  businessChallenge?: unknown[];
  operationalChallenge?: unknown[];
  userProblem?: unknown[];
  strategicResponse?: unknown[];
  designResponse?: unknown[];
  technicalResponse?: unknown[];
  growthResponse?: unknown[];
  outcomes: CaseStudyOutcome[];
  deliverables?: string[];
  techStack?: string[];
  heroImage?: SanityImage;
  galleryImages?: SanityImage[];
  testimonialQuote?: string;
  testimonialName?: string;
  testimonialTitle?: string;
  relatedCaseStudies?: CaseStudy[];
  publishedAt?: string;
  featured?: boolean;
}

export interface Testimonial {
  _id: string;
  quote: string;
  authorName: string;
  authorTitle: string;
  company: string;
  industry?: string;
  service?: string;
  avatar?: SanityImage;
  active?: boolean;
}

export interface TeamMember {
  _id: string;
  name: string;
  role: string;
  bio?: string;
  linkedinUrl?: string;
  displayOrder?: number;
  headshot?: SanityImage;
  active?: boolean;
}

export interface GlobalSettings {
  navCtaText?: string;
  navCtaUrl?: string;
  announcementBar?: {
    active: boolean;
    text: string;
    url?: string;
  };
  contactEmail?: string;
  contactPhone?: string;
  socialLinkedIn?: string;
  socialTwitter?: string;
  socialInstagram?: string;
  officeLocations?: { city: string; address: string }[];
  footerTagline?: string;
}

export interface HomePageQueryResult {
  featuredCaseStudies: CaseStudy[];
  latestPosts: BlogArticle[];
  featuredFaqs: FaqEntry[];
  testimonials: Testimonial[];
}
