import type { ContactFormValues } from "@/types";

interface IntegrationResult {
  ok: boolean;
  skipped?: boolean;
  message?: string;
}

export async function submitHubspotLead(payload: ContactFormValues): Promise<IntegrationResult> {
  const portalId = process.env.HUBSPOT_PORTAL_ID;
  const formGuid = process.env.HUBSPOT_FORM_GUID;

  if (!portalId || !formGuid) {
    return {
      ok: true,
      skipped: true,
      message: "HubSpot configuration missing. Skipped safely.",
    };
  }

  const [firstName, ...rest] = payload.name.trim().split(" ");
  const lastName = rest.join(" ");

  const response = await fetch(
    `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formGuid}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fields: [
          { name: "email", value: payload.email },
          { name: "firstname", value: firstName },
          { name: "lastname", value: lastName },
          { name: "company", value: payload.company },
          { name: "jobtitle", value: payload.companySize },
          { name: "hs_lead_status", value: payload.industry },
          {
            name: "message",
            value: [
              `Services: ${payload.servicesNeeded.join(", ")}`,
              `Timeline: ${payload.timeline}`,
              `Budget: ${payload.budget}`,
              `Description: ${payload.description}`,
            ].join("\n"),
          },
        ],
      }),
    },
  );

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`HubSpot submit failed (${response.status}): ${body}`);
  }

  return {
    ok: true,
  };
}
