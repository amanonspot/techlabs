import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "blogArticle",
  title: "Blog Article",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({ name: "excerpt", type: "text", rows: 3, validation: (rule) => rule.max(160) }),
    defineField({
      name: "body",
      type: "array",
      of: [defineArrayMember({ type: "block" })],
    }),
    defineField({ name: "author", type: "reference", to: [{ type: "teamMember" }] }),
    defineField({
      name: "category",
      type: "string",
      options: {
        list: ["design", "development", "growth", "cloud", "industry", "lead-gen"],
      },
    }),
    defineField({ name: "publishedAt", type: "datetime" }),
    defineField({
      name: "featuredImage",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", type: "string", validation: (rule) => rule.required() })],
    }),
    defineField({ name: "seoTitle", type: "string" }),
    defineField({ name: "seoDescription", type: "text" }),
    defineField({
      name: "ogImage",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", type: "string" })],
    }),
    defineField({ name: "tags", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "featured", type: "boolean", initialValue: false }),
  ],
});
