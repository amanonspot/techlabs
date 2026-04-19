import { z } from "zod";

export const serviceOptions = [
  "software-product-design",
  "software-development",
  "growth-marketing",
  "lead-generation",
  "cloud-devops",
] as const;

export const industryOptions = [
  "events-concerts",
  "d2c-brands",
  "healthcare",
  "hospitals",
  "real-estate",
  "wellness",
  "skincare",
  "manufacturing",
  "hr-firms",
  "education",
  "accounting",
] as const;

export const companySizeOptions = [
  "1-10",
  "11-50",
  "51-200",
  "201-500",
  "500+",
] as const;

export const timelineOptions = ["asap", "1-3-months", "3-6-months", "6+-months"] as const;

export const budgetOptions = [
  "under-10k",
  "10k-25k",
  "25k-50k",
  "50k-100k",
  "100k+",
] as const;

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Enter a valid email"),
  company: z.string().min(2, "Company is required"),
  companySize: z.enum(companySizeOptions),
  industry: z.enum(industryOptions),
  servicesNeeded: z.array(z.enum(serviceOptions)).min(1, "Select at least one service"),
  timeline: z.enum(timelineOptions),
  budget: z.enum(budgetOptions),
  description: z.string().min(10, "Please add a short description"),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
