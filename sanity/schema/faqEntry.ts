import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "faqEntry",
  title: "FAQ Entry",
  type: "document",
  fields: [
    defineField({ name: "question", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "answer",
      type: "array",
      of: [defineArrayMember({ type: "block" })],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      type: "string",
      options: {
        list: ["process", "pricing", "services", "industries", "cloud", "growth"],
      },
    }),
    defineField({ name: "sortOrder", type: "number", initialValue: 1 }),
    defineField({ name: "active", type: "boolean", initialValue: true }),
  ],
});
