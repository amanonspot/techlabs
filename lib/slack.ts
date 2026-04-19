import type { ContactFormValues } from "@/types";

interface IntegrationResult {
  ok: boolean;
  skipped?: boolean;
  message?: string;
}

export async function notifySlack(payload: ContactFormValues): Promise<IntegrationResult> {
  const webhook = process.env.SLACK_WEBHOOK_URL;

  if (!webhook) {
    return {
      ok: true,
      skipped: true,
      message: "Slack webhook missing. Skipped safely.",
    };
  }

  const response = await fetch(webhook, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: "New SpotoTechLabs strategy lead",
      blocks: [
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: `*New lead*\n*Name:* ${payload.name}\n*Email:* ${payload.email}\n*Company:* ${payload.company}`,
          },
        },
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: `*Industry:* ${payload.industry}\n*Services:* ${payload.servicesNeeded.join(", ")}\n*Timeline:* ${payload.timeline}\n*Budget:* ${payload.budget}`,
          },
        },
      ],
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Slack notify failed (${response.status}): ${body}`);
  }

  return {
    ok: true,
  };
}
