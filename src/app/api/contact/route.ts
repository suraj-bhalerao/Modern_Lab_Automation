import { NextResponse } from "next/server";
import { insertEnquiry, listEnquiries } from "@/lib/db";
import { validateEnquiryPayload } from "@/lib/validation";

const rateLimitMap = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

export async function GET() {
  try {
    const enquiries = await listEnquiries();
    return NextResponse.json({ enquiries }, { status: 200 });
  } catch (err) {
    console.error("[GET /api/contact] Error:", err);
    return NextResponse.json(
      { error: "Unable to load enquiries." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a few minutes before trying again." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot bot check
    if (body?.website && String(body.website).trim().length > 0) {
      return NextResponse.json(
        { error: "Invalid submission." },
        { status: 400 }
      );
    }

    const payload = {
      name: String(body?.name ?? ""),
      company: String(body?.company ?? ""),
      email: String(body?.email ?? ""),
      phone: String(body?.phone ?? ""),
      service: String(body?.service ?? ""),
      description: String(body?.description ?? ""),
    };

    const fieldErrors = validateEnquiryPayload(payload);
    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          error: "Please fix the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const id = await insertEnquiry(payload);

    return NextResponse.json(
      {
        ok: true,
        id,
        message:
          "Thank you. Your project inquiry has been saved and our team will follow up shortly.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/contact] Error:", err);
    return NextResponse.json(
      { error: "Unable to save inquiry. Please try again." },
      { status: 500 }
    );
  }
}
