import { NextRequest, NextResponse } from "next/server";
import { db, ResponseRow } from "@/lib/db";
import { hasDb } from "@/lib/env";
import { sendResponseEmail } from "@/lib/email";
import { getSettings } from "@/lib/settings";
import { ADMIN_COOKIE, isAdmin, sha256 } from "@/lib/auth";

export const runtime = "nodejs";
const CHOICES = ["yes", "time", "friend"] as const;

function code() {
  const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const b = crypto.getRandomValues(new Uint8Array(8));
  return "VI-" + Array.from(b, (x) => a[x % a.length]).join("");
}

export async function POST(req: NextRequest) {
  if (!hasDb()) return NextResponse.json({ error: "Hệ thống lưu câu trả lời chưa được cấu hình." }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  }
  const choice = String(body.choice || "");
  const name = String(body.name || "").trim().slice(0, 60) || "Người ấy";
  const message = String(body.message || "").trim().slice(0, 2000);
  const clientKey = String(body.clientKey || "");
  const startedAt = Number(body.startedAt || 0);

  if (!CHOICES.includes(choice as (typeof CHOICES)[number])) return NextResponse.json({ error: "Chưa chọn câu trả lời" }, { status: 400 });
  if (!/^[\w-]{16,64}$/.test(clientKey)) return NextResponse.json({ error: "Thiếu mã phiên" }, { status: 400 });
  // Chống bot: ô bẫy phải trống, và phải mở trang ít nhất 3 giây
  if (body.website) return NextResponse.json({ error: "Spam" }, { status: 400 });
  if (startedAt && Date.now() - startedAt < 3000) return NextResponse.json({ error: "Gửi nhanh quá, thử lại nhé" }, { status: 429 });

  const sb = db();

  // Gửi trùng (bấm 2 lần / mạng chập chờn): trả lại bản đã lưu
  const existing = await sb.from("responses").select("*").eq("client_key", clientKey).maybeSingle();
  if (existing.error) {
    console.error("select", existing.error);
    return NextResponse.json({ error: `Chưa lưu được câu trả lời, thử lại nhé (mã lỗi: ${existing.error.code || "?"})` }, { status: 500 });
  }
  if (existing.data) {
    const r = existing.data as ResponseRow;
    return NextResponse.json({ ok: true, code: r.response_code, choice: r.choice, createdAt: r.created_at, emailStatus: r.email_status, duplicate: true });
  }

  // Giới hạn: tối đa 5 phản hồi / 10 phút / địa chỉ IP
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "local";
  const ipHash = await sha256("wtt:" + ip);
  const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
  const { count } = await sb.from("responses").select("id", { count: "exact", head: true }).eq("ip_hash", ipHash).gte("created_at", since);
  if ((count || 0) >= 5) return NextResponse.json({ error: "Em gửi nhiều quá rồi, đợi chút xíu nhé" }, { status: 429 });

  const { testMode } = await getSettings();
  const isTest = testMode || (await isAdmin(req.cookies.get(ADMIN_COOKIE)?.value));

  const ins = await sb
    .from("responses")
    .insert({ response_code: code(), client_key: clientKey, name, choice, message: message || null, is_test: isTest, ip_hash: ipHash })
    .select("*")
    .single();
  if (ins.error || !ins.data) {
    console.error("insert", ins.error);
    return NextResponse.json({ error: `Chưa lưu được câu trả lời, thử lại nhé (mã lỗi: ${ins.error?.code || "?"})` }, { status: 500 });
  }
  const row = ins.data as ResponseRow;

  // Đã lưu chắc chắn. Giờ gửi email (thử lại 3 lần); nếu vẫn lỗi, anh gửi lại được trong /admin.
  const sent = await sendResponseEmail(row);
  const upd = sent.ok
    ? { email_status: "sent", email_attempts: 1, email_id: sent.id, email_error: null }
    : { email_status: "failed", email_attempts: 1, email_error: sent.error };
  await sb.from("responses").update(upd).eq("id", row.id);

  return NextResponse.json({ ok: true, code: row.response_code, choice: row.choice, createdAt: row.created_at, emailStatus: upd.email_status });
}
