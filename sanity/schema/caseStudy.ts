import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "caseStudy",
  title: "Case Study",
  type: "document",
  fields: [
    defineField({ name: "clientDescriptor", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "sector", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "clientDescriptor" }, validation: (rule) => rule.required() }),
    defineField({ name: "services", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "headline", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "excerpt", type: "text" }),
    defineField({ name: "businessChallenge", type: "array", of: [defineArrayMember({ type: "block" })] }),
    defineField({ name: "operationalChallenge", type: "array", of: [defineArrayMember({ type: "block" })] }),
    defineField({ name: "userProblem", type: "array", of: [defineArrayMember({ type: "block" })] }),
    defineField({ name: "strategicResponse", type: "array", of: [defineArrayMember({ type: "block" })] }),
    defineField({ name: "designResponse", type: "array", of: [defineArrayMember({ type: "block" })] }),
    defineField({ name: "technicalResponse", type: "array", of: [defineArrayMember({ type: "block" })] }),
    defineField({ name: "growthResponse", type: "array", of: [defineArrayMember({ type: "block" })] }),
    defineField({
      name: "outcomes",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", type: "string" }),
            defineField({ name: "value", type: "string" }),
            defineField({ name: "trend", type: "string", options: { list: ["up", "down", "neutral"] } }),
          ],
        }),
      ],
    }),
    defineField({ name: "deliverables", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "techStack", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({
      name: "heroImage",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", type: "string" })],
    }),
    defineField({ name: "galleryImages", type: "array", of: [defineArrayMember({ type: "image" })] }),
    defineField({ name: "testimonialQuote", type: "text" }),
    defineField({ name: "testimonialName", type: "string" }),
    defineField({ name: "testimonialTitle", type: "string" }),
    defineField({ name: "testimonialAvatar", type: "image" }),
    defineField({
      name: "relatedCaseStudies",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "caseStudy" }] })],
    }),
    defineField({ name: "publishedAt", type: "datetime" }),
    defineField({ name: "featured", type: "boolean", initialValue: false }),
  ],
});
