import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { comparePassword, generateJWT } from "@/lib/auth";

// Use the same in-memory users array as in signup
import { users } from "../signup/route";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();
  if (!email || !password) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }
  const user = users.find((u: any) => u.email === email);
  if (!user) {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }
  if (!comparePassword(password, user.password)) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }
  const token = generateJWT({ email: user.email, fullName: user.fullName });
  return NextResponse.json({ token, user: { email: user.email, fullName: user.fullName } });
}
