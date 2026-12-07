"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** สีตามตราศูนย์ CEAi */
export const C = {
  blue: "#1a73c8",
  blueSoft: "#e6f1fc",
  red: "#8e1518",
  redSoft: "#fbe7e7",
  navy: "#1b2f5b",
  ink: "#152849",
  muted: "#5b6b86",
  line: "#d5e0ee",
  ok: "#17844a",
  okSoft: "#e2f4ea",
  amber: "#b4540a",
  bg: "#f6f9fe",
};

export const ROOM_COLORS = ["#1a73c8", "#0f8a7e", "#6b3fb5", "#b4540a"];

export interface SlideDef {
  id: string;
  section: string;
  title: string;
  /** จำนวนขั้นที่กดเพื่อเผยทีละส่วน (ไม่นับสถานะเริ่มต้น) */
  steps: number;
  /** ประเด็นที่วิทยากรพูด หนึ่งบรรทัดต่อหนึ่งขั้น (ตำแหน่ง 0 คือสถานะเริ่มต้น) */
  talk: string[];
  /** คำสำคัญที่แสดงในแถบขวา */
  terms: [string, string][];
  render: (step: number) => ReactNode;
}

/** เผยเนื้อหาเมื่อถึงขั้นที่กำหนด */
export function R({
  at = 0,
  step,
  children,
  from = "up",
  delay = 0,
  style,
  className = "",
}: {
  at?: number;
  step: number;
  children: ReactNode;
  from?: "up" | "left" | "right" | "scale" | "none";
  delay?: number;
  style?: CSSProperties;
  className?: string;
}) {
  const on = step >= at;
  return (
    <div className={`sl-r sl-from-${from} ${on ? "on" : ""} ${className}`} style={{ transitionDelay: on ? `${delay}ms` : "0ms", ...style }}>
      {children}
    </div>
  );
}

/** พิมพ์ข้อความทีละตัวอักษร เมื่อ on เป็นจริง */
export function Typing({ text, on, speed = 26, caret = true }: { text: string; on: boolean; speed?: number; caret?: boolean }) {
  const chars = useRef<string[]>([]);
  const [n, setN] = useState(0);
  useEffect(() => {
    // แบ่งตามกลุ่มอักขระ เพื่อไม่ให้สระและวรรณยุกต์ไทยแยกจากพยัญชนะ
    const seg = typeof Intl !== "undefined" && "Segmenter" in Intl ? new Intl.Segmenter("th", { granularity: "grapheme" }) : null;
    chars.current = seg ? Array.from(seg.segment(text), (s) => s.segment) : Array.from(text);
    if (!on) {
      setN(0);
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setN(i);
      if (i >= chars.current.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [on, text, speed]);
  const done = n >= chars.current.length && chars.current.length > 0;
  return (
    <span>
      {chars.current.slice(0, n).join("")}
      {caret && on && !done && <span className="sl-caret" />}
    </span>
  );
}

/** นับตัวเลขขึ้นจนถึงค่าเป้าหมาย */
export function Count({ to, on, from = 0, ms = 900, format }: { to: number; on: boolean; from?: number; ms?: number; format?: (v: number) => string }) {
  const [v, setV] = useState(from);
  useEffect(() => {
    if (!on) {
      setV(from);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      const e = 1 - Math.pow(1 - k, 3);
      setV(from + (to - from) * e);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, to, from, ms]);
  const r = Math.round(v);
  return <>{format ? format(r) : r.toLocaleString("en-US")}</>;
}

/** การ์ดขาวขอบมน */
export function Card({ children, style, accent }: { children: ReactNode; style?: CSSProperties; accent?: string }) {
  return (
    <div
      style={{
        background: "#fff",
        border: `1.5px solid ${C.line}`,
        borderRadius: 18,
        padding: "18px 22px",
        boxShadow: "0 6px 18px rgba(21,40,73,.06)",
        borderTop: accent ? `6px solid ${accent}` : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** ป้ายเล็ก */
export function Tag({ children, color = C.blue, soft = C.blueSoft, style }: { children: ReactNode; color?: string; soft?: string; style?: CSSProperties }) {
  return (
    <span style={{ display: "inline-block", background: soft, color, fontWeight: 600, fontSize: 20, borderRadius: 999, padding: "3px 14px", ...style }}>
      {children}
    </span>
  );
}

/** ไอคอนเส้นแบบง่าย วาดด้วย SVG */
/** โลโก้จริงของเครื่องมือ (ไฟล์ใน public/images/logos) */
export function Logo({ name, size = 44, style }: { name: string; size?: number; style?: CSSProperties }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/images/logos/${name}.svg`} alt={name} width={size} height={size} style={{ display: "inline-block", verticalAlign: "middle", ...style }} />;
}

export function Icon({ name, size = 44, color = C.blue }: { name: string; size?: number; color?: string }) {
  if (name.startsWith("logo:")) return <Logo name={name.slice(5)} size={size} />;
  const p: Record<string, ReactNode> = {
    doc: <><path d="M7 3h7l5 5v13H7z" /><path d="M14 3v5h5M10 13h6M10 17h6" /></>,
    table: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M3 15h18M9 4v16M15 4v16" /></>,
    note: <><path d="M5 4h11l3 3v13H5z" /><path d="M9 9h6M9 13h6M9 17h3" /></>,
    chat: <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9h8M8 12h5" /></>,
    eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
    check: <><circle cx="12" cy="12" r="9" /><path d="M8 12.5l3 3 5-6" /></>,
    folder: <><path d="M3 6h7l2 2h9v11H3z" /></>,
    code: <><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12" /></>,
    cloud: <><path d="M7 18a4 4 0 010-8 5 5 0 019.6-1.2A4.5 4.5 0 0117 18z" /></>,
    git: <><circle cx="6" cy="6" r="2.2" /><circle cx="6" cy="18" r="2.2" /><circle cx="18" cy="9" r="2.2" /><path d="M6 8.2v7.6M18 11.2c0 3-6 2.5-9.5 5" /></>,
    phone: <><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></>,
    search: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l5 5" /></>,
    wrench: <><path d="M14.5 5.5a4.5 4.5 0 00-6 6L3 17l4 4 5.5-5.5a4.5 4.5 0 006-6l-3 3-3-3z" /></>,
    rocket: <><path d="M12 3c4 2 6 6 6 10l-3 3H9l-3-3c0-4 2-8 6-10z" /><circle cx="12" cy="10" r="2" /><path d="M9 19l-1 3M15 19l1 3" /></>,
    warn: <><path d="M12 3l10 18H2z" /><path d="M12 10v5M12 18v.5" /></>,
    filter: <><path d="M3 5h18l-7 8v6l-4 2v-8z" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
    link: <><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" /></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {p[name] ?? p.doc}
    </svg>
  );
}

/** แถวกล่องต่อกันด้วยลูกศร มีจุดวิ่งเมื่อ on */
export function Flow({
  items,
  step,
  at = 0,
  each = false,
  width = 1080,
}: {
  items: { icon: string; title: string; sub: string; color?: string }[];
  step: number;
  /** ขั้นที่เริ่มแสดง */
  at?: number;
  /** true = เผยทีละกล่องต่อหนึ่งขั้น */
  each?: boolean;
  width?: number;
}) {
  const n = items.length;
  const gap = 46;
  const w = (width - gap * (n - 1)) / n;
  return (
    <div style={{ position: "relative", width, display: "flex", gap }}>
      {items.map((it, i) => {
        const on = step >= (each ? at + i : at);
        return (
          <div key={it.title} style={{ position: "relative", width: w }}>
            <div className={`sl-r sl-from-up ${on ? "on" : ""}`} style={{ transitionDelay: on && !each ? `${i * 160}ms` : "0ms" }}>
              <Card accent={it.color ?? C.blue} style={{ textAlign: "center", padding: "16px 10px", minHeight: 168 }}>
                <Icon name={it.icon} color={it.color ?? C.blue} size={48} />
                <div style={{ fontSize: 24, fontWeight: 700, color: C.ink, marginTop: 6 }}>{it.title}</div>
                <div style={{ fontSize: 18, color: C.muted, lineHeight: 1.4, marginTop: 4 }}>{it.sub}</div>
              </Card>
            </div>
            {i < n - 1 && (
              <div className={`sl-arrow ${step >= (each ? at + i + 1 : at) ? "on" : ""}`} style={{ left: w + 4, width: gap - 8 }}>
                <span className="sl-dot" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** กรอบภาพหน้าจอจริง */
export function Shot({ src, caption, width, style }: { src: string; caption?: string; width: number; style?: CSSProperties }) {
  return (
    <figure style={{ margin: 0, width, ...style }}>
      <div style={{ border: `1.5px solid ${C.line}`, borderRadius: 14, overflow: "hidden", boxShadow: "0 10px 26px rgba(21,40,73,.14)", background: "#fff" }}>
        <div style={{ height: 26, background: "#eef2f8", display: "flex", alignItems: "center", gap: 6, padding: "0 10px" }}>
          {["#e06666", "#e2b24a", "#58b368"].map((c) => (
            <span key={c} style={{ width: 9, height: 9, borderRadius: 9, background: c }} />
          ))}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={caption ?? ""} style={{ display: "block", width: "100%" }} />
      </div>
      {caption && <figcaption style={{ fontSize: 17, color: C.muted, marginTop: 6 }}>ภาพหน้าจอจริง · {caption}</figcaption>}
    </figure>
  );
}

/** รายการตรวจที่ติ๊กทีละข้อ */
export function Checks({ items, step, at = 0, size = 24 }: { items: string[]; step: number; at?: number; size?: number }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {items.map((t, i) => {
        const on = step >= at + i;
        return (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: size, color: on ? C.ink : "#9aa8bd", transition: "color .4s" }}>
            <span className={`sl-tick ${on ? "on" : ""}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7" />
              </svg>
            </span>
            <span>{t}</span>
          </div>
        );
      })}
    </div>
  );
}

/** กล่องคำสั่ง (prompt) ที่พิมพ์ทีละตัวอักษร */
export function PromptBox({ text, on, label = "Prompt", style, speed = 14 }: { text: string; on: boolean; label?: string; style?: CSSProperties; speed?: number }) {
  return (
    <div style={{ borderRadius: 16, overflow: "hidden", border: `2px solid ${C.navy}`, background: "#fff", ...style }}>
      <div style={{ background: C.navy, color: "#fff", fontSize: 18, fontWeight: 600, padding: "5px 16px", letterSpacing: ".04em" }}>{label}</div>
      <div style={{ padding: "12px 18px", fontSize: 22, lineHeight: 1.6, color: C.ink, minHeight: 80, borderLeft: `6px solid ${C.red}`, background: C.blueSoft }}>
        <Typing text={text} on={on} speed={speed} />
      </div>
    </div>
  );
}
