import { NextRequest, NextResponse } from "next/server";
import { guard } from "@/lib/admin";
import { getSettings, saveSettings } from "@/lib/settings";
import { mergeContent } from "@/lib/content";

export async function GET(req: NextRequest) {
  const g = await guard(req);
  if (g) return g;
  const s = await getSettings();
  return NextResponse.json({ content: s.content, testMode: s.testMode });
}

export async function PUT(req: NextRequest) {
  const g = await guard(req);
  if (g) return g;
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  const patch: Record<string, unknown> = {};
  if ("content" in body) patch.content = mergeContent(body.content);
  if ("testMode" in body) patch.testMode = Boolean(body.testMode);
  try {
    await saveSettings(patch);
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Lỗi lưu" }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
