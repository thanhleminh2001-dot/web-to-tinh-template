"use client";
import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import type { Track } from "@/lib/content";

// Trình phát nhạc đĩa vinyl. Chỉ một nguồn phát tại một thời điểm (không phát chồng).
// Nguồn: "youtube:<id>" (YouTube IFrame API chính thức) hoặc link file âm thanh có bản quyền.

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export type MusicHandle = { start: (i: number) => void; want: (i: number) => void; enabled: () => boolean };

let ytPromise: Promise<any> | null = null;
function loadYT() {
  if (typeof window === "undefined") return Promise.reject();
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!ytPromise)
    ytPromise = new Promise((resolve) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        resolve(window.YT);
      };
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(s);
    });
  return ytPromise;
}

const ytId = (src: string) => (src.startsWith("youtube:") ? src.slice(8) : null);

const MusicPlayer = forwardRef<MusicHandle, { tracks: Track[]; hidden?: boolean }>(function MusicPlayer({ tracks, hidden }, ref) {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [on, setOn] = useState(false); // người xem đã cho phép phát nhạc
  const [open, setOpen] = useState(false);
  const [vol, setVol] = useState(70);
  const [err, setErr] = useState("");
  const yt = useRef<any>(null);
  const ytReady = useRef(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  const idxRef = useRef(0);
  const onRef = useRef(false);

  useEffect(() => {
    if (!tracks.some((t) => ytId(t.source))) return;
    let alive = true;
    loadYT().then((YT) => {
      if (!alive || yt.current) return;
      const first = tracks.find((t) => ytId(t.source));
      yt.current = new YT.Player("wtt-yt", {
        height: "200",
        width: "200",
        videoId: ytId(first!.source),
        playerVars: { playsinline: 1, controls: 0, rel: 0, modestbranding: 1 },
        events: {
          onReady: () => {
            ytReady.current = true;
            yt.current.setVolume(vol);
          },
          onStateChange: (e: any) => {
            if (e.data === 1) setPlaying(true);
            if (e.data === 2) setPlaying(false);
            if (e.data === 0) yt.current.playVideo(); // lặp lại bài
          },
          onError: () => setErr("Bài này không phát được ở đây, thử bài khác nhé"),
        },
      });
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stopAll = () => {
    try {
      yt.current?.pauseVideo?.();
    } catch {}
    audio.current?.pause();
  };

  const playIdx = useCallback(
    (i: number) => {
      const t = tracks[i];
      if (!t || !t.source) return;
      setErr("");
      const changed = i !== idxRef.current;
      idxRef.current = i;
      setIdx(i);
      const id = ytId(t.source);
      if (id) {
        audio.current?.pause();
        if (!ytReady.current) return setErr("Nhạc đang tải, bấm phát lại sau vài giây nhé");
        const cur = yt.current.getVideoData?.()?.video_id;
        if (cur !== id || changed) yt.current.loadVideoById(id);
        else yt.current.playVideo();
      } else {
        try {
          yt.current?.pauseVideo?.();
        } catch {}
        if (!audio.current) audio.current = new Audio();
        const a = audio.current;
        if (a.src !== t.source) {
          a.src = t.source;
          a.loop = true;
        }
        a.volume = vol / 100;
        a.onplay = () => setPlaying(true);
        a.onpause = () => setPlaying(false);
        a.play().catch(() => setErr("Trình duyệt chặn tự phát, bấm nút phát nhé"));
      }
    },
    [tracks, vol]
  );

  useImperativeHandle(ref, () => ({
    start(i) {
      onRef.current = true;
      setOn(true);
      playIdx(i);
    },
    want(i) {
      if (!onRef.current) {
        idxRef.current = i;
        setIdx(i);
        return;
      }
      if (i !== idxRef.current) playIdx(i);
    },
    enabled: () => onRef.current,
  }));

  const toggle = () => {
    if (playing) {
      stopAll();
      onRef.current = false;
      setOn(false);
      setPlaying(false);
    } else {
      onRef.current = true;
      setOn(true);
      playIdx(idxRef.current);
    }
  };
  const step = (d: number) => {
    const n = (idxRef.current + d + tracks.length) % tracks.length;
    onRef.current = true;
    setOn(true);
    idxRef.current = -1;
    playIdx(n);
  };
  const setVolume = (v: number) => {
    setVol(v);
    try {
      yt.current?.setVolume?.(v);
    } catch {}
    if (audio.current) audio.current.volume = v / 100;
  };

  const t = tracks[idx] || tracks[0];
  if (!tracks.some((x) => x.source)) return null;
  return (
    <div className={"fixed z-40 transition-opacity " + (hidden ? "pointer-events-none opacity-0" : "")} style={{ right: "max(12px, env(safe-area-inset-right))", bottom: "max(12px, env(safe-area-inset-bottom))" }}>
      <div
        className={`card absolute bottom-16 right-0 w-[min(300px,calc(100vw-24px))] p-4 transition-all ${open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div className="flex items-center gap-3">
          <div className={`relative h-16 w-16 shrink-0 rounded-full ${playing ? "spin" : ""}`} style={{ background: "repeating-radial-gradient(circle,#2b2433 0 2px,#3a3144 2px 4px)" }}>
            <div className="absolute inset-[30%] rounded-full bg-gradient-to-br from-pink to-lilac grid place-items-center">
              <div className="h-2 w-2 rounded-full bg-white" />
            </div>
          </div>
          <div className="min-w-0">
            <div className="font-cute text-lg leading-tight truncate">{t?.title}</div>
            <div className="text-sm opacity-70 truncate">{t?.artist}</div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-center gap-2">
          <button className="btn-soft !px-3" onClick={() => step(-1)} aria-label="Bài trước">⏮</button>
          <button className="btn !min-h-11 !px-5 !text-base" onClick={toggle} aria-label={playing ? "Tạm dừng" : "Phát nhạc"}>{playing ? "❚❚ Dừng" : "▶ Phát"}</button>
          <button className="btn-soft !px-3" onClick={() => step(1)} aria-label="Bài sau">⏭</button>
        </div>
        <label className="mt-3 flex items-center gap-2 text-sm">
          <span aria-hidden>🔈</span>
          <input type="range" min={0} max={100} value={vol} onChange={(e) => setVolume(+e.target.value)} className="w-full accent-[#e0567f]" aria-label="Âm lượng" />
        </label>
        {err && <p className="mt-2 text-xs text-pinkd">{err}</p>}
        <p className="mt-2 text-[11px] opacity-60">Nhạc phát qua YouTube. Tắt nhạc thì website vẫn chạy bình thường.</p>
        {/* Khung phát YouTube chính thức */}
        <div className="mt-2 overflow-hidden rounded-xl" style={{ height: open ? 120 : 1 }}>
          <div id="wtt-yt" />
        </div>
      </div>
      <button
        onClick={() => setOpen((o) => !o)}
        className={`relative h-14 w-14 rounded-full shadow-lg border-4 border-white ${playing ? "spin" : ""}`}
        style={{ background: "repeating-radial-gradient(circle,#2b2433 0 2px,#3a3144 2px 4px)" }}
        aria-label="Mở trình phát nhạc"
      >
        <span className="absolute inset-[30%] rounded-full bg-gradient-to-br from-pink to-lilac" />
      </button>
      {!on && !open && (
        <span className="pointer-events-none absolute -top-8 right-0 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs shadow pulse-soft">♪ Bấm để bật nhạc</span>
      )}
    </div>
  );
});

export default MusicPlayer;
