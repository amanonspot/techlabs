"use client";

import { InlineWidget } from "react-calendly";

export function CalendlyEmbed() {
  return (
    <InlineWidget
      url={process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com"}
      styles={{ height: "720px" }}
      pageSettings={{
        hideEventTypeDetails: false,
        hideLandingPageDetails: false,
      }}
    />
  );
}
