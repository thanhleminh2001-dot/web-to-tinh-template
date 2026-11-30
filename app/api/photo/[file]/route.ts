import fs from "node:fs/promises";
import path from "node:path";
import { LOCAL_DIR } from "@/lib/photos";

// Chỉ dùng khi chạy thử ở máy (ảnh trong private/photos). Middleware đã kiểm tra quyền xem.
export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const name = path.basename(decodeURIComponent(file));
  if (!/^[\w.-]+\.(jpe?g|png|webp|gif|avif)$/i.test(name)) return new Response("Not found", { status: 404 });
  try {
    const buf = await fs.readFile(path.join(LOCAL_DIR, name));
    const type = name.endsWith(".png") ? "image/png" : name.endsWith(".webp") ? "image/webp" : "image/jpeg";
    return new Response(new Uint8Array(buf), { headers: { "Content-Type": type, "Cache-Control": "private, max-age=3600" } });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
