import "server-only";
import { env } from "./env";
import type { ResponseRow } from "./db";

const CHOICE_LABEL: Record<string, string> = {
  yes: "💗 ĐỒNG Ý",
  time: "🌷 Cần thêm thời gian",
  friend: "☁️ Mình làm bạn nhé",
};

const fmt = (iso: string, tz: string) =>
  new Intl.DateTimeFormat("vi-VN", { timeZone: tz, dateStyle: "full", timeStyle: "medium" }).format(new Date(iso));

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function buildEmail(r: ResponseRow) {
  const vn = fmt(r.created_at, "Asia/Ho_Chi_Minh");
  const subject = (r.is_test ? "[THỬ NGHIỆM] " : "") + `💌 ${r.name} đã gửi câu trả lời!`;
  const msg = r.message?.trim() ? esc(r.message) : "<i>(Không để lại lời nhắn)</i>";
  const html = `<div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;background:#fff6f9;border-radius:16px;padding:24px;color:#4a2a3a">
<h2 style="margin:0 0 12px;color:#e0567f">💌 Câu trả lời từ ${esc(r.name)}</h2>
<p style="font-size:20px;margin:0 0 16px"><b>${CHOICE_LABEL[r.choice] || r.choice}</b></p>
<p style="margin:0 0 6px"><b>Lời nhắn:</b></p>
<blockquote style="margin:0 0 16px;padding:12px 16px;background:#fff;border-left:4px solid #f4a3bd;border-radius:8px;white-space:pre-wrap">${msg}</blockquote>
<table style="font-size:14px;border-collapse:collapse">
<tr><td style="padding:4px 12px 4px 0">Giờ Việt Nam</td><td>${vn}</td></tr>
<tr><td style="padding:4px 12px 4px 0">Mã phản hồi</td><td><code>${r.response_code}</code></td></tr>
${r.is_test ? '<tr><td colspan="2" style="color:#b0577a">Đây là phản hồi thử nghiệm.</td></tr>' : ""}
</table></div>`;
  const text = `Câu trả lời từ ${r.name}: ${CHOICE_LABEL[r.choice]}\nLời nhắn: ${r.message || "(không có)"}\nGiờ Việt Nam: ${vn}\nMã phản hồi: ${r.response_code}`;
  return { subject, html, text };
}

// Gửi qua Resend, thử lại tối đa 3 lần (chờ 0.5s, 1.5s). Idempotency-Key chống gửi trùng.
export async function sendResponseEmail(r: ResponseRow, attemptTag = "0"): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  if (!env.resendKey || !env.emailTo) return { ok: false, error: "Chưa cấu hình RESEND_API_KEY / EMAIL_TO" };
  const { subject, html, text } = buildEmail(r);
  let lastErr = "";
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch((process.env.RESEND_API_BASE || "https://api.resend.com") + "/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.resendKey}`,
          "Content-Type": "application/json",
          "Idempotency-Key": `wtt-${r.response_code}-${attemptTag}`,
        },
        body: JSON.stringify({ from: env.emailFrom, to: [env.emailTo], subject, html, text }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.id) return { ok: true, id: body.id };
      lastErr = `${res.status}: ${body.message || body.name || "Lỗi không rõ"}`;
      if (res.status >= 400 && res.status < 500 && res.status !== 429) break; // lỗi cấu hình, thử lại cũng vô ích
    } catch (e) {
      lastErr = e instanceof Error ? e.message : String(e);
    }
    await new Promise((ok) => setTimeout(ok, 500 * (2 * i + 1)));
  }
  return { ok: false, error: lastErr };
}
