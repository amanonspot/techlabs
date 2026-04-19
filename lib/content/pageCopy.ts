export const SERVICE_PAGE_COPY: Record<
  string,
  {
    title: string;
    promise: string;
    problems: string[];
    deliverables: string[];
  }
> = {
  "product-design": {
    title: "Software Product Design",
    promise: "User-centered product design that improves trust, usability, and conversion.",
    problems: [
      "Unclear user journeys reduce conversion.",
      "Inconsistent UI slows product velocity.",
      "Poor information architecture increases support load.",
    ],
    deliverables: ["UX audits", "Wireframes", "Interactive prototypes", "Design systems", "Handoff-ready UI specs"],
  },
  "software-development": {
    title: "Software Development",
    promise: "From MVPs to enterprise platforms, shipped with scale and maintainability in mind.",
    problems: [
      "Legacy architecture limiting feature speed.",
      "No stable API and data boundaries.",
      "Slow deployments and fragile releases.",
    ],
    deliverables: ["Web applications", "API platforms", "Internal tools", "CI/CD pipelines", "Observability setup"],
  },
  "growth-marketing": {
    title: "Growth Marketing",
    promise: "Build repeatable funnels, lifecycle programs, and conversion systems.",
    problems: [
      "Paid traffic with low conversion rates.",
      "Weak attribution and campaign feedback loops.",
      "No lifecycle retention engine.",
    ],
    deliverables: ["Funnel strategy", "CRO experiments", "Lifecycle automation", "Analytics dashboards", "CRM integration"],
  },
  "lead-generation": {
    title: "Lead Generation",
    promise: "Turn outbound and inbound into a predictable qualified pipeline.",
    problems: [
      "Disconnected prospecting and messaging workflows.",
      "Poor lead qualification criteria.",
      "Low meeting-booked conversion.",
    ],
    deliverables: ["ICP and segmentation", "Outreach systems", "Campaign copy", "Sequence automation", "Booking funnels"],
  },
  "cloud-devops": {
    title: "Cloud & DevOps",
    promise: "Infrastructure and delivery systems that scale safely and efficiently.",
    problems: ["Frequent deployment regressions.", "Lack of visibility into production issues.", "Cloud cost sprawl and weak governance."],
    deliverables: ["Cloud architecture", "CI/CD setup", "Monitoring and alerting", "Security baseline", "Cost optimization"],
  },
};

export const INDUSTRY_PAGE_COPY: Record<
  string,
  {
    hero: { headline: string; subheadline: string };
    sector: string;
    problems: { title: string; description: string }[];
    solutions: { title: string; description: string }[];
    services: string[];
    productModules?: { title: string; items: string[] }[];
  }
> = {
  "events-concerts": {
    hero: {
      headline: "End-to-end digital infrastructure for live events and concert organizers.",
      subheadline: "Ticketing, venue operations, entry control, and promoter workflows unified in one growth-ready stack.",
    },
    sector: "Events & concerts",
    problems: [
      { title: "Scattered ticketing", description: "Multiple systems create inconsistent reporting and poor customer experience." },
      { title: "Venue bottlenecks", description: "Entry queues and reconciliation delays impact on-ground operations." },
      { title: "Low retention", description: "No post-event audience segmentation or lifecycle engagement." },
    ],
    solutions: [
      { title: "Ticketing web and mobile", description: "Optimized purchase flow with QR passes, promos, and dynamic pricing." },
      { title: "POS and inventory", description: "Venue sales with real-time sync for merchandise and F&B workflows." },
      { title: "Entry management", description: "Multi-gate scanning with duplicate detection and live occupancy dashboards." },
      { title: "Organizer dashboard", description: "Revenue, promoter, and attendance insights in one operational cockpit." },
    ],
    services: ["software-development", "growth-marketing", "lead-generation"],
    productModules: [
      {
        title: "Ticketing Web & Mobile App",
        items: ["Seat selection", "Payments", "QR tickets", "Wallet passes", "Pricing tiers"],
      },
      {
        title: "POS System for Venues",
        items: ["iPad POS", "Inventory sync", "Offline mode", "Cash/card/UPI"],
      },
      {
        title: "Entry Management System",
        items: ["QR scanning", "Capacity controls", "Fraud alerts", "Attendance analytics"],
      },
      {
        title: "Organizer Dashboard",
        items: ["Sales analytics", "Promoter links", "Commissions", "Audience blasts"],
      },
    ],
  },
  "d2c-brands": {
    hero: {
      headline: "High-converting e-commerce experiences with operational intelligence built in.",
      subheadline: "From storefront conversion to inventory and influencer attribution, we design full-funnel systems.",
    },
    sector: "D2C brands",
    problems: [
      { title: "Conversion drop-off", description: "Traffic does not translate into predictable checkout completion." },
      { title: "Inventory blind spots", description: "Operations teams lack real-time stock and aging visibility." },
      { title: "Attribution gaps", description: "Influencer contribution and payout logic remain manual." },
    ],
    solutions: [
      { title: "Storefront and checkout UX", description: "Quiz funnels, social proof, bundles, and subscription flows." },
      { title: "Inventory systems", description: "Warehouse sync, reorder automation, and supplier visibility." },
      { title: "Influencer performance", description: "Tracking links, commission engine, and ROI dashboards." },
    ],
    services: ["product-design", "software-development", "growth-marketing"],
    productModules: [
      {
        title: "Storefront & Checkout UX",
        items: ["PDP optimization", "Upsells", "Subscriptions", "WhatsApp recovery"],
      },
      {
        title: "Inventory Management System",
        items: ["Variant stock", "Supplier alerts", "Dead-stock reporting", "PO workflows"],
      },
      {
        title: "Influencer Sales Management",
        items: ["Unique links", "Campaign attribution", "Payout tracking", "ROI reporting"],
      },
    ],
  },
};

const genericIndustries = [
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

for (const slug of genericIndustries) {
  INDUSTRY_PAGE_COPY[slug] = {
    hero: {
      headline: `Digital systems for ${slug.replace("-", " ")} teams`,
      subheadline: "Operational clarity, better customer journeys, and measurable growth outcomes.",
    },
    sector: slug,
    problems: [
      { title: "Fragmented systems", description: "Disconnected tools reduce team velocity and reporting confidence." },
      { title: "Poor user experience", description: "Customers face unnecessary friction across key journeys." },
      { title: "Weak growth loop", description: "Acquisition and retention channels are not integrated into execution." },
    ],
    solutions: [
      { title: "Experience architecture", description: "Journey redesign aligned with business goals and conversion metrics." },
      { title: "Platform modernization", description: "Reliable web, mobile, and internal system foundations." },
      { title: "Growth infrastructure", description: "Lifecycle automation and analytics for faster iteration." },
    ],
    services: ["product-design", "software-development", "cloud-devops"],
  };
}
