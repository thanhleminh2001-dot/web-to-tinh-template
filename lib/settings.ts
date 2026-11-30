import "server-only";
import { db } from "./db";
import { hasDb } from "./env";
import { Content, defaultContent, mergeContent } from "./content";

export type Settings = { content: Content; testMode: boolean; raw: Record<string, unknown> };

export async function getSettings(): Promise<Settings> {
  if (!hasDb()) return { content: defaultContent, testMode: false, raw: {} };
  try {
    const { data, error } = await db().from("site_settings").select("data").eq("id", 1).maybeSingle();
    if (error) throw error;
    const raw = (data?.data as Record<string, unknown>) || {};
    return { content: mergeContent(raw.content), testMode: Boolean(raw.testMode), raw };
  } catch (e) {
    console.error("getSettings", e);
    return { content: defaultContent, testMode: false, raw: {} };
  }
}

export async function saveSettings(patch: Record<string, unknown>) {
  const cur = await getSettings();
  const data = { ...cur.raw, ...patch };
  const { error } = await db().from("site_settings").upsert({ id: 1, data, updated_at: new Date().toISOString() });
  if (error) throw error;
}
