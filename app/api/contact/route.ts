import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const input = await request.json().catch(() => null);
  const fields = [
    "firstName",
    "lastName",
    "email",
    "interest",
    "message",
  ] as const;
  if (
    !input ||
    fields.some((k) => typeof input[k] !== "string" || !input[k].trim()) ||
    (input.phone != null && typeof input.phone !== "string")
  ) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 },
    );
  }
  if (!/^\S+@\S+\.\S+$/.test(input.email))
    return NextResponse.json(
      { error: "Invalid email address" },
      { status: 400 },
    );
  return NextResponse.json(
    { error: "Enquiries are temporarily unavailable. Please contact our office." },
    { status: 503 },
  );
}
