import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import { db } from "./db";
import { env, hasDb } from "./env";

export const LOCAL_DIR = path.join(process.cwd(), "private", "photos");
const IMG = /\.(jpe?g|png|webp|gif|avif)$/i;

// Ảnh nằm trong bucket PRIVATE của Supabase, trả về link ký tạm thời (2 giờ).
// Nếu chưa có Supabase (chạy thử ở máy), đọc ảnh trong thư mục private/photos qua API có kiểm tra quyền.
export async function listPhotoUrls(): Promise<string[]> {
  if (hasDb()) {
    try {
      const s = db().storage.from(env.photoBucket);
      const { data, error } = await s.list("", { limit: 100, sortBy: { column: "name", order: "asc" } });
      if (error) throw error;
      const names = (data || []).map((f) => f.name).filter((n) => IMG.test(n));
      if (names.length) {
        const { data: signed, error: e2 } = await s.createSignedUrls(names, 60 * 60 * 2);
        if (e2) throw e2;
        return (signed || []).map((x) => x.signedUrl).filter(Boolean) as string[];
      }
    } catch (e) {
      console.error("listPhotoUrls", e);
    }
  }
  try {
    const names = (await fs.readdir(LOCAL_DIR)).filter((n) => IMG.test(n)).sort();
    return names.map((n) => `/api/photo/${encodeURIComponent(n)}`);
  } catch {
    return [];
  }
}
