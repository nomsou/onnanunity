import { NextRequest, NextResponse } from "next/server";
export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (typeof body?.email !== "string" || !/^\S+@\S+\.\S+$/.test(body.email)) {
    return NextResponse.json(
      { error: "Invalid email address" },
      { status: 400 },
    );
  }
  return NextResponse.json(
    { error: "Subscriptions are temporarily unavailable." },
    { status: 503 },
  );
}
