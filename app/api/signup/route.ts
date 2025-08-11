import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { hashPassword, generateJWT } from "@/lib/auth";

// In-memory users array (resets on server restart)
export const users: any[] = [];

export async function POST(req: NextRequest) {
  const { fullName, email, password } = await req.json();
  if (!fullName || !email || !password) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }
  if (users.find((u) => u.email === email)) {
    return NextResponse.json({ error: "Email already registered." }, { status: 409 });
  }
  const hashed = hashPassword(password);
  users.push({ fullName, email, password: hashed });
  // Issue JWT for auto-login
  const token = generateJWT({ email, fullName });
  return NextResponse.json({ success: true, token });
}
