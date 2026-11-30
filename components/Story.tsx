"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import type { Content } from "@/lib/content";
import MusicPlayer, { MusicHandle } from "./MusicPlayer";
import { Bunny, Heart } from "./art";
import { useToast } from "./fx";
import { AI, Court, CV, Intro } from "./chapters1";
import { Album, Future, Garden, Stars, Tired } from "./chapters2";
import { Answer, Approval, apiSend, Gentle, Letter, SendFn, Yes } from "./chapters3";

const TITLES = [
  "Một bí mật dành riêng cho em",
  "Thông báo tuyển dụng đặc biệt",
  "AI phân tích tình yêu",
  "Phiên tòa tình yêu",
  "Tìm trái tim thất lạc",
  "Album dành riêng cho em",
  "Bức thư từ tương lai",
  "Nếu một ngày em thấy mệt",
  "Vũ trụ của em",
  "Lời tỏ tình chính thức",
  "Kết quả xét duyệt CV",
  "Câu trả lời của em",
];
// Bài hát cho từng chương: 0 = Em Là, 1 = Perfect, 2 = Nơi Này Có Anh
const TRACK_OF = [0, 0, 0, 0, 1, 1, 1, 2, 2, 2, 2, 2];
const KEY = "wtt-v1";

type Saved = { ch: number; plea: "" | "innocent" | "guilty"; found: number[]; answer: Answer | null; rm: boolean; fast: boolean };

function load(): Partial<Saved> {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

export default function Story({
  content: c,
  photos,
  send = apiSend,
  saveFile,
  extra,
}: {
  content: Content;
  photos: string[];
  send?: SendFn;
  saveFile?: (name: string, dataUrl: string) => Promise<void>;
  extra?: React.ReactNode;
}) {
  const [ready, setReady] = useState(false);
  const [ch, setCh] = useState(0);
  const [plea, setPlea] = useState<Saved["plea"]>("");
  const [found, setFound] = useState<number[]>([]);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [rm, setRm] = useState(false);
  const [fast, setFast] = useState(false);
  const [menu, setMenu] = useState(false);
  const [startedAt] = useState(() => Date.now());
  const music = useRef<MusicHandle>(null);
  const { show: toast, node: toastNode } = useToast();

  // Màn hình loading + khôi phục tiến trình khi lỡ tải lại trang
  useEffect(() => {
    const s = load();
    const prefersRm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof s.ch === "number") setCh(Math.min(Math.max(0, s.ch), TITLES.length - 1));
    if (s.plea) setPlea(s.plea);
    if (Array.isArray(s.found)) setFound(s.found);
    if (s.answer) setAnswer(s.answer);
    setRm(s.rm ?? prefersRm);
    setFast(Boolean(s.fast));
    // tải trước ảnh album
    photos.slice(0, 9).forEach((p) => {
      const i = new Image();
      i.src = p;
    });
    const t = setTimeout(() => setReady(true), 1400);
    return () => clearTimeout(t);
  }, [photos]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ ch, plea, found, answer, rm, fast } satisfies Saved));
    } catch {}
  }, [ready, ch, plea, found, answer, rm, fast]);

  const go = useCallback((n: number) => {
    const to = Math.max(0, Math.min(TITLES.length - 1, n));
    music.current?.want(TRACK_OF[to]); // gọi ngay trong lúc bấm để điện thoại cho phép phát
    setCh(to);
    setMenu(false);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);
  const next = () => go(ch + 1);
  const replay = () => {
    setPlea("");
    setFound([]);
    go(0);
  };
  // Không cho vào trang kết quả khi chưa có câu trả lời thật
  const shownCh = ch === 11 && !answer ? 10 : ch;

  const props = { c, next, fast, toast };
  const screen = (() => {
    switch (shownCh) {
      case 0:
        return (
          <Intro
            c={c}
            fast={fast}
            toast={toast}
            onOpen={() => {
              music.current?.start(0);
              setTimeout(() => go(1), 1100);
            }}
          />
        );
      case 1: return <CV {...props} />;
      case 2: return <AI {...props} />;
      case 3: return <Court {...props} plea={plea} setPlea={setPlea} />;
      case 4: return <Garden {...props} found={found} setFound={setFound} />;
      case 5: return <Album {...props} photos={photos} />;
      case 6: return <Future {...props} />;
      case 7: return <Tired {...props} />;
      case 8: return <Stars {...props} />;
      case 9: return <Letter {...props} />;
      case 10:
        return (
          <Approval
            c={c}
            previous={answer}
            startedAt={startedAt}
            send={send}
            onAnswered={(a) => {
              setAnswer(a);
              go(11);
            }}
          />
        );
      default:
        return answer!.choice === "yes" ? <Yes c={c} answer={answer!} replay={replay} fast={fast} saveFile={saveFile} /> : <Gentle c={c} answer={answer!} replay={replay} />;
    }
  })();

  return (
    <MotionConfig reducedMotion={rm ? "always" : "never"}>
      <div data-rm={rm ? "1" : "0"} className="relative min-h-dvh">
        <AnimatePresence>
          {!ready && (
            <motion.div key="loading" className="fixed inset-0 z-[60] grid place-items-center" style={{ background: "linear-gradient(180deg,#ffe4ee,#e9e0fb)" }} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.6 }}>
              <div className="text-center">
                <Bunny mood="happy" className="mx-auto w-28 hop" />
                <p className="mt-4 font-cute text-xl">Đang gói bí mật cho em…</p>
                <div className="mx-auto mt-3 flex w-fit gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <Heart key={i} size={16} className="pulse-soft" style={{ animationDelay: `${i * 0.25}s` }} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Thanh tiến trình theo chương */}
        {ready && shownCh > 0 && (
          <header className="fixed inset-x-0 top-0 z-40 px-3 pt-[max(10px,env(safe-area-inset-top))]">
            <div className="mx-auto flex max-w-xl items-center gap-2 rounded-full bg-white/85 px-2 py-1.5 shadow-md backdrop-blur">
              <button className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blush text-lg" onClick={() => go(shownCh - 1)} aria-label="Quay lại chương trước">
                ‹
              </button>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[12px] font-semibold leading-tight">
                  Chương {String(shownCh + 1).padStart(2, "0")} · {TITLES[shownCh]}
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-blush">
                  <div className="h-full rounded-full bg-gradient-to-r from-pink to-lilacd transition-all duration-700" style={{ width: `${((shownCh + 1) / TITLES.length) * 100}%` }} />
                </div>
              </div>
              <button className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blush" onClick={() => setMenu((m) => !m)} aria-label="Tùy chọn" aria-expanded={menu}>
                ⋯
              </button>
            </div>
            {menu && (
              <div className="card mx-auto mt-2 max-w-xl p-3 text-[15px]">
                <label className="flex min-h-11 items-center justify-between gap-3 px-2">
                  Bỏ qua hiệu ứng dài
                  <input type="checkbox" checked={fast} onChange={(e) => setFast(e.target.checked)} className="h-5 w-5 accent-[#e0567f]" />
                </label>
                <label className="flex min-h-11 items-center justify-between gap-3 px-2">
                  Giảm chuyển động
                  <input type="checkbox" checked={rm} onChange={(e) => setRm(e.target.checked)} className="h-5 w-5 accent-[#e0567f]" />
                </label>
                <div className="mt-2 grid grid-cols-3 gap-1.5 sm:grid-cols-4">
                  {TITLES.slice(0, answer ? 12 : 11).map((t, i) => (
                    <button key={t} onClick={() => go(i)} className={"rounded-xl px-2 py-2 text-xs " + (i === shownCh ? "bg-pink text-white" : "bg-blush")} title={t}>
                      Chương {String(i + 1).padStart(2, "0")}
                    </button>
                  ))}
                </div>
                <button className="btn-soft mt-3 w-full" onClick={replay}>↺ Xem lại từ đầu</button>
              </div>
            )}
          </header>
        )}

        <AnimatePresence mode="wait">
          <motion.main
            key={shownCh}
            initial={{ opacity: 0, scale: 1.04, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.97, filter: "blur(8px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {ready && screen}
          </motion.main>
        </AnimatePresence>

        <MusicPlayer ref={music} tracks={c.music} hidden={!ready || shownCh === 0} />
        {toastNode}
        {ready && extra}
      </div>
    </MotionConfig>
  );
}
