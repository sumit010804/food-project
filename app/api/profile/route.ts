
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyJWT } from "@/lib/auth";
import { users } from "../signup/route";

export async function GET(req: NextRequest) {
  const token = req.cookies.get('token')?.value;
  if (!token) return NextResponse.json({ error: 'No token' }, { status: 401 });
  const user = verifyJWT(token);
  if (!user) return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  // Find extra profile fields if available
  const dbUser = users.find(u => u.email === user.email);
  if (dbUser) {
    return NextResponse.json({ user: { ...user, address: dbUser.address, type: dbUser.type, phone: dbUser.phone } });
  }
  return NextResponse.json({ user });
}

export async function POST(req: NextRequest) {
  const token = req.cookies.get('token')?.value;
  if (!token) return NextResponse.json({ error: 'No token' }, { status: 401 });
  const userData = verifyJWT(token);
  if (!userData) return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  const { address, type, phone } = await req.json();
  if (!address || !type || !phone) {
    return NextResponse.json({ error: 'All fields required' }, { status: 400 });
  }
  const user = users.find(u => u.email === userData.email);
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });
  user.address = address;
  user.type = type;
  user.phone = phone;
  return NextResponse.json({ success: true });
}
