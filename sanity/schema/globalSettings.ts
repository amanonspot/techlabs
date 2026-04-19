import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "globalSettings",
  title: "Global Settings",
  type: "document",
  fields: [
    defineField({ name: "navCtaText", type: "string", initialValue: "Book a Strategy Call" }),
    defineField({ name: "navCtaUrl", type: "string", initialValue: "/contact" }),
    defineField({
      name: "announcementBar",
      type: "object",
      fields: [
        defineField({ name: "active", type: "boolean", initialValue: false }),
        defineField({ name: "text", type: "string" }),
        defineField({ name: "url", type: "string" }),
      ],
    }),
    defineField({ name: "contactEmail", type: "string" }),
    defineField({ name: "contactPhone", type: "string" }),
    defineField({ name: "socialLinkedIn", type: "url" }),
    defineField({ name: "socialTwitter", type: "url" }),
    defineField({ name: "socialInstagram", type: "url" }),
    defineField({
      name: "officeLocations",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "city", type: "string" }),
            defineField({ name: "address", type: "string" }),
          ],
        }),
      ],
    }),
    defineField({ name: "footerTagline", type: "string" }),
  ],
});
