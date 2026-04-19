import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "servicePageContent",
  title: "Service Page Content",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
    defineField({ name: "heroHeadline", type: "string" }),
    defineField({
      name: "body",
      type: "array",
      of: [defineArrayMember({ type: "block" })],
    }),
    defineField({ name: "deliverables", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "ctaText", type: "string" }),
  ],
});
