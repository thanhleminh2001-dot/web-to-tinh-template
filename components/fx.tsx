"use client";
import React, { useEffect, useRef, useState } from "react";

// Chữ hiện dần; chạm vào để hiện hết ngay (bỏ qua hiệu ứng dài)
export function Typewriter({ text, speed = 35, onDone, className = "", skip = false }: { text: string; speed?: number; onDone?: () => void; className?: string; skip?: boolean }) {
  const [n, setN] = useState(skip ? text.length : 0);
  const done = useRef(false);
  useEffect(() => {
    if (n >= text.length) {
      if (!done.current) {
        done.current = true;
        onDone?.();
      }
      return;
    }
    const t = setTimeout(() => setN((v) => v + 1), text[n - 1] === "." || text[n - 1] === "…" ? speed * 8 : speed);
    return () => clearTimeout(t);
  }, [n, text, speed, onDone]);
  return (
    <span className={className} onClick={() => setN(text.length)}>
      {text.slice(0, n)}
      {n < text.length && <span className="inline-block w-[2px] h-[1em] align-[-2px] bg-pinkd animate-pulse ml-0.5" />}
    </span>
  );
}

// Pháo hoa trái tim + confetti pastel + hoa anh đào trên canvas
export function Celebration({ active, duration = 9000 }: { active: boolean; duration?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!active) return;
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => {
      c.width = innerWidth * dpr;
      c.height = innerHeight * dpr;
    };
    resize();
    addEventListener("resize", resize);
    const colors = ["#ffb3cb", "#ff7aa2", "#bfe0f7", "#d9c8f2", "#fff0b8", "#ffd6e4", "#a8e6cf"];
    type P = { x: number; y: number; vx: number; vy: number; s: number; c: string; r: number; vr: number; k: 0 | 1 | 2; life: number };
    const ps: P[] = [];
    const heart = (x: number, y: number, s: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y + s * 0.3);
      ctx.bezierCurveTo(x, y, x - s / 2, y, x - s / 2, y + s * 0.3);
      ctx.bezierCurveTo(x - s / 2, y + s * 0.6, x, y + s * 0.8, x, y + s);
      ctx.bezierCurveTo(x, y + s * 0.8, x + s / 2, y + s * 0.6, x + s / 2, y + s * 0.3);
      ctx.bezierCurveTo(x + s / 2, y, x, y, x, y + s * 0.3);
      ctx.fill();
    };
    const burst = () => {
      const cx = innerWidth * (0.15 + Math.random() * 0.7);
      const cy = innerHeight * (0.15 + Math.random() * 0.35);
      const col = colors[(Math.random() * 3) | 0];
      for (let i = 0; i < 28; i++) {
        // các hạt bay theo hình trái tim
        const t = (i / 28) * Math.PI * 2;
        const hx = 16 * Math.sin(t) ** 3;
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        ps.push({ x: cx, y: cy, vx: hx * 0.32, vy: hy * 0.32, s: 9, c: col, r: 0, vr: 0, k: 0, life: 70 });
      }
    };
    const confetti = (n: number) => {
      for (let i = 0; i < n; i++)
        ps.push({ x: Math.random() * innerWidth, y: -20 - Math.random() * 200, vx: (Math.random() - 0.5) * 2, vy: 2 + Math.random() * 3, s: 6 + Math.random() * 6, c: colors[(Math.random() * colors.length) | 0], r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, k: Math.random() < 0.3 ? 2 : 1, life: 400 });
    };
    confetti(140);
    let frame = 0;
    let raf = 0;
    const end = performance.now() + duration;
    const loop = (now: number) => {
      frame++;
      if (now < end && frame % 40 === 0) burst();
      if (now < end && frame % 30 === 0) confetti(10);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.life--;
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        if (p.k === 0) {
          p.vx *= 0.96;
          p.vy = p.vy * 0.96 + 0.05;
        } else p.vx += Math.sin((frame + i) / 20) * 0.05;
        if (p.life <= 0 || p.y > innerHeight + 30) {
          ps.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.k === 0 ? Math.min(1, p.life / 30) : 1;
        ctx.fillStyle = p.c;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        if (p.k === 0) heart(0, 0, p.s);
        else if (p.k === 1) ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        else {
          ctx.fillStyle = "#ffc2d6";
          ctx.beginPath();
          ctx.ellipse(0, 0, p.s / 2, p.s, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (now < end || ps.length) raf = requestAnimationFrame(loop);
      else ctx.clearRect(0, 0, innerWidth, innerHeight);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
    };
  }, [active, duration]);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-30 h-full w-full" aria-hidden="true" />;
}

export function useToast() {
  const [msg, setMsg] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const show = (m: string) => {
    setMsg(m);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(""), 2200);
  };
  const node = (
    <div aria-live="polite" className={`pointer-events-none fixed left-1/2 top-20 z-50 -translate-x-1/2 rounded-full bg-white px-4 py-2 text-center font-cute shadow-lg transition-all ${msg ? "opacity-100" : "opacity-0 -translate-y-2"}`}>
      {msg}
    </div>
  );
  return { show, node };
}

export function Bubble({ children, className = "", tail = "left" }: { children: React.ReactNode; className?: string; tail?: "left" | "right" | "bottom" }) {
  return (
    <div className={`relative rounded-2xl bg-white px-4 py-3 shadow-md font-cute ${className}`}>
      {children}
      <span
        className="absolute h-4 w-4 rotate-45 bg-white"
        style={tail === "left" ? { left: 22, bottom: -7 } : tail === "right" ? { right: 22, bottom: -7 } : { left: "50%", bottom: -7, marginLeft: -8 }}
      />
    </div>
  );
}
