import "server-only";
import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, isAdmin } from "./auth";
import { hasDb } from "./env";

export async function guard(req: NextRequest) {
  if (!(await isAdmin(req.cookies.get(ADMIN_COOKIE)?.value))) return NextResponse.json({ error: "Chưa đăng nhập" }, { status: 401 });
  if (!hasDb()) return NextResponse.json({ error: "Supabase chưa được cấu hình" }, { status: 503 });
  return null;
}
