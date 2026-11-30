import { NextRequest, NextResponse } from "next/server";
import { VIEWER_COOKIE, viewerToken, isViewer, safeEqual } from "@/lib/auth";

// Website chỉ mở được qua link có mã bí mật: /?k=<SITE_ACCESS_KEY>
export async function middleware(req: NextRequest) {
  const key = process.env.SITE_ACCESS_KEY;
  if (!key) return NextResponse.next();
  const url = req.nextUrl;
  const k = url.searchParams.get("k");
  if (k && safeEqual(k, key)) {
    url.searchParams.delete("k");
    const res = NextResponse.redirect(url);
    res.cookies.set(VIEWER_COOKIE, await viewerToken(), { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 180 });
    return res;
  }
  if (await isViewer(req.cookies.get(VIEWER_COOKIE)?.value)) return NextResponse.next();
  if (url.pathname.startsWith("/api/")) return NextResponse.json({ error: "Không có quyền truy cập" }, { status: 401 });
  return NextResponse.rewrite(new URL("/unlock", req.url));
}

export const config = { matcher: ["/", "/api/respond", "/api/photo/:path*"] };
