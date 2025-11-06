import { addMessage } from "@/lib/chatStore";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const payload = await request.json().catch(() => null);

  if (!payload || typeof payload.body !== "string" || payload.body.trim().length === 0) {
    return NextResponse.json({ error: "Message body is required." }, { status: 400 });
  }

  const cleanBody = payload.body.toString().slice(0, 800);
  const message = addMessage({ author: "user", body: cleanBody });

  setTimeout(() => {
    addMessage({
      author: "support",
      body:
        "We have received your message. A Nepal Abodes concierge will join shortly. Please keep your phone nearby for push notifications.",
    });
  }, 1500);

  return NextResponse.json({ message });
}
