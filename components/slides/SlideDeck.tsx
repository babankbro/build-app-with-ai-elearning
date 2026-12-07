"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Pause, Play, LayoutGrid, RotateCcw } from "lucide-react";
import { C, type SlideDef } from "./kit";
import { SLIDES } from "./slides";
import "./slides.css";

const W = 1600;
const H = 900;

export default function SlideDeck() {
  const [idx, setIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [scale, setScale] = useState(0.5);
  const [auto, setAuto] = useState(false);
  const [picker, setPicker] = useState(false);
  const [full, setFull] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const slide: SlideDef = SLIDES[idx];

  const go = useCallback((i: number, s = 0) => {
    const n = Math.max(0, Math.min(SLIDES.length - 1, i));
    setIdx(n);
    setStep(Math.max(0, Math.min(SLIDES[n].steps, s)));
  }, []);

  const next = useCallback(() => {
    if (step < slide.steps) setStep(step + 1);
    else if (idx < SLIDES.length - 1) go(idx + 1, 0);
    else setAuto(false);
  }, [step, slide.steps, idx, go]);

  const prev = useCallback(() => {
    if (step > 0) setStep(step - 1);
    else if (idx > 0) go(idx - 1, SLIDES[idx - 1].steps);
  }, [step, idx, go]);

  // เปิดตามลิงก์ ?s=เลขสไลด์
  useEffect(() => {
    const s = Number(new URLSearchParams(window.location.search).get("s"));
    if (s >= 1 && s <= SLIDES.length) go(s - 1, 0);
  }, [go]);

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("s", String(idx + 1));
    window.history.replaceState(null, "", url.toString());
  }, [idx]);

  // ปรับขนาดเวที 16:9 ให้พอดีพื้นที่
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const fit = () => {
      const r = el.getBoundingClientRect();
      setScale(Math.min(r.width / W, r.height / H));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [full]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) {
        e.preventDefault();
        next();
      } else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") go(0);
      else if (e.key === "End") go(SLIDES.length - 1);
      else if (e.key.toLowerCase() === "f") toggleFull();
      else if (e.key.toLowerCase() === "g") setPicker((p) => !p);
      else if (e.key.toLowerCase() === "p") setAuto((a) => !a);
      else if (e.key === "Escape") setPicker(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // เล่นอัตโนมัติ
  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(next, step === 0 ? 3200 : 3800);
    return () => clearTimeout(id);
  }, [auto, next, step, idx]);

  useEffect(() => {
    const onFs = () => setFull(document.fullscreenElement === wrapRef.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  function toggleFull() {
    const el = wrapRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.().catch(() => setFull((f) => !f)); // ถ้าเบราว์เซอร์ไม่ยอม ใช้โหมดเต็มหน้าต่างแทน
  }

  const sections = Array.from(new Set(SLIDES.map((s) => s.section)));
  const talk = slide.talk[Math.min(step, slide.talk.length - 1)] ?? "";

  return (
    <div ref={wrapRef} className={`sl-wrap ${full ? "sl-full" : ""}`}>
      <div ref={frameRef} className="sl-frame">
        <div className="sl-stage" style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})` }}>
          {/* แถบหัว */}
          <div className="sl-top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/ceai.png" alt="CEAi" style={{ height: 44, borderRadius: 6 }} />
            <span className="sl-section">{slide.section}</span>
            <span className="sl-title">{slide.title}</span>
            <span className="sl-num">
              {idx + 1} / {SLIDES.length}
            </span>
          </div>

          {/* พื้นที่ฉาก */}
          <div className="sl-main" key={slide.id}>
            {slide.render(step)}
          </div>

          {/* แถบคำสำคัญ */}
          <aside className="sl-side">
            <div className="sl-side-h">คำสำคัญ</div>
            {slide.terms.map(([w, d]) => (
              <div key={w} className="sl-term">
                <b>{w}</b>
                <span>{d}</span>
              </div>
            ))}
            <div className="sl-steps">
              {Array.from({ length: slide.steps + 1 }, (_, i) => (
                <span key={i} className={i <= step ? "on" : ""} />
              ))}
            </div>
          </aside>

          {/* ประเด็นที่พูด */}
          <div className="sl-talk">
            <span className="sl-talk-l">ประเด็น</span>
            <span key={`${slide.id}-${step}`} className="sl-talk-t">
              {talk}
            </span>
          </div>
          <div className="sl-progress">
            <span style={{ width: `${((idx + step / (slide.steps + 1)) / SLIDES.length) * 100}%` }} />
          </div>
        </div>

        {/* แถบเลือกหน้า */}
        {picker && (
          <div className="sl-picker" onClick={() => setPicker(false)}>
            <div className="sl-picker-in" onClick={(e) => e.stopPropagation()}>
              <div className="sl-picker-h">
                เลือกหน้าสไลด์
                <button onClick={() => setPicker(false)} aria-label="ปิด">
                  ×
                </button>
              </div>
              {sections.map((sec) => (
                <div key={sec}>
                  <div className="sl-picker-sec">{sec}</div>
                  <div className="sl-picker-grid">
                    {SLIDES.map((s, i) =>
                      s.section === sec ? (
                        <button
                          key={s.id}
                          className={i === idx ? "cur" : ""}
                          onClick={() => {
                            go(i, 0);
                            setPicker(false);
                          }}
                        >
                          <b>{i + 1}</b>
                          <span>{s.title}</span>
                        </button>
                      ) : null
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* แถบควบคุม */}
      <div className="sl-bar">
        <button onClick={prev} disabled={idx === 0 && step === 0} aria-label="ย้อนกลับ" title="ย้อนกลับ (←)">
          <ChevronLeft size={20} />
        </button>
        <button onClick={next} disabled={idx === SLIDES.length - 1 && step === slide.steps} className="primary" aria-label="ถัดไป" title="ถัดไป (→ หรือ Space)">
          ถัดไป <ChevronRight size={20} />
        </button>
        <button onClick={() => setStep(0)} aria-label="เล่นหน้านี้ใหม่" title="เล่นหน้านี้ใหม่">
          <RotateCcw size={18} />
        </button>
        <button onClick={() => setAuto((a) => !a)} aria-pressed={auto} title="เล่นอัตโนมัติ (P)">
          {auto ? <Pause size={18} /> : <Play size={18} />} {auto ? "หยุด" : "เล่นอัตโนมัติ"}
        </button>
        <select
          value={idx}
          onChange={(e) => go(Number(e.target.value), 0)}
          aria-label="เลือกหน้าสไลด์"
          style={{ color: C.ink }}
        >
          {SLIDES.map((s, i) => (
            <option key={s.id} value={i}>
              {i + 1}. {s.title}
            </option>
          ))}
        </select>
        <button onClick={() => setPicker(true)} title="ดูทุกหน้า (G)">
          <LayoutGrid size={18} /> ทุกหน้า
        </button>
        <span className="sl-bar-info">
          หน้า {idx + 1}/{SLIDES.length} · ขั้น {step}/{slide.steps}
        </span>
        <button onClick={toggleFull} className="primary" title="เต็มจอ (F)">
          {full ? <Minimize2 size={18} /> : <Maximize2 size={18} />} {full ? "ออกจากเต็มจอ" : "เต็มจอ"}
        </button>
      </div>
    </div>
  );
}
