import { NextResponse } from "next/server";
import { insertEnquiry, listEnquiries } from "@/lib/db";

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
    const body = await request.json();
    const { name, company, email, phone, service, description } = body ?? {};

    if (!name || !company || !email || !service || !description) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const id = await insertEnquiry({
      name: String(name),
      company: String(company),
      email: String(email),
      phone: phone ? String(phone) : "",
      service: String(service),
      description: String(description),
    });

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
