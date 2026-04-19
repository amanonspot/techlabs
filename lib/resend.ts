import { Resend } from "resend";

import type { ContactFormValues } from "@/types";

interface IntegrationResult {
  ok: boolean;
  skipped?: boolean;
  message?: string;
}

export async function sendConfirmationEmail(payload: ContactFormValues): Promise<IntegrationResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !from) {
    return {
      ok: true,
      skipped: true,
      message: "Resend configuration missing. Skipped safely.",
    };
  }

  const resend = new Resend(apiKey);

  await resend.emails.send({
    from,
    to: payload.email,
    subject: "We got your strategy call request",
    html: `
      <div style="font-family: Inter, Arial, sans-serif; line-height: 1.6; color: #0f1117;">
        <h2>Thanks, ${payload.name}</h2>
        <p>We received your request and will respond within 24 hours.</p>
        <p><strong>Requested services:</strong> ${payload.servicesNeeded.join(", ")}</p>
        <p>SpotoTechLabs Team</p>
      </div>
    `,
  });

  return {
    ok: true,
  };
}
