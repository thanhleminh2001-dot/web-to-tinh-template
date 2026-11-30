import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, adminToken, safeEqual } from "@/lib/auth";

const tries = new Map<string, { n: number; t: number }>();

export async function POST(req: NextRequest) {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return NextResponse.json({ error: "Chưa đặt ADMIN_PASSWORD" }, { status: 503 });
  const ip = (req.headers.get("x-forwarded-for") || "local").split(",")[0];
  const t = tries.get(ip);
  if (t && t.n >= 8 && Date.now() - t.t < 15 * 60 * 1000) return NextResponse.json({ error: "Thử sai nhiều quá, đợi 15 phút" }, { status: 429 });
  const { password } = await req.json().catch(() => ({ password: "" }));
  if (!safeEqual(String(password || ""), pw)) {
    tries.set(ip, { n: (t?.n || 0) + 1, t: Date.now() });
    await new Promise((r) => setTimeout(r, 600));
    return NextResponse.json({ error: "Sai mật khẩu" }, { status: 401 });
  }
  tries.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, await adminToken(), { httpOnly: true, secure: true, sameSite: "strict", path: "/", maxAge: 60 * 60 * 24 * 14 });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ADMIN_COOKIE);
  return res;
}
