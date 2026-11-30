"use client";
import React, { useMemo } from "react";

export type Mood = "happy" | "nervous" | "blush" | "love" | "calm" | "wow";

const INK = "#5b3a4b";

function Eyes({ mood, x1, x2, y }: { mood: Mood; x1: number; x2: number; y: number }) {
  if (mood === "happy")
    return (
      <g stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round">
        <path d={`M${x1 - 8} ${y + 3} q8 -10 16 0`} />
        <path d={`M${x2 - 8} ${y + 3} q8 -10 16 0`} />
      </g>
    );
  if (mood === "love")
    return (
      <g fill="#ff6f9a">
        {[x1, x2].map((x) => (
          <path key={x} transform={`translate(${x - 9} ${y - 8}) scale(.75)`} d="M12 21C-2 12 1 2 7 2c2.5 0 4.4 1.6 5 3.4C12.6 3.6 14.5 2 17 2c6 0 9 10-5 19Z" />
        ))}
      </g>
    );
  if (mood === "calm")
    return (
      <g stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round">
        <path d={`M${x1 - 7} ${y} q7 6 14 0`} />
        <path d={`M${x2 - 7} ${y} q7 6 14 0`} />
      </g>
    );
  const r = mood === "wow" ? 8 : 7;
  return (
    <g className="blink">
      {[x1, x2].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={y} rx={r} ry={r + 1.5} fill={INK} />
          <circle cx={x + 2.5} cy={y - 3} r="2.6" fill="#fff" />
        </g>
      ))}
    </g>
  );
}

export function Bear({
  mood = "happy",
  outfit = "none",
  hold = "none",
  className = "",
  style,
}: {
  mood?: Mood;
  outfit?: "none" | "suit" | "judge" | "scarf";
  hold?: "none" | "letter" | "cv" | "gavel" | "heart";
  className?: string;
  style?: React.CSSProperties;
}) {
  const blush = mood === "blush" || mood === "love" || mood === "nervous";
  return (
    <svg viewBox="0 0 200 230" className={className} style={style} role="img" aria-label="Chú gấu">
      <ellipse cx="100" cy="222" rx="62" ry="7" fill="#000" opacity=".08" />
      {/* body */}
      <ellipse cx="100" cy="172" rx="58" ry="50" fill="#fffdfb" stroke="#ecdfe4" strokeWidth="3" />
      {outfit === "suit" && (
        <g>
          <path d="M44 165 Q48 125 100 124 Q152 125 156 165 Q158 205 140 218 L60 218 Q42 205 44 165Z" fill="#9db4e3" />
          <path d="M84 126 L100 168 L116 126Z" fill="#fff" />
          <path d="M100 168 L84 126 L74 132 L92 172Z M100 168 L116 126 L126 132 L108 172Z" fill="#7f97cc" />
          <path d="M88 132 L100 138 L112 132 L112 144 L100 138 L88 144Z" fill="#ff8fb0" />
          <circle cx="100" cy="182" r="3" fill="#fff" />
          <circle cx="100" cy="198" r="3" fill="#fff" />
        </g>
      )}
      {outfit === "judge" && (
        <g>
          <path d="M42 165 Q46 125 100 124 Q154 125 158 165 Q160 205 142 218 L58 218 Q40 205 42 165Z" fill="#a993d6" />
          <path d="M86 126 Q100 150 114 126" fill="#fff" />
        </g>
      )}
      {outfit === "scarf" && <path d="M58 128 Q100 146 142 128 L146 140 Q100 160 54 140Z M120 140 l12 0 l-4 30 l-10 0Z" fill="#ff9fbd" />}
      {/* arms */}
      <ellipse cx="50" cy="168" rx="16" ry="22" fill="#fffdfb" stroke="#ecdfe4" strokeWidth="3" transform="rotate(25 50 168)" />
      <ellipse cx="150" cy="168" rx="16" ry="22" fill="#fffdfb" stroke="#ecdfe4" strokeWidth="3" transform="rotate(-25 150 168)" />
      {/* ears */}
      <circle cx="50" cy="42" r="22" fill="#fffdfb" stroke="#ecdfe4" strokeWidth="3" />
      <circle cx="150" cy="42" r="22" fill="#fffdfb" stroke="#ecdfe4" strokeWidth="3" />
      <circle cx="50" cy="44" r="11" fill="#ffd3e0" />
      <circle cx="150" cy="44" r="11" fill="#ffd3e0" />
      {/* head */}
      <ellipse cx="100" cy="86" rx="72" ry="60" fill="#fffdfb" stroke="#ecdfe4" strokeWidth="3" />
      {outfit === "judge" && (
        <g fill="#fff" stroke="#e5dbe8" strokeWidth="2">
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle cx={30 - i * 2} cy={70 + i * 18} r="12" />
              <circle cx={170 + i * 2} cy={70 + i * 18} r="12" />
            </g>
          ))}
          <path d="M40 46 Q100 0 160 46 Q100 34 40 46Z" />
        </g>
      )}
      <Eyes mood={mood} x1={74} x2={126} y={82} />
      {blush && (
        <g fill="#ff9fbd" opacity={mood === "blush" ? 0.85 : 0.55}>
          <ellipse cx="58" cy="104" rx="13" ry="8" />
          <ellipse cx="142" cy="104" rx="13" ry="8" />
          {mood === "blush" && <path d="M50 101 l5 6 M58 100 l5 6 M134 100 l5 6 M142 100 l5 6" stroke="#f06d96" strokeWidth="2" />}
        </g>
      )}
      {!blush && (
        <g fill="#ffc6d7" opacity=".5">
          <ellipse cx="58" cy="104" rx="11" ry="7" />
          <ellipse cx="142" cy="104" rx="11" ry="7" />
        </g>
      )}
      <ellipse cx="100" cy="106" rx="22" ry="16" fill="#f7efea" />
      <ellipse cx="100" cy="99" rx="8" ry="5.5" fill={INK} />
      {mood === "wow" ? (
        <ellipse cx="100" cy="114" rx="5" ry="6" fill={INK} />
      ) : mood === "nervous" ? (
        <path d="M90 115 q5 -4 10 0 q5 4 10 0" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M92 111 q8 8 16 0" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
      )}
      {mood === "nervous" && <path d="M168 50 q8 14 0 18 q-8 -4 0 -18Z" fill="#9fd3f5" />}
      {/* held item */}
      {hold === "letter" && (
        <g transform="translate(66 150) rotate(-6)">
          <rect width="70" height="48" rx="6" fill="#fff" stroke="#f4a3bd" strokeWidth="3" />
          <path d="M0 4 L35 28 L70 4" fill="none" stroke="#f4a3bd" strokeWidth="3" />
          <path transform="translate(26 20) scale(.75)" d="M12 21C-2 12 1 2 7 2c2.5 0 4.4 1.6 5 3.4C12.6 3.6 14.5 2 17 2c6 0 9 10-5 19Z" fill="#e0567f" />
        </g>
      )}
      {hold === "cv" && (
        <g transform="translate(64 140) rotate(5)">
          <rect width="72" height="76" rx="5" fill="#fff" stroke="#c7b6e6" strokeWidth="3" />
          <text x="36" y="22" textAnchor="middle" fontSize="16" fontFamily="Itim" fill="#9b84c9">CV</text>
          <rect x="12" y="32" width="48" height="5" rx="2" fill="#f4c4d4" />
          <rect x="12" y="44" width="40" height="5" rx="2" fill="#d9c8f2" />
          <rect x="12" y="56" width="44" height="5" rx="2" fill="#bfe0f7" />
        </g>
      )}
      {hold === "gavel" && (
        <g transform="translate(140 120) rotate(-30)">
          <rect x="-4" y="0" width="8" height="56" rx="3" fill="#c79a74" />
          <rect x="-18" y="-14" width="36" height="18" rx="5" fill="#a87652" />
        </g>
      )}
      {hold === "heart" && (
        <path transform="translate(70 140) scale(2.5)" d="M12 21C-2 12 1 2 7 2c2.5 0 4.4 1.6 5 3.4C12.6 3.6 14.5 2 17 2c6 0 9 10-5 19Z" fill="#ff7aa2" stroke="#fff" strokeWidth="1" />
      )}
      {/* paws in front */}
      <ellipse cx="78" cy="214" rx="18" ry="10" fill="#fffdfb" stroke="#ecdfe4" strokeWidth="3" />
      <ellipse cx="122" cy="214" rx="18" ry="10" fill="#fffdfb" stroke="#ecdfe4" strokeWidth="3" />
    </svg>
  );
}

export function Bunny({ mood = "happy", className = "", style, flower = false }: { mood?: Mood; className?: string; style?: React.CSSProperties; flower?: boolean }) {
  const blush = mood === "blush" || mood === "love";
  return (
    <svg viewBox="0 0 200 250" className={className} style={style} role="img" aria-label="Chú thỏ">
      <ellipse cx="100" cy="242" rx="56" ry="7" fill="#000" opacity=".08" />
      {/* ears */}
      <g>
        <ellipse cx="68" cy="52" rx="20" ry="50" fill="#fff" stroke="#f1dfe6" strokeWidth="3" transform="rotate(-10 68 52)" />
        <ellipse cx="68" cy="56" rx="9" ry="36" fill="#ffc7d9" transform="rotate(-10 68 56)" />
        <ellipse cx="134" cy="56" rx="20" ry="50" fill="#fff" stroke="#f1dfe6" strokeWidth="3" transform="rotate(16 134 56)" />
        <ellipse cx="134" cy="60" rx="9" ry="36" fill="#ffc7d9" transform="rotate(16 134 60)" />
      </g>
      <ellipse cx="100" cy="196" rx="52" ry="46" fill="#fff" stroke="#f1dfe6" strokeWidth="3" />
      <path d="M62 170 Q100 196 138 170 L140 186 Q100 210 60 186Z" fill="#cfe6fb" />
      <ellipse cx="62" cy="194" rx="13" ry="19" fill="#fff" stroke="#f1dfe6" strokeWidth="3" transform="rotate(20 62 194)" />
      <ellipse cx="138" cy="194" rx="13" ry="19" fill="#fff" stroke="#f1dfe6" strokeWidth="3" transform="rotate(-20 138 194)" />
      <ellipse cx="100" cy="128" rx="62" ry="52" fill="#fff" stroke="#f1dfe6" strokeWidth="3" />
      {/* bow */}
      <g transform="translate(132 84)">
        <path d="M0 0 L-16 -10 L-16 10Z M0 0 L16 -10 L16 10Z" fill="#ff8fb0" />
        <circle r="5" fill="#e0567f" />
      </g>
      {flower && (
        <g transform="translate(70 82)">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-7" rx="5" ry="8" fill="#ffd1e0" transform={`rotate(${a})`} />
          ))}
          <circle r="4" fill="#ffe08a" />
        </g>
      )}
      <Eyes mood={mood} x1={78} x2={122} y={126} />
      <g fill="#ffa8c3" opacity={blush ? 0.9 : 0.55}>
        <ellipse cx="64" cy="146" rx="11" ry="7" />
        <ellipse cx="136" cy="146" rx="11" ry="7" />
      </g>
      <path d="M95 142 L105 142 L100 148Z" fill="#f17ea1" />
      {mood === "wow" ? (
        <ellipse cx="100" cy="156" rx="4" ry="5" fill={INK} />
      ) : (
        <path d="M100 148 q-6 8 -11 2 M100 148 q6 8 11 2" stroke={INK} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      )}
      <ellipse cx="80" cy="236" rx="16" ry="9" fill="#fff" stroke="#f1dfe6" strokeWidth="3" />
      <ellipse cx="120" cy="236" rx="16" ry="9" fill="#fff" stroke="#f1dfe6" strokeWidth="3" />
    </svg>
  );
}

export const HEART_D = "M12 21C-2 12 1 2 7 2c2.5 0 4.4 1.6 5 3.4C12.6 3.6 14.5 2 17 2c6 0 9 10-5 19Z";

export function Heart({ size = 24, color = "#ff7aa2", className = "", style }: { size?: number; color?: string; className?: string; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 23" className={className} style={style} aria-hidden="true">
      <path d={HEART_D} fill={color} />
    </svg>
  );
}

export function Cloud({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 160 70" className={className} style={style} aria-hidden="true">
      <path d="M20 60 Q0 60 4 44 Q8 30 26 34 Q28 12 52 14 Q66 0 86 10 Q104 2 116 20 Q140 16 144 36 Q160 40 156 52 Q152 62 136 60Z" fill="#fff" opacity=".95" />
    </svg>
  );
}

// Hoa anh đào / sao / tim rơi nền
export function Petals({ count = 18, kind = "petal" }: { count?: number; kind?: "petal" | "heart" }) {
  const items = useMemo(() => {
    let s = 143;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    return Array.from({ length: count }, () => ({ left: r() * 100, size: 10 + r() * 14, dur: 9 + r() * 10, delay: -r() * 18, dx: (r() - 0.3) * 120, op: 0.5 + r() * 0.4 }));
  }, [count]);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {items.map((p, i) => (
        <svg
          key={i}
          className="petal"
          width={p.size}
          height={p.size}
          viewBox="0 0 24 24"
          style={{ left: `${p.left}%`, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`, opacity: p.op, ["--dx" as string]: `${p.dx}px` }}
        >
          {kind === "petal" ? <path d="M12 2 C18 6 20 14 12 22 C4 14 6 6 12 2 Z M12 2 L13 6 L11 6Z" fill="#ffc2d6" /> : <path d={HEART_D} fill="#ff9fbd" />}
        </svg>
      ))}
    </div>
  );
}

export function SakuraTree({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  const blobs = [
    [60, 70, 46], [110, 50, 52], [160, 76, 44], [90, 100, 40], [140, 104, 42], [36, 104, 30], [186, 110, 28],
  ];
  return (
    <svg viewBox="0 0 220 260" className={className} style={style} aria-hidden="true">
      <path d="M104 250 Q98 190 110 150 Q90 130 70 128 Q96 124 112 138 Q120 116 140 108 Q124 128 122 150 Q118 200 128 250Z" fill="#b88a7a" />
      {blobs.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#ffc9da" : "#ffb3cb"} />
      ))}
      {blobs.map(([x, y, r], i) => (
        <circle key={"h" + i} cx={x - r / 3} cy={y - r / 3} r={r / 2.6} fill="#ffe0ea" opacity=".8" />
      ))}
    </svg>
  );
}

export function SkyScene({ children, petals = true }: { children?: React.ReactNode; petals?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(180deg,#bfe0f7 0%,#dcd3f5 45%,#ffe0ec 80%,#fff3f6 100%)" }}>
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-72 rounded-full" style={{ background: "radial-gradient(circle,#fff8e0 0%,rgba(255,248,224,0) 70%)" }} />
      <Cloud className="absolute top-[8%] w-40 opacity-90" style={{ animation: "drift 60s linear infinite", animationDelay: "-10s" }} />
      <Cloud className="absolute top-[22%] w-28 opacity-80" style={{ animation: "drift 80s linear infinite", animationDelay: "-45s" }} />
      <Cloud className="absolute top-[4%] w-24 opacity-70" style={{ animation: "drift 95s linear infinite", animationDelay: "-70s" }} />
      <svg className="absolute bottom-0 left-0 w-full h-[22%]" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 50 Q80 20 160 46 T320 40 T400 44 V100 H0Z" fill="#ffd9e6" />
        <path d="M0 70 Q100 46 200 66 T400 60 V100 H0Z" fill="#fbe9f0" />
      </svg>
      {petals && <Petals />}
      {children}
    </div>
  );
}

export function NightScene({ children, lake = true, moon = true }: { children?: React.ReactNode; lake?: boolean; moon?: boolean }) {
  const stars = useMemo(() => {
    let s = 7;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    return Array.from({ length: 70 }, () => ({ x: r() * 100, y: r() * (lake ? 58 : 95), s: 1 + r() * 2.2, d: r() * 3 }));
  }, [lake]);
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(180deg,#27336a 0%,#4a5aa0 45%,#8d8fd0 75%,#c6b5e6 100%)" }}>
      <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
        {stars.map((t, i) => (
          <circle key={i} cx={`${t.x}%`} cy={`${t.y}%`} r={t.s} fill="#fffbe8" className="twinkle" style={{ animationDelay: `${t.d}s` }} />
        ))}
      </svg>
      {moon && <div className="absolute top-[7%] right-[10%] h-28 w-28 sm:h-36 sm:w-36 rounded-full" style={{ background: "radial-gradient(circle at 40% 40%,#fffdf0,#ffeec4 60%,#f5dca8)", boxShadow: "0 0 60px 20px rgba(255,240,200,.45)" }} />}
      {lake && (
        <div className="absolute bottom-0 left-0 right-0 h-[34%]" style={{ background: "linear-gradient(180deg,#6f74b8,#3e4887)" }}>
          <div className="absolute top-2 right-[13%] h-24 w-10 sm:w-14 blur-md opacity-60" style={{ background: "linear-gradient(180deg,#fff3c9,transparent)" }} />
          {[20, 40, 60].map((t) => (
            <div key={t} className="absolute h-[2px] rounded bg-white/30" style={{ top: `${t}%`, left: `${10 + t / 2}%`, width: `${30 - t / 4}%` }} />
          ))}
        </div>
      )}
      {children}
    </div>
  );
}

export function Sticker({ children, className = "", onClick, label }: { children: React.ReactNode; className?: string; onClick?: () => void; label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={(e) => {
        const el = e.currentTarget;
        el.animate([{ transform: "scale(1) rotate(0)" }, { transform: "scale(1.35) rotate(-12deg)" }, { transform: "scale(1) rotate(0)" }], { duration: 450 });
        onClick?.();
      }}
      className={"absolute grid place-items-center rounded-full bg-white/90 shadow-md border-2 border-white h-12 w-12 text-2xl " + className}
    >
      {children}
    </button>
  );
}
