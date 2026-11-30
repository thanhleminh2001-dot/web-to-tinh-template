import { NextRequest, NextResponse } from "next/server";
import { guard } from "@/lib/admin";
import { db, ResponseRow } from "@/lib/db";
import { sendResponseEmail } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const g = await guard(req);
  if (g) return g;
  const { id } = await req.json().catch(() => ({ id: "" }));
  const { data, error } = await db().from("responses").select("*").eq("id", id).single();
  if (error || !data) return NextResponse.json({ error: "Không tìm thấy phản hồi" }, { status: 404 });
  const r = data as ResponseRow;
  const sent = await sendResponseEmail(r, String(r.email_attempts + 1));
  const upd = sent.ok
    ? { email_status: "sent", email_attempts: r.email_attempts + 1, email_id: sent.id, email_error: null }
    : { email_status: "failed", email_attempts: r.email_attempts + 1, email_error: sent.error };
  await db().from("responses").update(upd).eq("id", r.id);
  return NextResponse.json({ ok: sent.ok, ...upd });
}
