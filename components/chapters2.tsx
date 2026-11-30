"use client";
import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bear, Bunny, Heart, HEART_D, NightScene, SakuraTree, SkyScene, Petals } from "./art";
import { Bubble } from "./fx";
import { ChProps, Wrap } from "./chapters1";

/* ───────── CHƯƠNG 05: Khu vườn tìm trái tim ───────── */
type Spot = { id: string; heart?: number; label: string; miss?: string };
const SPOTS: Spot[] = [
  { id: "tree", heart: 0, label: "Cây hoa anh đào" },
  { id: "pond", heart: 1, label: "Lá sen trên hồ" },
  { id: "mail", heart: 2, label: "Hộp thư" },
  { id: "cloud", label: "Đám mây", miss: "Trên mây chỉ có… mây thôi ☁️" },
  { id: "bush", label: "Bụi cây", miss: "Chỉ có một chú sâu đang ngủ 🐛" },
  { id: "rock", label: "Hòn đá", miss: "Hòn đá này cứng đầu y chang anh 🪨" },
  { id: "bear", label: "Chú gấu", miss: "Gấu: “Tim anh mất rồi, đâu còn mà giấu!” 🐻‍❄️" },
  { id: "bunny", label: "Chú thỏ", miss: "Thỏ con ngại quá trốn đi rồi 🐰" },
  { id: "gift", label: "Hộp quà", miss: "" },
];

export function Garden({ c, next, toast, found, setFound }: ChProps & { found: number[]; setFound: (f: number[]) => void }) {
  const [open, setOpen] = useState<number | null>(null);
  const [gift, setGift] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const [wobble, setWobble] = useState<string | null>(null);
  const [bearMood, setBearMood] = useState<"happy" | "blush" | "wow">("happy");
  const done = found.length >= 3 && open === null;

  const tap = (s: Spot) => {
    setWobble(s.id);
    setTimeout(() => setWobble(null), 500);
    if (s.id === "gift") return setGift(true);
    if (s.heart !== undefined) {
      if (!found.includes(s.heart)) setFound([...found, s.heart]);
      setHint(null);
      setOpen(s.heart);
      setBearMood("blush");
      return;
    }
    if (s.id === "bear") setBearMood("wow");
    toast(s.miss || "");
  };
  const showHint = () => {
    const s = SPOTS.find((x) => x.heart !== undefined && !found.includes(x.heart));
    if (s) {
      setHint(s.id);
      toast("Gợi ý: chỗ đang phát sáng đó em ✨");
    }
  };
  const g = (s: Spot, children: React.ReactNode) => (
    <g
      role="button"
      tabIndex={0}
      aria-label={s.label}
      onClick={() => tap(s)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && tap(s)}
      style={{ cursor: "pointer", transformBox: "fill-box", transformOrigin: "50% 100%", transition: "transform .2s", transform: wobble === s.id ? "scale(1.08) rotate(-3deg)" : undefined }}
    >
      {children}
    </g>
  );
  const glow = (id: string, cx: number, cy: number, r: number) =>
    hint === id && (
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#fff6a8" strokeWidth="5" opacity=".9" className="pulse-soft" style={{ transformBox: "fill-box", transformOrigin: "center" }} pointerEvents="none" />
    );

  return (
    <section className="relative min-h-dvh" style={{ background: "linear-gradient(180deg,#cfe8fb,#fde5ee)" }}>
      <Petals count={12} />
      <Wrap className="!max-w-2xl">
        <h2 className="text-center font-cute text-[clamp(22px,6vw,30px)]">Đi tìm trái tim thất lạc</h2>
        <p className="text-center text-sm opacity-80">Chạm vào mọi thứ trong khu vườn để tìm 3 trái tim của anh nhé.</p>
        <div className="mt-3 flex items-center justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <motion.span key={i} animate={found.includes(i) ? { scale: [1, 1.4, 1] } : {}}>
              <Heart size={30} color={found.includes(i) ? "#ff6f9a" : "#e9d9e1"} />
            </motion.span>
          ))}
          <span className="ml-1 font-cute">{found.length}/3</span>
          <button className="btn-soft ml-3 !min-h-9 !py-1 text-sm" onClick={showHint} disabled={found.length >= 3}>
            💡 Gợi ý
          </button>
        </div>
        <div className="relative mx-auto mt-3 w-full max-w-[520px] overflow-hidden rounded-[28px] border-4 border-white shadow-xl">
          <svg viewBox="0 0 360 480" className="block w-full select-none">
            <defs>
              <linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#bfe0f7" />
                <stop offset="1" stopColor="#f6dcf0" />
              </linearGradient>
              <linearGradient id="gwater" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#a8d8f5" />
                <stop offset="1" stopColor="#7fb6e6" />
              </linearGradient>
            </defs>
            <rect width="360" height="480" fill="url(#gsky)" />
            <path d="M0 300 Q90 270 180 292 T360 286 V480 H0Z" fill="#c9ecd2" />
            <path d="M0 340 Q120 316 240 336 T360 330 V480 H0Z" fill="#b5e3c2" />
            {[[30, 470], [120, 455], [200, 470], [330, 470], [95, 330], [215, 318]].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse key={a} cy="-4" rx="3" ry="5" fill={i % 2 ? "#fff" : "#ffd1e0"} transform={`rotate(${a})`} />
                ))}
                <circle r="2.4" fill="#ffe08a" />
              </g>
            ))}
            {g(
              SPOTS[3],
              <g transform="translate(18 22) scale(.75)">
                <path d="M20 60 Q0 60 4 44 Q8 30 26 34 Q28 12 52 14 Q66 0 86 10 Q104 2 116 20 Q140 16 144 36 Q160 40 156 52 Q152 62 136 60Z" fill="#fff" />
              </g>
            )}
            {glow("tree", 270, 160, 80)}
            {g(
              SPOTS[0],
              <g transform="translate(170 70) scale(.92)">
                <SakuraTreeShape />
                {found.includes(0) && <path transform="translate(96 76) scale(1.2)" d={HEART_D} fill="#ff6f9a" opacity=".35" />}
              </g>
            )}
            {g(
              SPOTS[4],
              <g>
                <ellipse cx="62" cy="300" rx="50" ry="26" fill="#9ed6a8" />
                <ellipse cx="40" cy="292" rx="26" ry="20" fill="#acdeb5" />
                <ellipse cx="80" cy="288" rx="24" ry="18" fill="#b9e6c1" />
                <circle cx="52" cy="290" r="3" fill="#ffb3cb" />
                <circle cx="88" cy="300" r="3" fill="#ffb3cb" />
              </g>
            )}
            {glow("mail", 185, 280, 34)}
            {g(
              SPOTS[2],
              <g>
                <rect x="156" y="250" width="72" height="96" fill="transparent" />
                <rect x="181" y="292" width="8" height="50" fill="#c79a74" />
                <path d="M160 270 Q160 256 174 256 L198 256 Q212 256 212 270 L212 296 L160 296Z" fill="#9db4e3" />
                <rect x="166" y="276" width="40" height="5" rx="2" fill="#7f97cc" />
                <rect x="212" y="262" width="4" height="22" fill="#e0567f" />
                <rect x="212" y="262" width="12" height="9" fill="#e0567f" />
              </g>
            )}
            {glow("pond", 150, 398, 26)}
            {g(
              SPOTS[1],
              <g>
                <ellipse cx="118" cy="402" rx="98" ry="34" fill="url(#gwater)" />
                <ellipse cx="96" cy="396" rx="40" ry="5" fill="#fff" opacity=".35" />
                <path d="M150 398 m-20 0 a20 11 0 1 0 40 0 a20 11 0 1 0 -40 0 M150 398 L170 394" fill="#8fd19e" stroke="#7bc28c" />
                <g transform="translate(144 383)">
                  {[0, 72, 144, 216, 288].map((a) => (
                    <ellipse key={a} cy="-5" rx="3.5" ry="6" fill="#ffd1e0" transform={`rotate(${a})`} />
                  ))}
                </g>
              </g>
            )}
            {g(
              SPOTS[5],
              <g>
                <ellipse cx="238" cy="452" rx="26" ry="15" fill="#cfc6d8" />
                <ellipse cx="232" cy="446" rx="12" ry="5" fill="#e4dded" />
              </g>
            )}
            {g(
              SPOTS[6],
              <foreignObject x="226" y="318" width="84" height="98">
                <Bear mood={bearMood} className="h-full w-full" />
              </foreignObject>
            )}
            {g(
              SPOTS[7],
              <foreignObject x="290" y="384" width="64" height="84">
                <Bunny mood={found.length >= 3 ? "love" : "happy"} className="h-full w-full" />
              </foreignObject>
            )}
            {g(
              SPOTS[8],
              <g>
                <rect x="30" y="432" width="48" height="36" rx="4" fill="#d9c8f2" />
                <rect x="26" y="424" width="56" height="12" rx="3" fill="#c4adeb" />
                <rect x="50" y="424" width="8" height="44" fill="#ff8fb0" />
                <path d="M54 424 q-16 -16 -20 -4 q4 6 20 4 q16 -16 20 -4 q-4 6 -20 4Z" fill="#ff8fb0" />
              </g>
            )}
          </svg>
        </div>
        <p className="mt-2 text-center text-xs opacity-70">Mẹo: hộp quà nhỏ ở góc vườn cũng mở được đó 🎁</p>
        <AnimatePresence>{done && <HeartsMerge c={c} next={next} />}</AnimatePresence>
      </Wrap>

      <AnimatePresence>
        {open !== null && (
          <Modal onClose={() => setOpen(null)}>
            <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} className="mx-auto -mt-14 mb-2 w-fit">
              <Heart size={72} />
            </motion.div>
            <h3 className="font-cute text-xl text-pinkd">{c.hearts[open]?.title}</h3>
            {c.hearts[open]?.lines.map((l) => (
              <p key={l} className="mt-3 text-[16px] leading-relaxed">“{l}”</p>
            ))}
            <button className="btn mt-5" onClick={() => setOpen(null)}>
              Cất trái tim ({found.length}/3)
            </button>
          </Modal>
        )}
        {gift && (
          <Modal onClose={() => setGift(false)}>
            <div className="-mt-12 mb-2 text-6xl">🎁</div>
            <h3 className="font-cute text-xl text-lilacd">{c.gift.title}</h3>
            {c.gift.lines.map((l) => (
              <p key={l} className="mt-3">{l}</p>
            ))}
            <button className="btn mt-5" onClick={() => setGift(false)}>
              Nhận phiếu 💌
            </button>
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}

function SakuraTreeShape() {
  const blobs = [[60, 70, 46], [110, 50, 52], [160, 76, 44], [90, 100, 40], [140, 104, 42], [36, 104, 30], [186, 110, 28]];
  return (
    <g>
      <path d="M104 270 Q98 190 110 150 Q90 130 70 128 Q96 124 112 138 Q120 116 140 108 Q124 128 122 150 Q118 200 128 270Z" fill="#b88a7a" />
      {blobs.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#ffc9da" : "#ffb3cb"} />
      ))}
      {blobs.map(([x, y, r], i) => (
        <circle key={"h" + i} cx={x - r / 3} cy={y - r / 3} r={r / 2.6} fill="#ffe0ea" opacity=".8" />
      ))}
    </g>
  );
}

function HeartsMerge({ c, next }: { c: ChProps["c"]; next: () => void }) {
  return (
    <motion.div className="fixed inset-0 z-40 grid place-items-center bg-white/70 p-6 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="text-center">
        <div className="relative mx-auto h-40 w-40">
          {[-1, 0, 1].map((d, i) => (
            <motion.div key={i} className="absolute left-1/2 top-1/2 -ml-6 -mt-6" initial={{ x: d * 90, y: d === 0 ? -80 : 30, opacity: 1 }} animate={{ x: 0, y: 0, opacity: 0 }} transition={{ duration: 1.1, delay: 0.2 }}>
              <Heart size={48} />
            </motion.div>
          ))}
          <motion.div className="absolute inset-0 grid place-items-center" initial={{ scale: 0 }} animate={{ scale: [0, 1.25, 1] }} transition={{ delay: 1.2, duration: 0.6 }}>
            <Heart size={150} className="pulse-soft drop-shadow-[0_0_24px_#ffb3cc]" />
          </motion.div>
        </div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9 }} className="mx-auto mt-4 max-w-sm font-cute text-xl">
          {c.heartsDone}
        </motion.p>
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4 }} className="btn mt-5" onClick={next}>
          Mở album của em 📸
        </motion.button>
      </div>
    </motion.div>
  );
}

export function Modal({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-[#5b3a4b]/30 p-5 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" className="card mt-10 w-full max-w-md p-6 text-center" initial={{ y: 40, scale: 0.9 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
        {children}
      </motion.div>
    </motion.div>
  );
}

/* ───────── CHƯƠNG 06: Album ───────── */
const TAPES = ["#ffd1e0", "#cfe6fb", "#e6dbfa", "#fff0b8"];
const STICK = ["🌸", "💗", "🐰", "⭐", "🎀", "☁️", "🍓", "💌", "🌷"];
export function Album({ c, next, photos }: ChProps & { photos: string[] }) {
  const [opened, setOpened] = useState(false);
  const [zoom, setZoom] = useState<number | null>(null);
  const captionFor = (i: number) => c.album.captions[i] ?? "";
  return (
    <section className="relative min-h-dvh" style={{ background: "linear-gradient(180deg,#fff3e6,#ffe4ee 50%,#e9e0fb)" }}>
      <Petals count={10} />
      <Wrap className="!max-w-3xl">
        <h2 className="text-center font-hand text-[clamp(34px,9vw,52px)] leading-tight text-pinkd">{c.album.title}</h2>
        {!opened ? (
          <div className="mt-6 grid place-items-center" style={{ perspective: 1200 }}>
            <motion.button
              onClick={() => setOpened(true)}
              className="relative h-[min(420px,110vw)] w-[min(320px,82vw)] rounded-r-3xl rounded-l-lg p-6 text-left text-white shadow-2xl"
              style={{ background: "linear-gradient(135deg,#f6a6c1,#c7a8ee)", transformOrigin: "left center" }}
              whileHover={{ rotateY: -12 }}
              aria-label="Mở album"
            >
              <div className="absolute inset-y-0 left-3 w-1.5 rounded bg-white/40" />
              <div className="font-hand text-4xl leading-tight">Album của em</div>
              <div className="mt-2 text-sm opacity-90">Chạm để mở ♡</div>
              <Bear mood="blush" className="absolute bottom-6 right-6 w-28" />
              <span className="absolute left-8 bottom-10 text-4xl">🌸</span>
            </motion.button>
          </div>
        ) : (
          <motion.div initial={{ rotateY: -70, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} transition={{ duration: 0.9 }} style={{ transformOrigin: "left center", perspective: 1200 }} className="mt-6 rounded-3xl bg-[#fffaf3] p-4 shadow-xl sm:p-6" >
            {photos.length === 0 && <p className="py-10 text-center opacity-70">Anh chưa kịp dán ảnh vào đây (thêm ảnh trong trang quản trị nhé).</p>}
            <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3">
              {photos.map((src, i) => (
                <motion.button
                  key={src}
                  onClick={() => setZoom(i)}
                  className="relative bg-white p-2 pb-3 text-left shadow-lg"
                  style={{ rotate: `${[-3, 2.5, -1.5, 3, -2.5, 1.5][i % 6]}deg` }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.12 }}
                  whileHover={{ scale: 1.04, rotate: 0 }}
                  aria-label={`Xem ảnh ${i + 1}`}
                >
                  <span className="absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 rotate-[-4deg] opacity-90" style={{ background: TAPES[i % 4] }} />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`Ảnh ${i + 1}`} loading="lazy" className="aspect-[3/4] w-full object-cover" />
                  <span className="absolute -right-2 -top-2 text-2xl">{STICK[i % STICK.length]}</span>
                  <span className="mt-2 block min-h-[1.4em] font-hand text-[19px] leading-tight text-ink">{captionFor(i) || "♡"}</span>
                </motion.button>
              ))}
            </div>
            <div className="mt-6 flex items-end justify-center gap-3">
              <Bear mood="blush" className="w-24 bob" />
              <Bubble className="mb-8 max-w-[16rem] text-sm">Đừng nhìn anh, anh ngại á…</Bubble>
            </div>
          </motion.div>
        )}
        {opened && (
          <div className="mt-6 text-center">
            <button className="btn" onClick={next}>
              Có thư từ bầu trời rơi xuống kìa ✉️
            </button>
          </div>
        )}
      </Wrap>
      <AnimatePresence>
        {zoom !== null && photos[zoom] && (
          <motion.div className="fixed inset-0 z-50 grid place-items-center bg-[#2b2433]/80 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setZoom(null)}>
            <motion.div key={zoom} initial={{ scale: 0.85, rotate: -2 }} animate={{ scale: 1, rotate: 0 }} className="relative max-h-[86dvh] w-[min(440px,92vw)] bg-white p-3 pb-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photos[zoom]} alt={`Ảnh ${zoom + 1}`} className="max-h-[70dvh] w-full object-contain" />
              <p className="mt-2 text-center font-hand text-2xl">{captionFor(zoom) || "♡"}</p>
              <div className="mt-2 flex justify-between">
                <button className="btn-soft" onClick={() => setZoom((zoom - 1 + photos.length) % photos.length)} aria-label="Ảnh trước">‹</button>
                <button className="btn-soft" onClick={() => setZoom(null)}>Đóng</button>
                <button className="btn-soft" onClick={() => setZoom((zoom + 1) % photos.length)} aria-label="Ảnh sau">›</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ───────── CHƯƠNG 07: Thư từ tương lai ───────── */
export function Future({ c, next, fast }: ChProps) {
  const [open, setOpen] = useState(false);
  return (
    <section className="relative min-h-dvh">
      <SkyScene />
      <Wrap className="flex min-h-dvh flex-col items-center justify-center">
        {!open ? (
          <motion.button
            initial={fast ? false : { y: -500, rotate: -25 }}
            animate={{ y: 0, rotate: [-25, 12, -8, 4, 0] }}
            transition={{ duration: 2.6, ease: "easeOut" }}
            onClick={() => setOpen(true)}
            className="relative w-[min(300px,80vw)]"
            aria-label="Mở thư từ tương lai"
          >
            <svg viewBox="0 0 300 200" className="w-full drop-shadow-xl">
              <rect x="4" y="20" width="292" height="176" rx="14" fill="#d9e9fb" />
              <path d="M4 34 L150 130 L296 34" fill="#e8f2fd" stroke="#bcd5f2" strokeWidth="3" />
              <circle cx="150" cy="128" r="22" fill="#9b84c9" />
              <text x="150" y="134" textAnchor="middle" fontSize="18" fill="#fff">✦</text>
            </svg>
            <span className="mt-3 block font-cute text-lg">Thư gửi từ tương lai · chạm để mở</span>
          </motion.button>
        ) : (
          <motion.div initial={{ scaleY: 0.2, opacity: 0 }} animate={{ scaleY: 1, opacity: 1 }} transition={{ duration: 0.6 }} style={{ transformOrigin: "top" }} className="w-full rounded-2xl bg-[#fffdf7] p-6 shadow-2xl" >
            <p className="text-sm opacity-70">Người gửi: <b>{c.future.from}</b></p>
            <div className="mt-4 space-y-4 font-hand text-[24px] leading-snug">
              {c.future.lines.map((l, i) => (
                <motion.p key={l} initial={fast ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: fast ? 0 : 0.6 + i * 1.6 }}>
                  {l}
                </motion.p>
              ))}
            </div>
            <p className="mt-5 text-xs opacity-60">{c.future.note}</p>
            <motion.div className="mt-5 text-center" initial={fast ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: fast ? 0 : 0.6 + c.future.lines.length * 1.6 }}>
              <button className="btn" onClick={next}>
                Trời tối rồi… 🌙
              </button>
            </motion.div>
          </motion.div>
        )}
      </Wrap>
    </section>
  );
}

/* ───────── CHƯƠNG 08: Nếu một ngày em thấy mệt ───────── */
export function Tired({ c, next, fast }: ChProps) {
  const total = c.tired.lines.length + 1;
  const [shown, setShown] = useState(fast ? total : 0);
  useEffect(() => {
    if (shown >= total) return;
    const t = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 1200 : 2600);
    return () => clearTimeout(t);
  }, [shown, total]);
  return (
    <section className="relative min-h-dvh text-white">
      <NightScene />
      <Petals count={8} />
      <Wrap className="flex min-h-dvh flex-col">
        <div className="space-y-4 rounded-3xl bg-[#27336a]/45 px-4 py-5 text-center backdrop-blur-[3px]">
          {c.tired.lines.map((l, i) => (
            <motion.p key={l} initial={{ opacity: 0, filter: "blur(6px)" }} animate={i < shown ? { opacity: 1, filter: "blur(0px)" } : {}} transition={{ duration: 1.6 }} className={"font-cute text-[clamp(19px,5vw,24px)] leading-snug drop-shadow " + (i === 2 ? "text-[#ffe6a8] text-[clamp(24px,7vw,32px)]" : "")}>
              {l}
            </motion.p>
          ))}
          <motion.blockquote initial={{ opacity: 0 }} animate={shown >= total ? { opacity: 1 } : {}} transition={{ duration: 1.6 }} className="mx-auto max-w-md rounded-2xl bg-white/15 px-5 py-4 text-[17px] backdrop-blur">
            “{c.tired.quote}”
          </motion.blockquote>
          {c.voiceUrl && shown >= total && (
            <div className="mx-auto max-w-md rounded-2xl bg-white/15 p-3 text-sm">
              <p className="mb-2">🎙️ Anh có ghi âm cho em nè</p>
              <audio controls src={c.voiceUrl} className="w-full" />
            </div>
          )}
        </div>
        <div className="pointer-events-none relative mx-auto mt-auto h-60 w-full max-w-md">
          <SakuraTree className="absolute -top-6 left-1/2 w-56 -translate-x-1/2 opacity-90" />
          <Bear mood="calm" outfit="scarf" className="absolute bottom-0 left-[22%] w-28" />
          <Bunny mood="calm" className="absolute bottom-0 left-[50%] w-24" />
          <Heart size={20} className="absolute bottom-24 left-[47%]" style={{ animation: "floatUp 3s ease-out infinite" }} />
        </div>
        <div className="mt-4 flex justify-center gap-3">
          {shown < total ? (
            <button className="btn-soft !bg-white/20 !text-white !border-white/40" onClick={() => setShown(total)}>
              Hiện hết chữ
            </button>
          ) : (
            <button className="btn" onClick={next}>
              Ngước lên bầu trời ✨
            </button>
          )}
        </div>
      </Wrap>
    </section>
  );
}

/* ───────── CHƯƠNG 09: Vũ trụ của em ───────── */
export function Stars({ c, next, fast }: ChProps) {
  const pts = useMemo(() => {
    const n = 16;
    return Array.from({ length: n }, (_, i) => {
      const t = (i / n) * Math.PI * 2;
      const x = 16 * Math.sin(t) ** 3;
      const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      return [50 + x * 2.6, 46 + y * 2.6];
    });
  }, []);
  const [lit, setLit] = useState<boolean[]>(() => pts.map(() => fast));
  const all = lit.every(Boolean);
  const [fell, setFell] = useState(fast);
  useEffect(() => {
    if (!all || fell) return;
    const t = setTimeout(() => setFell(true), 3600);
    return () => clearTimeout(t);
  }, [all, fell]);
  const count = lit.filter(Boolean).length;
  return (
    <section className="relative min-h-dvh text-white">
      <NightScene lake={false} moon={false} />
      <Wrap className="flex min-h-dvh flex-col items-center">
        <h2 className="text-center font-cute text-[clamp(22px,6vw,30px)]">Vũ trụ của em</h2>
        <p className="text-center text-sm opacity-85">{all ? " " : `Chạm vào từng ngôi sao để thắp sáng (${count}/${pts.length})`}</p>
        <div className="relative mt-2 aspect-square w-[min(420px,92vw)]">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
            {pts.map(([x, y], i) => {
              const j = (i + 1) % pts.length;
              if (!lit[i] || !lit[j]) return null;
              return <line key={i} x1={x} y1={y} x2={pts[j][0]} y2={pts[j][1]} stroke="#ffe6a8" strokeWidth=".6" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 1.5px #fff3c9)" }} />;
            })}
            {pts.map(([x, y], i) => (
              <g key={"s" + i} role="button" tabIndex={0} aria-label={`Ngôi sao ${i + 1}`} style={{ cursor: "pointer" }} onClick={() => setLit((l) => l.map((v, k) => (k === i ? true : v)))} onKeyDown={(e) => e.key === "Enter" && setLit((l) => l.map((v, k) => (k === i ? true : v)))}>
                <circle cx={x} cy={y} r="5.5" fill="transparent" />
                <path transform={`translate(${x} ${y}) scale(${lit[i] ? 0.34 : 0.22})`} d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z" fill={lit[i] ? "#fff6c9" : "#c9d1f5"} className={lit[i] ? "" : "twinkle"} style={lit[i] ? { filter: "drop-shadow(0 0 2px #fff)" } : { animationDelay: `${(i % 5) * 0.4}s` }} />
              </g>
            ))}
          </svg>
          {all && (
            <motion.div className="absolute inset-0 grid place-items-center text-center" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2 }}>
              <div className="font-cute text-[clamp(30px,9vw,44px)] tracking-wide glow">{c.stars.word}</div>
            </motion.div>
          )}
        </div>
        {!all && (
          <button className="btn-soft mt-2 !bg-white/20 !text-white !border-white/40 text-sm" onClick={() => setLit(pts.map(() => true))}>
            Thắp sáng hết giúp em
          </button>
        )}
        {all && (
          <div className="space-y-2 text-center">
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: fast ? 0 : 1.2, duration: 1.2 }} className="font-cute text-xl">
              {c.stars.line1}
            </motion.p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: fast ? 0 : 2.4, duration: 1.2 }} className="font-cute text-xl text-[#ffe6a8]">
              {c.stars.line2}
            </motion.p>
          </div>
        )}
        {fell && (
          <>
            {!fast && (
              <motion.div className="pointer-events-none fixed left-[80%] top-[8%] z-20 h-[2px] w-24 rounded bg-gradient-to-l from-white to-transparent" initial={{ x: 0, y: 0, rotate: -35, opacity: 1 }} animate={{ x: "-40vw", y: "40vh", opacity: 0 }} transition={{ duration: 1.1 }} />
            )}
            <motion.div initial={fast ? false : { opacity: 0, y: -60, scale: 0.4 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: fast ? 0 : 1, duration: 0.8 }} className="mt-5 text-center">
              <div className="mx-auto mb-3 w-fit rounded-lg bg-[#fff6f0] px-5 py-3 text-3xl shadow-[0_0_30px_#fff3c9]">💌</div>
              <button className="btn" onClick={next}>
                {c.stars.button}
              </button>
            </motion.div>
          </>
        )}
      </Wrap>
    </section>
  );
}
