"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Content } from "@/lib/content";
import { Bear, Bunny, Heart, SkyScene, Sticker } from "./art";
import { Bubble, Typewriter } from "./fx";

export type ChProps = { c: Content; next: () => void; fast: boolean; toast: (m: string) => void };

export const Wrap = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={"relative z-10 mx-auto w-full max-w-xl px-4 pt-20 pb-28 sm:pt-24 " + className}>{children}</div>
);

/* ───────── CHƯƠNG 01 ───────── */
export function Intro({ c, onOpen, fast, toast }: { c: Content; onOpen: () => void; fast: boolean; toast: (m: string) => void }) {
  const [opening, setOpening] = useState(false);
  return (
    <section className="relative min-h-dvh">
      <SkyScene />
      <Wrap className="flex min-h-dvh flex-col items-center justify-center text-center">
        <motion.h1 initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }} className="font-hand text-[clamp(40px,11vw,64px)] leading-none text-pinkd drop-shadow-[0_2px_0_#fff]">
          {c.intro.title}
        </motion.h1>
        <div className="relative mt-4 w-[min(260px,62vw)]">
          <motion.div animate={opening ? { y: -30, rotate: [0, -6, 6, 0] } : {}} transition={{ duration: 0.8 }}>
            <Bear mood={opening ? "love" : "blush"} hold="letter" className="w-full bob" />
          </motion.div>
          {opening && (
            <motion.div className="absolute left-1/2 top-[58%] -translate-x-1/2" initial={{ scale: 0, opacity: 0 }} animate={{ scale: [0, 1.6, 1.2], opacity: [0, 1, 0], y: -120 }} transition={{ duration: 1 }}>
              <Heart size={80} />
            </motion.div>
          )}
          <Sticker label="Sticker tim" className="-left-6 top-8" onClick={() => toast("Bị phát hiện rồi, anh đỏ mặt quá 🙈")}>💗</Sticker>
          <Sticker label="Sticker hoa" className="-right-4 top-24" onClick={() => toast("Tặng em một bông hoa 🌸")}>🌸</Sticker>
        </div>
        <p className="card mt-4 px-5 py-4 text-lg font-cute">
          <Typewriter text={c.intro.line1} skip={fast} speed={40} />
        </p>
        <p className="mt-3 rounded-2xl border-2 border-dashed border-pink bg-white/80 px-4 py-2 text-sm">⚠️ {c.intro.warning}</p>
        <button
          className="btn mt-6 text-xl"
          disabled={opening}
          onClick={() => {
            setOpening(true);
            onOpen();
          }}
        >
          {c.intro.button}
        </button>
        {c.music.some((t) => t.source) && <p className="mt-3 text-xs opacity-70">Nhạc sẽ bật khi em mở bí mật. Không nghe thấy thì bấm vào đĩa nhạc ở góc dưới nhé.</p>}
      </Wrap>
    </section>
  );
}

/* ───────── CHƯƠNG 02 ───────── */
export function CV({ c, next, fast }: ChProps) {
  return (
    <section className="relative min-h-dvh">
      <SkyScene />
      <Wrap>
        <div className="card overflow-hidden">
          <div className="flex items-center gap-2 bg-gradient-to-r from-sky to-lilac px-4 py-2 text-sm">
            <span className="h-3 w-3 rounded-full bg-[#ff9fbd]" />
            <span className="h-3 w-3 rounded-full bg-[#ffe08a]" />
            <span className="h-3 w-3 rounded-full bg-[#a8e6cf]" />
            <span className="ml-2 font-cute truncate">Hệ thống tuyển dụng Trái Tim Bé Đẹp · v1.43</span>
          </div>
          <div className="p-4 sm:p-6">
            <h2 className="font-cute text-[clamp(20px,5.4vw,26px)] leading-tight text-lilacd">THÔNG BÁO KIỂM TRA HỒ SƠ ỨNG TUYỂN</h2>
            <div className="mt-4 grid grid-cols-[96px_minmax(0,1fr)] gap-4 sm:grid-cols-[130px_minmax(0,1fr)]">
              <div>
                <div className="rounded-2xl bg-gradient-to-b from-sky/60 to-blush p-1">
                  <Bear mood="nervous" outfit="suit" hold="cv" className="w-full" />
                </div>
                <div className="mt-1 text-center text-xs opacity-70">Ảnh thẻ ứng viên</div>
              </div>
              <dl className="text-[15px]">
                {c.cv.rows.map(([k, v], i) => (
                  <motion.div key={k} initial={fast ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.18 }} className="border-b border-dashed border-pink/50 py-1.5">
                    <dt className="text-xs opacity-60">{k}</dt>
                    <dd className={"font-semibold " + (k === "Trạng thái" ? "text-pinkd" : "")}>
                      {k === "Trạng thái" ? (
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#ffb347] pulse-soft" />
                          {v}
                        </span>
                      ) : (
                        v
                      )}
                    </dd>
                  </motion.div>
                ))}
              </dl>
            </div>
          </div>
        </div>
        <div className="mt-5 flex items-end gap-3">
          <Bear mood="nervous" outfit="suit" className="w-20 shrink-0 bob" />
          <Bubble className="mb-6 flex-1">{c.cv.question}</Bubble>
        </div>
        <div className="mt-4 text-center">
          <button className="btn" onClick={next}>
            {c.cv.button} 🔍
          </button>
        </div>
      </Wrap>
    </section>
  );
}

/* ───────── CHƯƠNG 03 ───────── */
function barWidth(v: string) {
  const n = parseInt(v);
  if (isNaN(n)) return 130; // "Vượt giới hạn", "Mất quyền kiểm soát"
  return Math.min(n, 140);
}
export function AI({ c, next, fast }: ChProps) {
  const [pct, setPct] = useState(fast ? 100 : 0);
  const scanned = pct >= 100;
  useEffect(() => {
    if (scanned) return;
    const t = setTimeout(() => setPct((p) => Math.min(100, p + 3 + Math.round(Math.random() * 6))), 60);
    return () => clearTimeout(t);
  }, [pct, scanned]);
  const steps = ["Đang đọc hồ sơ ứng viên…", "Đang đối chiếu tim đập…", "Đang đo độ dễ thương…", "Đang tổng hợp kết quả…"];
  return (
    <section className="relative min-h-dvh">
      <SkyScene petals={false} />
      <Wrap>
        <div className="card relative overflow-hidden p-5">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-lilac to-sky text-2xl">🤖</div>
            <div>
              <div className="font-cute text-xl">AI Phân Tích Tình Yêu</div>
              <div className="text-xs opacity-60">Model: TimĐậpThìnhThịch-143</div>
            </div>
          </div>
          {!scanned && (
            <div className="relative mt-5 h-44 overflow-hidden rounded-2xl bg-gradient-to-b from-blush to-sky/50">
              <div className="absolute inset-0 grid place-items-center">
                <Bear mood="wow" outfit="suit" className="h-36" />
              </div>
              <div className="absolute left-0 right-0 h-1 bg-pinkd/70 shadow-[0_0_16px_4px_rgba(224,86,127,.5)]" style={{ animation: "scan 1.2s linear infinite alternate" }} />
              <div className="absolute bottom-2 left-3 right-3 text-sm font-cute">
                {steps[Math.min(3, Math.floor(pct / 25))]} {pct}%
              </div>
            </div>
          )}
          {scanned && (
            <div className="mt-5 space-y-3">
              {c.ai.rows.map(([k, v], i) => {
                const w = barWidth(v);
                const over = w > 100;
                return (
                  <motion.div key={k} initial={fast ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.35 }}>
                    <div className="flex items-baseline justify-between gap-3 text-[15px]">
                      <span className="min-w-0">{k}</span>
                      <b className={"whitespace-nowrap " + (over ? "text-pinkd" : "")}>{v}</b>
                    </div>
                    <div className={"mt-1 h-3 rounded-full bg-blush " + (over ? "" : "overflow-hidden")}>
                      <motion.div
                        className={"h-3 rounded-full bg-gradient-to-r from-pink to-pinkd " + (over && i === c.ai.rows.length - 1 ? "shake" : "")}
                        initial={{ width: 0 }}
                        animate={{ width: `${w === 0 ? 0 : w}%` }}
                        transition={{ delay: (fast ? 0 : i * 0.35) + 0.2, duration: 0.9 }}
                      />
                    </div>
                  </motion.div>
                );
              })}
              <motion.div initial={fast ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: fast ? 0 : 2.2 }} className="mt-4 rounded-2xl border-2 border-pinkd bg-[#fff0f4] p-4 text-center">
                <div className="text-3xl">🚨</div>
                <p className="font-cute text-lg text-pinkd pulse-soft">{c.ai.verdict}</p>
              </motion.div>
            </div>
          )}
        </div>
        {scanned && (
          <motion.div className="mt-5 text-center" initial={fast ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: fast ? 0 : 2.8 }}>
            <button className="btn" onClick={next}>
              {c.ai.button}
            </button>
          </motion.div>
        )}
      </Wrap>
    </section>
  );
}

/* ───────── CHƯƠNG 04 ───────── */
export function Court({ c, next, fast, plea, setPlea }: ChProps & { plea: "" | "innocent" | "guilty"; setPlea: (p: "innocent" | "guilty") => void }) {
  const [bang, setBang] = useState(0);
  const choose = (p: "innocent" | "guilty") => {
    setBang((b) => b + 1);
    setPlea(p);
  };
  return (
    <section className="relative min-h-dvh" style={{ background: "linear-gradient(180deg,#e9e0fb,#fde7ef 60%,#f6e6da)" }}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[repeating-linear-gradient(90deg,#d9c8f2_0_28px,#e8dcf8_28px_56px)] opacity-60" />
      <Wrap>
        <h2 className="text-center font-cute text-[clamp(19px,5.6vw,34px)] text-lilacd">⚖️ PHIÊN TÒA XÉT XỬ BÉ ĐẸP</h2>
        <div className="relative mt-3 flex items-end justify-between gap-2">
          <div className="w-[40%] text-center">
            <motion.div key={bang} animate={bang ? { rotate: [0, -8, 4, 0] } : {}} transition={{ duration: 0.4 }}>
              <Bear mood={plea ? "happy" : "calm"} outfit="judge" hold="gavel" className="w-full" />
            </motion.div>
            <div className="-mt-2 rounded-xl bg-[#c79a74] py-1 text-xs text-white font-cute">Thẩm phán Gấu</div>
          </div>
          {bang > 0 && (
            <motion.div key={"b" + bang} className="absolute left-[38%] top-6 font-cute text-2xl text-pinkd" initial={{ scale: 0 }} animate={{ scale: [0, 1.4, 1], opacity: [0, 1, 0] }} transition={{ duration: 0.9 }}>
              CỘP!
            </motion.div>
          )}
          <div className="w-[34%] text-center">
            <Bunny mood={plea === "guilty" ? "blush" : plea ? "happy" : "wow"} className="w-full" />
            <div className="-mt-1 rounded-xl bg-skyd py-1 text-xs text-white font-cute">Bị cáo</div>
          </div>
        </div>
        <div className="card mt-4 p-4 text-[15px]">
          <p><b>Bị cáo:</b> {c.court.defendant}</p>
          <p><b>Người bị hại:</b> {c.court.victim}</p>
          <p><b>Tội danh:</b> {c.court.charge}</p>
          <p className="mt-3 font-cute text-lg">Bằng chứng:</p>
          <ul className="mt-1 space-y-2">
            {c.court.evidence.map((e, i) => (
              <motion.li key={e} initial={fast ? false : { opacity: 0, rotate: -3, y: 8 }} animate={{ opacity: 1, rotate: i % 2 ? 1 : -1, y: 0 }} transition={{ delay: 0.3 + i * 0.3 }} className="relative rounded-xl bg-[#fffbe8] px-3 py-2 shadow-sm">
                <span className="mr-2 rounded bg-pink px-1.5 py-0.5 text-xs text-white">Vật chứng #{i + 1}</span>
                {e}
              </motion.li>
            ))}
          </ul>
        </div>
        <p className="mt-5 text-center font-cute text-xl">{c.court.question}</p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <button className={"btn-soft " + (plea === "innocent" ? "!border-pinkd !bg-blush" : "")} onClick={() => choose("innocent")}>
            🙅‍♀️ {c.court.innocent}
          </button>
          <button className={"btn-soft " + (plea === "guilty" ? "!border-pinkd !bg-blush" : "")} onClick={() => choose("guilty")}>
            🙈 {c.court.guilty}
          </button>
        </div>
        {plea && (
          <motion.div key={plea} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 space-y-3 text-center">
            <Bubble tail="bottom" className="text-lg">{plea === "innocent" ? c.court.innocentReply : c.court.guiltyReply}</Bubble>
            <p className="pt-2 text-[15px]">{c.court.closing}</p>
            <button className="btn" onClick={next}>
              {c.court.button} 💔→💗
            </button>
          </motion.div>
        )}
      </Wrap>
    </section>
  );
}
