import { defineField, defineType } from "sanity";

export default defineType({
  name: "teamMember",
  title: "Team Member",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "role", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "bio", type: "text" }),
    defineField({ name: "headshot", type: "image", options: { hotspot: true } }),
    defineField({ name: "linkedinUrl", type: "url" }),
    defineField({ name: "displayOrder", type: "number", initialValue: 1 }),
    defineField({ name: "active", type: "boolean", initialValue: true }),
  ],
});
