import { NextRequest, NextResponse } from "next/server";
import { guard } from "@/lib/admin";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  const g = await guard(req);
  if (g) return g;
  const { data, error } = await db().from("responses").select("id,response_code,name,choice,message,is_test,created_at,email_status,email_attempts,email_error").order("created_at", { ascending: false }).limit(200);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ responses: data });
}

// Xóa phản hồi thử nghiệm: ?id=<id> (một cái, chỉ khi là bản thử) hoặc không có id (xóa tất cả bản thử)
export async function DELETE(req: NextRequest) {
  const g = await guard(req);
  if (g) return g;
  const id = req.nextUrl.searchParams.get("id");
  let q = db().from("responses").delete().eq("is_test", true);
  if (id) q = q.eq("id", id);
  const { error } = await q;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
