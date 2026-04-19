import { NextResponse } from "next/server";

import { submitHubspotLead } from "@/lib/hubspot";
import { sendConfirmationEmail } from "@/lib/resend";
import { notifySlack } from "@/lib/slack";
import { contactFormSchema } from "@/types";

const ONE_HOUR_MS = 60 * 60 * 1000;
const RATE_LIMIT = 5;
const ipStore = new Map<string, { count: number; start: number }>();

function rateLimit(ip: string) {
  const now = Date.now();
  const current = ipStore.get(ip);

  if (!current || now - current.start > ONE_HOUR_MS) {
    ipStore.set(ip, { count: 1, start: now });
    return true;
  }

  if (current.count >= RATE_LIMIT) {
    return false;
  }

  ipStore.set(ip, { ...current, count: current.count + 1 });
  return true;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";

  if (!rateLimit(ip)) {
    return NextResponse.json(
      {
        success: false,
        error: "Rate limit exceeded. Please try again later.",
      },
      { status: 429 },
    );
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: "Validation failed",
        details: parsed.error.flatten(),
      },
      { status: 400 },
    );
  }

  try {
    const [hubspotResult, resendResult, slackResult] = await Promise.allSettled([
      submitHubspotLead(parsed.data),
      sendConfirmationEmail(parsed.data),
      notifySlack(parsed.data),
    ]);

    const failures = [hubspotResult, resendResult, slackResult]
      .filter((result): result is PromiseRejectedResult => result.status === "rejected")
      .map((result) => result.reason);

    if (failures.length > 0) {
      console.error("Contact integration failures", failures);
      return NextResponse.json(
        {
          success: false,
          error: "Could not process all integrations. Please retry.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      success: true,
      integrations: {
        hubspot: hubspotResult.status === "fulfilled" ? hubspotResult.value : null,
        resend: resendResult.status === "fulfilled" ? resendResult.value : null,
        slack: slackResult.status === "fulfilled" ? slackResult.value : null,
      },
    });
  } catch (error) {
    console.error("Unexpected contact API failure", error);
    return NextResponse.json(
      {
        success: false,
        error: "Unexpected server error",
      },
      { status: 500 },
    );
  }
}
