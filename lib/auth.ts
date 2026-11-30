// Ký cookie bằng HMAC-SHA256 (Web Crypto: chạy được cả ở middleware lẫn API route)
const enc = new TextEncoder();

async function hmac(secret: string, msg: string) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(msg));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function secret() {
  return process.env.AUTH_SECRET || process.env.ADMIN_PASSWORD || "dev-secret";
}

export const VIEWER_COOKIE = "wtt_v";
export const ADMIN_COOKIE = "wtt_a";

export const viewerToken = () => hmac(secret(), "viewer:" + (process.env.SITE_ACCESS_KEY || ""));
export const adminToken = () => hmac(secret(), "admin:" + (process.env.ADMIN_PASSWORD || ""));

export function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export async function isViewer(cookieVal?: string) {
  if (!process.env.SITE_ACCESS_KEY) return true; // chưa đặt mã: chế độ phát triển
  return !!cookieVal && safeEqual(cookieVal, await viewerToken());
}

export async function isAdmin(cookieVal?: string) {
  if (!process.env.ADMIN_PASSWORD) return false;
  return !!cookieVal && safeEqual(cookieVal, await adminToken());
}

export async function sha256(s: string) {
  const d = await crypto.subtle.digest("SHA-256", enc.encode(s));
  return Array.from(new Uint8Array(d)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
