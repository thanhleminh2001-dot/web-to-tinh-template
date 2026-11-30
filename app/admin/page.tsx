"use client";
import React, { useCallback, useEffect, useState } from "react";
import type { Content, Track } from "@/lib/content";

type Row = { id: string; response_code: string; name: string; choice: string; message: string | null; is_test: boolean; created_at: string; email_status: string; email_attempts: number; email_error: string | null };
const LABEL: Record<string, string> = { yes: "💗 Đồng ý", time: "🌷 Thêm thời gian", friend: "☁️ Làm bạn" };
const fmt = (iso: string, tz: string) => new Intl.DateTimeFormat("vi-VN", { timeZone: tz, dateStyle: "short", timeStyle: "short" }).format(new Date(iso));

async function api(path: string, init?: RequestInit) {
  const r = await fetch(path, init);
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(d.error || `Lỗi ${r.status}`), { status: r.status });
  return d;
}

export default function Admin() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [tab, setTab] = useState<"res" | "content" | "photos" | "music">("res");

  const check = useCallback(async () => {
    try {
      await api("/api/admin/settings");
      setAuthed(true);
    } catch (e) {
      const s = (e as { status?: number }).status;
      if (s === 503) {
        setAuthed(true);
        setErr((e as Error).message);
      } else setAuthed(false);
    }
  }, []);
  useEffect(() => {
    check();
  }, [check]);

  if (authed === null) return <Shell><p>Đang tải…</p></Shell>;
  if (!authed)
    return (
      <Shell>
        <form
          className="card mx-auto mt-16 max-w-sm p-6"
          onSubmit={async (e) => {
            e.preventDefault();
            setErr("");
            try {
              await api("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
              setAuthed(null);
              check();
            } catch (e) {
              setErr((e as Error).message);
            }
          }}
        >
          <h1 className="font-cute text-2xl">🐻‍❄️ Trang quản trị</h1>
          <label htmlFor="pw" className="mt-4 block text-sm">Mật khẩu quản trị</label>
          <input id="pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} className="mt-1 w-full rounded-xl border-2 border-[#f3dbe4] px-3 py-2.5 text-base" autoFocus />
          {err && <p className="mt-2 text-sm text-[#b02a52]">{err}</p>}
          <button className="btn mt-4 w-full">Đăng nhập</button>
        </form>
      </Shell>
    );

  return (
    <Shell>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-cute text-3xl">🐻‍❄️ Quản trị web tỏ tình</h1>
        <button className="btn-soft" onClick={async () => { await api("/api/admin/login", { method: "DELETE" }); setAuthed(false); }}>Đăng xuất</button>
      </div>
      {err && <p className="mt-3 rounded-xl bg-[#ffe1e6] px-3 py-2 text-sm">{err}. Xem README phần “Supabase”.</p>}
      <nav className="mt-4 flex flex-wrap gap-2">
        {([["res", "Phản hồi"], ["content", "Nội dung"], ["photos", "Ảnh album"], ["music", "Nhạc & cài đặt"]] as const).map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} className={"rounded-full px-4 py-2 font-cute " + (tab === k ? "bg-pinkd text-white" : "bg-white")}>{l}</button>
        ))}
      </nav>
      <div className="mt-4">
        {tab === "res" && <Responses />}
        {tab === "content" && <ContentEditor />}
        {tab === "photos" && <Photos />}
        {tab === "music" && <MusicSettings />}
      </div>
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return <main className="min-h-dvh bg-gradient-to-b from-blush to-[#eef0fb] px-4 py-6 sm:px-8"><div className="mx-auto max-w-4xl">{children}</div></main>;
}

function Responses() {
  const [rows, setRows] = useState<Row[]>([]);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState("");
  const load = useCallback(() => api("/api/admin/responses").then((d) => setRows(d.responses)).catch((e) => setMsg(e.message)), []);
  useEffect(() => {
    load();
  }, [load]);
  const resend = async (id: string) => {
    setBusy(id);
    try {
      const d = await api("/api/admin/resend", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
      setMsg(d.ok ? "Đã gửi lại email ✅" : "Gửi lại vẫn lỗi: " + d.email_error);
    } catch (e) {
      setMsg((e as Error).message);
    }
    setBusy("");
    load();
  };
  const delTests = async (id?: string) => {
    await api("/api/admin/responses" + (id ? `?id=${id}` : ""), { method: "DELETE" }).catch((e) => setMsg(e.message));
    load();
  };
  return (
    <section>
      <div className="flex flex-wrap gap-2">
        <button className="btn-soft" onClick={load}>↻ Tải lại</button>
        <button className="btn-soft" onClick={() => delTests()}>🧹 Xóa mọi phản hồi thử nghiệm</button>
      </div>
      {msg && <p className="mt-2 text-sm">{msg}</p>}
      {rows.length === 0 && <p className="card mt-4 p-6 text-center opacity-70">Chưa có câu trả lời nào. Hồi hộp ghê…</p>}
      <div className="mt-4 space-y-3">
        {rows.map((r) => (
          <article key={r.id} className="card p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-cute text-xl">{LABEL[r.choice] || r.choice} <span className="text-base opacity-70">· {r.name}</span></div>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {r.is_test && <span className="rounded-full bg-lilac px-2 py-1">Thử nghiệm</span>}
                <span className={"rounded-full px-2 py-1 " + (r.email_status === "sent" ? "bg-[#d4f5df]" : r.email_status === "failed" ? "bg-[#ffd6de]" : "bg-[#fff0b8]")}>
                  Email: {r.email_status === "sent" ? "đã gửi" : r.email_status === "failed" ? "lỗi" : "đang chờ"} ({r.email_attempts} lần)
                </span>
              </div>
            </div>
            {r.message && <p className="mt-2 whitespace-pre-wrap rounded-xl bg-white p-3">{r.message}</p>}
            <p className="mt-2 text-xs opacity-70">🇻🇳 {fmt(r.created_at, "Asia/Ho_Chi_Minh")} · Mã {r.response_code}</p>
            {r.email_error && <p className="mt-1 text-xs text-[#b02a52]">Lỗi email: {r.email_error}</p>}
            <div className="mt-2 flex flex-wrap gap-2">
              <button className="btn-soft !min-h-9 !py-1 text-sm" disabled={busy === r.id} onClick={() => resend(r.id)}>{busy === r.id ? "Đang gửi…" : "✉️ Gửi lại email"}</button>
              {r.is_test && <button className="btn-soft !min-h-9 !py-1 text-sm" onClick={() => delTests(r.id)}>Xóa bản thử</button>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ContentEditor() {
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");
  useEffect(() => {
    api("/api/admin/settings").then((d) => setText(JSON.stringify(d.content, null, 2))).catch((e) => setMsg(e.message));
  }, []);
  const save = async () => {
    let parsed: Content;
    try {
      parsed = JSON.parse(text);
    } catch {
      return setMsg("Nội dung chưa đúng định dạng JSON (kiểm tra dấu phẩy, ngoặc kép).");
    }
    try {
      await api("/api/admin/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ content: parsed }) });
      setMsg("Đã lưu ✅ Tải lại website để thấy thay đổi.");
    } catch (e) {
      setMsg((e as Error).message);
    }
  };
  return (
    <section className="card p-4">
      <p className="text-sm">Sửa chữ trực tiếp bên dưới (giữ nguyên tên khóa bên trái dấu hai chấm, chỉ sửa phần chữ trong ngoặc kép).</p>
      <textarea value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} className="mt-3 h-[60dvh] w-full rounded-xl border-2 border-[#f3dbe4] bg-white p-3 font-mono text-[13px]" />
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button className="btn" onClick={save}>Lưu nội dung</button>
        <span className="text-sm">{msg}</span>
      </div>
    </section>
  );
}

function Photos() {
  const [list, setList] = useState<{ name: string; url?: string }[]>([]);
  const [msg, setMsg] = useState("");
  const load = useCallback(() => api("/api/admin/photos").then((d) => setList(d.photos)).catch((e) => setMsg(e.message)), []);
  useEffect(() => {
    load();
  }, [load]);
  const upload = async (files: FileList | null, replace?: string) => {
    if (!files) return;
    setMsg("Đang tải lên…");
    for (const f of Array.from(files)) {
      const fd = new FormData();
      fd.append("file", f);
      if (replace) fd.append("name", replace);
      try {
        await api("/api/admin/photos", { method: "POST", body: fd });
      } catch (e) {
        setMsg((e as Error).message);
        return;
      }
    }
    setMsg("Xong ✅");
    load();
  };
  return (
    <section className="card p-4">
      <p className="text-sm">Ảnh được lưu trong kho riêng tư (Supabase Storage, bucket private). Ảnh xếp theo tên file, nên đặt tên 01.jpg, 02.jpg… để sắp thứ tự. Ba ảnh đầu tiên đi kèm ba dòng chữ trang trí.</p>
      <label className="btn mt-3 cursor-pointer">
        ＋ Thêm ảnh
        <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => upload(e.target.files)} />
      </label>
      {msg && <p className="mt-2 text-sm">{msg}</p>}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {list.map((p) => (
          <figure key={p.name} className="rounded-xl bg-white p-2 shadow">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {p.url && <img src={p.url} alt={p.name} className="aspect-[3/4] w-full rounded object-cover" />}
            <figcaption className="mt-1 truncate text-xs">{p.name}</figcaption>
            <div className="mt-1 flex gap-1">
              <label className="btn-soft !min-h-8 flex-1 cursor-pointer !px-2 !py-1 text-xs">
                Thay
                <input type="file" accept="image/*" className="hidden" onChange={(e) => upload(e.target.files, p.name)} />
              </label>
              <button className="btn-soft !min-h-8 !px-2 !py-1 text-xs" onClick={async () => { await api(`/api/admin/photos?name=${encodeURIComponent(p.name)}`, { method: "DELETE" }); load(); }}>Xóa</button>
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}

function MusicSettings() {
  const [content, setContent] = useState<Content | null>(null);
  const [testMode, setTestMode] = useState(false);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    api("/api/admin/settings").then((d) => { setContent(d.content); setTestMode(d.testMode); }).catch((e) => setMsg(e.message));
  }, []);
  if (!content) return <p>{msg || "Đang tải…"}</p>;
  const setTrack = (i: number, k: keyof Track, v: string) => setContent({ ...content, music: content.music.map((t, j) => (j === i ? { ...t, [k]: v } : t)) });
  const save = async () => {
    try {
      await api("/api/admin/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ content, testMode }) });
      setMsg("Đã lưu ✅");
    } catch (e) {
      setMsg((e as Error).message);
    }
  };
  const roles = ["Mở đầu, CV, AI, phiên tòa", "Mini game, lời nhắn, album, thư tương lai", "Lời tâm sự, bầu trời sao, thư tỏ tình, kết thúc"];
  return (
    <section className="card space-y-4 p-4">
      <h2 className="font-cute text-xl">Nhạc</h2>
      <p className="text-sm">Nguồn nhạc: <code>youtube:ID_VIDEO</code> (ID là phần sau <code>watch?v=</code>) hoặc link trực tiếp tới file .mp3 bạn có quyền sử dụng.</p>
      {content.music.map((t, i) => (
        <div key={i} className="grid gap-2 rounded-xl bg-white p-3 sm:grid-cols-3">
          <div className="text-xs opacity-70 sm:col-span-3">Bài {i + 1} · {roles[i] || ""}</div>
          <input className="rounded-lg border-2 border-[#f3dbe4] px-2 py-2" value={t.title} onChange={(e) => setTrack(i, "title", e.target.value)} placeholder="Tên bài" aria-label="Tên bài" />
          <input className="rounded-lg border-2 border-[#f3dbe4] px-2 py-2" value={t.artist} onChange={(e) => setTrack(i, "artist", e.target.value)} placeholder="Ca sĩ" aria-label="Ca sĩ" />
          <input className="rounded-lg border-2 border-[#f3dbe4] px-2 py-2" value={t.source} onChange={(e) => setTrack(i, "source", e.target.value)} placeholder="youtube:..." aria-label="Nguồn" />
        </div>
      ))}
      <h2 className="font-cute text-xl">Ghi âm giọng nói</h2>
      <input className="w-full rounded-lg border-2 border-[#f3dbe4] px-2 py-2" value={content.voiceUrl} onChange={(e) => setContent({ ...content, voiceUrl: e.target.value })} placeholder="Link file .mp3 / .m4a (để trống để ẩn)" aria-label="Link ghi âm" />
      <p className="text-xs opacity-70">Mẹo: tải file ghi âm lên Supabase Storage (bucket public riêng, ví dụ “voice”) rồi dán link vào đây. Ghi âm xuất hiện ở chương 08 và trong thư tỏ tình.</p>
      <h2 className="font-cute text-xl">Chế độ kiểm thử</h2>
      <label className="flex items-center gap-3">
        <input type="checkbox" checked={testMode} onChange={(e) => setTestMode(e.target.checked)} className="h-5 w-5 accent-[#e0567f]" />
        Đánh dấu mọi phản hồi mới là “thử nghiệm” (bật khi tự test, NHỚ TẮT trước khi gửi link cho em)
      </label>
      <p className="text-xs opacity-70">Khi bạn đang đăng nhập trang quản trị trên cùng trình duyệt, phản hồi bạn gửi luôn được đánh dấu thử nghiệm.</p>
      <div className="flex items-center gap-3">
        <button className="btn" onClick={save}>Lưu</button>
        <span className="text-sm">{msg}</span>
      </div>
    </section>
  );
}
