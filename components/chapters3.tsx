"use client";
import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import type { Content } from "@/lib/content";
import { Bear, Bunny, Heart, NightScene, Petals, SkyScene } from "./art";
import { Celebration } from "./fx";
import { ChProps, Wrap } from "./chapters1";

export type Answer = { choice: "yes" | "time" | "friend"; code: string; createdAt: string; name: string; message?: string; emailStatus?: string; saved?: boolean };
export type SendPayload = { choice: Answer["choice"]; name: string; message: string; clientKey: string; startedAt: number; website: string };
export type SendFn = (p: SendPayload) => Promise<Answer>;

// Gửi qua API của bản Next.js
export const apiSend: SendFn = async (p) => {
  const res = await fetch("/api/respond", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(p) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) throw new Error(data.error || "Chưa gửi được, em thử lại giúp anh nhé");
  return { choice: data.choice, code: data.code, createdAt: data.createdAt, name: p.name, message: p.message, emailStatus: data.emailStatus, saved: true };
};

const CHOICE_TEXT: Record<Answer["choice"], string> = { yes: "Em đồng ý 💗", time: "Cho em thêm thời gian 🌷", friend: "Mình làm bạn nhé ☁️" };

// Khi câu trả lời chưa tự lưu được: không giả vờ đã gửi, mà nhờ em gửi lại cho anh
export function ShareFallback({ answer, dark = false }: { answer: Answer; dark?: boolean }) {
  const [copied, setCopied] = useState(false);
  if (answer.saved) return null;
  const text = `Câu trả lời của ${answer.name} cho anh: ${CHOICE_TEXT[answer.choice]}${answer.message ? `\nLời nhắn: ${answer.message}` : ""}\n(Mã ${answer.code})`;
  return (
    <div className={"mx-auto mt-5 max-w-md rounded-2xl border-2 border-dashed p-4 text-left text-[15px] " + (dark ? "border-white/50 bg-white/15" : "border-pink bg-white/90")}>
      <p className="font-cute text-lg">📸 Gửi anh biết với nha</p>
      <p className="mt-1">Trang này chưa tự gửi được câu trả lời. Em chụp màn hình chỗ này, hoặc bấm sao chép rồi nhắn cho anh nhé.</p>
      <pre className={"mt-2 whitespace-pre-wrap rounded-xl p-3 font-body text-sm " + (dark ? "bg-black/20" : "bg-blush")}>{text}</pre>
      <button
        className="btn-soft mt-2"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
          } catch {
            setCopied(false);
          }
        }}
      >
        {copied ? "Đã sao chép ✓" : "Sao chép câu trả lời"}
      </button>
    </div>
  );
}

/* ───────── CHƯƠNG 10: Lời tỏ tình chính thức ───────── */
export function Letter({ c, next, fast }: ChProps) {
  const [open, setOpen] = useState(fast);
  const L = c.letter;
  const all = [...L.paragraphs, "__HL__", ...L.after];
  return (
    <section className="relative min-h-dvh">
      <NightScene lake={false} />
      <Wrap className="flex min-h-dvh flex-col items-center justify-center">
        {!open ? (
          <motion.button onClick={() => setOpen(true)} className="relative w-[min(340px,86vw)]" whileTap={{ scale: 0.96 }} aria-label="Mở lá thư">
            <svg viewBox="0 0 340 240" className="w-full drop-shadow-[0_10px_30px_rgba(255,200,220,.45)]">
              <rect x="6" y="20" width="328" height="214" rx="16" fill="#fbe3ea" />
              <path d="M6 40 L170 160 L334 40 V218 a16 16 0 0 1 -16 16 H22 a16 16 0 0 1 -16 -16Z" fill="#f8d2de" />
              <path d="M22 20 H318 a16 16 0 0 1 16 16 L170 156 L6 36 a16 16 0 0 1 16 -16Z" fill="#fde9ef" />
              <g transform="translate(170 154)">
                <circle r="34" fill="#d8406b" />
                <circle r="26" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" />
                <path transform="translate(-16 -15) scale(1.35)" d="M12 21C-2 12 1 2 7 2c2.5 0 4.4 1.6 5 3.4C12.6 3.6 14.5 2 17 2c6 0 9 10-5 19Z" fill="#fff" />
              </g>
            </svg>
            <span className="mt-4 block font-cute text-lg text-white">Chạm vào con dấu để mở thư</span>
          </motion.button>
        ) : (
          <motion.article
            initial={{ y: 80, opacity: 0, scaleY: 0.6 }}
            animate={{ y: 0, opacity: 1, scaleY: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative w-full rounded-2xl p-6 shadow-2xl sm:p-8"
            style={{ background: "radial-gradient(circle at 100% 0,#ffe4ee 0 90px,transparent 91px),#fffdf8", transformOrigin: "bottom" }}
          >
            <p className="font-hand text-[30px] text-pinkd">{L.greeting}</p>
            <div className="mt-3 space-y-3 text-[16.5px] leading-[1.75]">
              {all.map((p, i) =>
                p === "__HL__" ? (
                  <motion.p key="hl" initial={fast ? false : { opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: fast ? 0 : 0.6 + i * 0.5, duration: 0.8 }} className="relative py-3 text-center font-hand text-[clamp(32px,8.5vw,44px)] leading-tight text-pinkd glow">
                    {L.highlight}
                    {[10, 30, 70, 88].map((x, k) => (
                      <Heart key={k} size={14 + (k % 2) * 6} className="absolute bottom-2" style={{ left: `${x}%`, animation: `floatUp ${2.4 + k * 0.3}s ease-out ${k * 0.5}s infinite` }} />
                    ))}
                  </motion.p>
                ) : (
                  <motion.p key={i} initial={fast ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: fast ? 0 : 0.6 + i * 0.5 }}>
                    {p}
                  </motion.p>
                )
              )}
            </div>
            <p className="mt-4 text-right font-hand text-[26px]">{L.signature}</p>
            {c.voiceUrl && (
              <div className="mt-4 rounded-xl bg-blush/70 p-3 text-sm">
                <p className="mb-1">🎙️ Lời anh muốn nói bằng giọng thật</p>
                <audio controls src={c.voiceUrl} className="w-full" />
              </div>
            )}
            <motion.div className="mt-6 text-center" initial={fast ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: fast ? 0 : 0.8 + all.length * 0.5 }}>
              <button className="btn" onClick={next}>
                Đến phần duyệt CV 📝
              </button>
            </motion.div>
          </motion.article>
        )}
      </Wrap>
    </section>
  );
}

/* ───────── CHƯƠNG 11: Đơn phê duyệt ───────── */
function newKey() {
  const b = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
}

export function Approval({ c, onAnswered, previous, startedAt, send }: { c: Content; onAnswered: (a: Answer) => void; previous: Answer | null; startedAt: number; send: SendFn }) {
  const [choice, setChoice] = useState<Answer["choice"] | "">("");
  const [name, setName] = useState(c.receiverName);
  const [msg, setMsg] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
  const [err, setErr] = useState("");
  const key = useRef<string>("");
  const hp = useRef<HTMLInputElement>(null);
  const opts: [Answer["choice"], string][] = [
    ["yes", c.approval.yes],
    ["time", c.approval.time],
    ["friend", c.approval.friend],
  ];
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!choice || state === "sending") return;
    if (!key.current) key.current = newKey(); // giữ nguyên khi thử lại để không gửi trùng
    setState("sending");
    setErr("");
    try {
      onAnswered(await send({ choice, name, message: msg, clientKey: key.current, startedAt, website: hp.current?.value || "" }));
    } catch (e) {
      setState("error");
      setErr(e instanceof Error ? e.message : "Có lỗi xảy ra");
    }
  };
  return (
    <section className="relative min-h-dvh">
      <SkyScene />
      <Wrap>
        <form onSubmit={submit} className="card relative overflow-hidden p-5 sm:p-7">
          <div className="absolute right-4 top-4 rotate-12 rounded-lg border-2 border-dashed border-lilacd px-2 py-1 text-xs text-lilacd">Mẫu số 143</div>
          <p className="pr-24 text-xs uppercase opacity-60">Cộng hòa Trái Tim · Phòng Nhân Sự Bé Đẹp</p>
          <h2 className="mt-1 pr-14 font-cute text-[clamp(20px,5.4vw,28px)] text-lilacd">ĐƠN PHÊ DUYỆT HỒ SƠ</h2>
          <p className="mt-1 text-sm">Ứng viên: <b>{c.senderName}</b> · Vị trí: <b>Người yêu em</b></p>
          {previous && (
            <p className="mt-3 rounded-xl bg-blush px-3 py-2 text-sm">Em đã trả lời rồi (mã {previous.code}). Nếu muốn đổi ý, em cứ chọn lại và gửi nhé, anh sẽ nhận được bản mới.</p>
          )}
          <p className="mt-5 font-cute text-[clamp(20px,5.6vw,24px)]">{c.approval.question}</p>
          <div className="mt-3 grid gap-2.5" role="radiogroup">
            {opts.map(([v, label]) => (
              <label key={v} className={"flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border-2 bg-white px-4 py-3 font-cute text-[17px] transition " + (choice === v ? "border-pinkd bg-blush" : "border-[#f3dbe4]")}>
                <input type="radio" name="choice" value={v} checked={choice === v} onChange={() => setChoice(v)} className="h-5 w-5 accent-[#e0567f]" />
                {label}
              </label>
            ))}
          </div>
          <label className="mt-5 block text-sm" htmlFor="ans-name">Tên người phê duyệt</label>
          <input id="ans-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} className="mt-1 w-full rounded-xl border-2 border-[#f3dbe4] bg-white px-3 py-2.5 text-base" />
          <label className="mt-4 block text-sm" htmlFor="ans-msg">{c.approval.messageLabel} <span className="opacity-60">(không bắt buộc)</span></label>
          <textarea id="ans-msg" value={msg} onChange={(e) => setMsg(e.target.value)} maxLength={2000} rows={4} className="mt-1 w-full rounded-xl border-2 border-[#f3dbe4] bg-white px-3 py-2.5 text-base" placeholder="Viết gì cũng được nè…" />
          {/* ô bẫy chống bot, người thật không thấy */}
          <input ref={hp} name="website" tabIndex={-1} autoComplete="off" className="absolute -left-[9999px] h-0 w-0 opacity-0" aria-hidden="true" />
          <p className="mt-3 rounded-xl bg-sky/40 px-3 py-2 text-[13px]">🔒 {c.approval.privacy}</p>
          {state === "error" && (
            <p role="alert" className="mt-3 rounded-xl bg-[#ffe1e6] px-3 py-2 text-sm text-[#b02a52]">
              {err} <br />
              <span className="opacity-80">Câu trả lời chưa được gửi. Bấm nút bên dưới để thử lại nhé.</span>
            </p>
          )}
          <div className="mt-5 text-center">
            <button className="btn w-full sm:w-auto" disabled={!choice || state === "sending"} style={!choice ? { opacity: 0.55 } : {}}>
              {state === "sending" ? "Đang gửi… 💌" : state === "error" ? "Thử gửi lại 💌" : c.approval.submit}
            </button>
            {!choice && <p className="mt-2 text-xs opacity-60">Chọn một câu trả lời trước nha</p>}
          </div>
        </form>
      </Wrap>
    </section>
  );
}

/* ───────── CHƯƠNG 12: Đồng ý ───────── */
const vnDate = (iso: string) => new Intl.DateTimeFormat("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(iso));

export function Yes({ c, answer, replay, fast, saveFile }: { c: Content; answer: Answer; replay: () => void; fast: boolean; saveFile?: (name: string, dataUrl: string) => Promise<void> }) {
  const date = vnDate(answer.createdAt);
  const rows: [string, string][] = [
    ["Ứng viên", c.senderName],
    ["Người phê duyệt", c.receiverName],
    ["Vị trí", "Người yêu"],
    ["Kết quả", "Đã trúng tuyển"],
    ["Ngày chính thức", date],
    ["Thời hạn", "Mong là thật lâu"],
    ["Mức lương", "Một chút yêu thương mỗi ngày"],
    ["Cơ quan cấp phép", `Trái tim ${c.receiverName}`],
  ];
  const [busy, setBusy] = useState(false);
  const download = async () => {
    setBusy(true);
    try {
      await document.fonts?.ready;
      const url = drawCertificate(c, rows);
      const fname = `giay-chung-nhan-co-danh-phan-${date.replace(/\//g, "-")}.png`;
      if (saveFile) return await saveFile(fname, url);
      const a = document.createElement("a");
      a.href = url;
      a.download = fname;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="relative min-h-dvh">
      <SkyScene />
      <Celebration active={!fast} />
      <Wrap>
        <div className="relative mx-auto w-[min(340px,90%)] rounded-2xl bg-white p-4 shadow-xl">
          <p className="font-cute text-lilacd">CV · {c.senderName}</p>
          <div className="mt-2 space-y-1.5">
            {[70, 90, 60, 80].map((w, i) => (
              <div key={i} className="h-2.5 rounded bg-blush" style={{ width: `${w}%` }} />
            ))}
          </div>
          <motion.div
            className="absolute right-2 top-2 rotate-[-14deg] rounded-xl border-4 border-[#e0567f] px-3 py-1 font-cute text-xl text-[#e0567f]"
            initial={fast ? false : { scale: 3.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 260, damping: 14 }}
          >
            ĐÃ TRÚNG TUYỂN
          </motion.div>
        </div>
        <motion.h2 initial={fast ? false : { scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.9, type: "spring" }} className="mt-6 text-center font-cute text-[clamp(48px,15vw,80px)] leading-none text-pinkd drop-shadow-[0_3px_0_#fff]">
          {c.yes.big}
        </motion.h2>
        <p className="mt-3 text-center font-cute text-xl">{c.yes.line1}</p>
        <p className="mt-1 text-center text-lg">“{c.yes.line2}”</p>
        <div className="relative mx-auto mt-4 h-40 w-full max-w-sm">
          <motion.div className="absolute bottom-0 w-32" initial={fast ? { left: "18%" } : { left: "-30%" }} animate={{ left: "18%" }} transition={{ delay: 1.2, duration: 1.2 }}>
            <Bear mood="love" className="w-full wiggle" />
          </motion.div>
          <motion.div className="absolute bottom-0 w-28" initial={fast ? { right: "18%" } : { right: "-30%" }} animate={{ right: "18%" }} transition={{ delay: 1.2, duration: 1.2 }}>
            <Bunny mood="love" className="w-full hop" />
          </motion.div>
          <Heart size={36} className="absolute left-1/2 top-0 -ml-[18px]" style={{ animation: "floatUp 2s ease-out infinite" }} />
        </div>

        <div className="mt-6 rounded-[22px] border-[6px] border-double border-[#f4a3bd] bg-[#fffdf8] p-5 shadow-xl">
          <h3 className="text-center font-cute text-[clamp(20px,5.6vw,26px)] text-pinkd">GIẤY CHỨNG NHẬN CÓ DANH PHẬN</h3>
          <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-[15px]">
            {rows.map(([k, v]) => (
              <React.Fragment key={k}>
                <dt className="opacity-70">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </React.Fragment>
            ))}
          </dl>
          <div className="mt-4 flex items-center justify-end">
            <div className="grid h-24 w-24 rotate-[-10deg] place-items-center rounded-full border-4 border-[#e0567f] text-center font-cute text-[12px] leading-tight text-[#e0567f]">
              Approved by
              <br />
              {c.receiverName} ♡
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <button className="btn" onClick={download} disabled={busy}>
            ⬇️ Tải giấy chứng nhận (PNG)
          </button>
          <button className="btn-soft" onClick={replay}>
            ↺ Xem lại câu chuyện
          </button>
        </div>
        <ShareFallback answer={answer} />
        <p className="mx-auto mt-6 max-w-md text-center font-cute text-lg">{c.yes.thanks}</p>
        <p className="mt-2 text-center text-xs opacity-60">Mã phản hồi: {answer.code}</p>
      </Wrap>
    </section>
  );
}

function drawCertificate(c: Content, rows: [string, string][]) {
  const W = 1080, H = 1350;
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const x = cv.getContext("2d")!;
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#ffe9f1");
  g.addColorStop(1, "#e9e3fb");
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  x.fillStyle = "#fffdf8";
  x.strokeStyle = "#f4a3bd";
  x.lineWidth = 10;
  x.beginPath();
  x.roundRect(60, 60, W - 120, H - 120, 40);
  x.fill();
  x.stroke();
  x.lineWidth = 3;
  x.beginPath();
  x.roundRect(84, 84, W - 168, H - 168, 30);
  x.stroke();
  x.textAlign = "center";
  x.fillStyle = "#e0567f";
  x.font = "64px Itim, sans-serif";
  x.fillText("GIẤY CHỨNG NHẬN", W / 2, 220);
  x.fillText("CÓ DANH PHẬN", W / 2, 300);
  x.font = "44px 'Dancing Script', cursive";
  x.fillStyle = "#9b84c9";
  x.fillText(`For ${c.receiverName} ♡`, W / 2, 370);
  x.textAlign = "left";
  let y = 480;
  for (const [k, v] of rows) {
    x.fillStyle = "#9a7c8b";
    x.font = "32px Quicksand, sans-serif";
    x.fillText(k, 150, y);
    x.fillStyle = "#5b3a4b";
    let fs = 36;
    do x.font = `bold ${fs--}px Quicksand, sans-serif`;
    while (x.measureText(v).width > W - 150 - 450 && fs > 20);
    x.fillText(v, 450, y);
    x.strokeStyle = "#f6dbe5";
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(150, y + 22);
    x.lineTo(W - 150, y + 22);
    x.stroke();
    y += 78;
  }
  // con dấu
  x.save();
  x.translate(W - 250, H - 205);
  x.rotate(-0.2);
  x.strokeStyle = "#e0567f";
  x.lineWidth = 8;
  x.beginPath();
  x.arc(0, 0, 110, 0, Math.PI * 2);
  x.stroke();
  x.lineWidth = 3;
  x.beginPath();
  x.arc(0, 0, 92, 0, Math.PI * 2);
  x.stroke();
  x.fillStyle = "#e0567f";
  x.textAlign = "center";
  x.font = "30px Itim, sans-serif";
  x.fillText("Approved by", 0, -10);
  x.fillText(`${c.receiverName} ♡`, 0, 32);
  x.restore();
  x.fillStyle = "#5b3a4b";
  x.font = "40px 'Dancing Script', cursive";
  x.textAlign = "left";
  x.fillText(`— ${c.senderNick} ${c.senderName}`, 150, H - 200);
  return cv.toDataURL("image/png");
}

/* ───────── CHƯƠNG 13: Cần thêm thời gian / làm bạn ───────── */
export function Gentle({ c, answer, replay }: { c: Content; answer: Answer; replay: () => void }) {
  const isTime = answer.choice === "time";
  return (
    <section className="relative min-h-dvh text-white">
      <NightScene />
      <Petals count={6} />
      <Wrap className="flex min-h-dvh flex-col items-center justify-center text-center">
        <div className="flex items-end gap-2">
          <Bear mood="calm" outfit="scarf" className="w-28" />
          <Bunny mood={isTime ? "happy" : "calm"} flower className="w-24" />
        </div>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4 }} className="mt-6 max-w-md rounded-3xl bg-white/15 px-6 py-5 font-cute text-[clamp(19px,5vw,23px)] leading-relaxed backdrop-blur">
          {isTime ? c.timeReply : c.friendReply}
        </motion.p>
        {answer.saved ? <p className="mt-4 text-sm opacity-80">Anh đã nhận được câu trả lời của em. Cảm ơn em nhé. 🌙</p> : <ShareFallback answer={answer} dark />}
        <button className="btn-soft mt-6 !bg-white/20 !text-white !border-white/40" onClick={replay}>
          ↺ Xem lại câu chuyện
        </button>
        <p className="mt-3 text-xs opacity-60">Mã phản hồi: {answer.code}</p>
      </Wrap>
    </section>
  );
}
