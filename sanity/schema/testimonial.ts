import { defineField, defineType } from "sanity";

export default defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "quote", type: "text", validation: (rule) => rule.required() }),
    defineField({ name: "authorName", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "authorTitle", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "company", type: "string" }),
    defineField({ name: "avatar", type: "image", options: { hotspot: true } }),
    defineField({ name: "industry", type: "string" }),
    defineField({ name: "service", type: "string" }),
    defineField({ name: "active", type: "boolean", initialValue: true }),
  ],
});
