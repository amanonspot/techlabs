import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

interface WebhookPayload {
  _type?: string;
  slug?: {
    current?: string;
  };
}

function pathsForPayload(payload: WebhookPayload) {
  const slug = payload.slug?.current;

  switch (payload._type) {
    case "blogArticle":
      return ["/", "/insights", slug ? `/insights/blog/${slug}` : ""];
    case "caseStudy":
      return ["/", "/work", slug ? `/work/${slug}` : ""];
    case "faqEntry":
      return ["/", "/insights/faq"];
    case "testimonial":
      return ["/"];
    case "globalSettings":
      return ["/"];
    case "servicePageContent":
      return ["/services", slug ? `/services/${slug}` : ""];
    case "industryPageContent":
      return ["/industries", slug ? `/industries/${slug}` : ""];
    default:
      return ["/"];
  }
}

export async function POST(request: Request) {
  const secret = request.headers.get("x-sanity-webhook-secret");

  if (!process.env.SANITY_REVALIDATE_SECRET || secret !== process.env.SANITY_REVALIDATE_SECRET) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  let payload: WebhookPayload;

  try {
    payload = (await request.json()) as WebhookPayload;
  } catch {
    return NextResponse.json({ success: false, error: "Invalid payload" }, { status: 400 });
  }

  const paths = pathsForPayload(payload).filter(Boolean);
  paths.forEach((path) => revalidatePath(path));

  return NextResponse.json({ success: true, revalidated: paths });
}
