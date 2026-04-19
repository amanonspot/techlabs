export const HOMEPAGE_QUERY = `{
  "featuredCaseStudies": *[_type == "caseStudy" && featured == true] | order(publishedAt desc)[0...3],
  "latestPosts": *[_type == "blogArticle"] | order(publishedAt desc)[0...3],
  "featuredFaqs": *[_type == "faqEntry" && active == true] | order(sortOrder asc)[0...6],
  "testimonials": *[_type == "testimonial" && active == true] | order(_createdAt desc)[0...6]
}`;

export const CASE_STUDIES_QUERY = `*[_type == "caseStudy"] | order(publishedAt desc){
  _id,
  clientDescriptor,
  sector,
  services,
  outcomes,
  slug,
  heroImage,
  headline,
  excerpt
}`;

export const CASE_STUDY_QUERY = `*[_type == "caseStudy" && slug.current == $slug][0]`;

export const BLOG_LISTING_QUERY = `*[_type == "blogArticle"] | order(publishedAt desc)`;

export const BLOG_ARTICLE_QUERY = `*[_type == "blogArticle" && slug.current == $slug][0]`;

export const FAQ_QUERY = `*[_type == "faqEntry" && active == true] | order(category asc, sortOrder asc)`;

export const GLOBAL_SETTINGS_QUERY = `*[_type == "globalSettings"][0]`;

export const INDUSTRY_PAGE_QUERY = `*[_type == "industryPageContent" && slug.current == $slug][0]`;

export const SERVICE_PAGE_QUERY = `*[_type == "servicePageContent" && slug.current == $slug][0]`;
