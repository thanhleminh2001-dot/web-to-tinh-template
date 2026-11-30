import { NextRequest, NextResponse } from "next/server";
import { guard } from "@/lib/admin";
import { db } from "@/lib/db";
import { env } from "@/lib/env";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const g = await guard(req);
  if (g) return g;
  const s = db().storage.from(env.photoBucket);
  const { data, error } = await s.list("", { limit: 100, sortBy: { column: "name", order: "asc" } });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  const names = (data || []).map((f) => f.name).filter((n) => !n.startsWith("."));
  const { data: signed } = names.length ? await s.createSignedUrls(names, 600) : { data: [] };
  return NextResponse.json({ photos: names.map((n, i) => ({ name: n, url: signed?.[i]?.signedUrl })) });
}

// Tải ảnh lên (multipart, trường "file"; tùy chọn "name" để thay thế ảnh có sẵn)
export async function POST(req: NextRequest) {
  const g = await guard(req);
  if (g) return g;
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Thiếu file" }, { status: 400 });
  if (!/^image\/(jpeg|png|webp|gif|avif)$/.test(file.type)) return NextResponse.json({ error: "Chỉ nhận ảnh" }, { status: 400 });
  if (file.size > 8 * 1024 * 1024) return NextResponse.json({ error: "Ảnh tối đa 8MB" }, { status: 400 });
  const ext = file.type.split("/")[1].replace("jpeg", "jpg");
  const given = String(form.get("name") || "").replace(/[^\w.-]/g, "");
  const name = given || `${Date.now()}.${ext}`;
  const { error } = await db().storage.from(env.photoBucket).upload(name, file, { upsert: true, contentType: file.type });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, name });
}

export async function DELETE(req: NextRequest) {
  const g = await guard(req);
  if (g) return g;
  const name = req.nextUrl.searchParams.get("name") || "";
  const { error } = await db().storage.from(env.photoBucket).remove([name]);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
