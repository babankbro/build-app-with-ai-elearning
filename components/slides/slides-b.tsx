"use client";

import { BOOKINGS, CAPACITY, CONFLICTS, GRANTS, ROOMS } from "@/lib/slides-data";
import { C, Card, Checks, Count, Flow, Icon, Logo, PromptBox, R, ROOM_COLORS, Shot, Tag, type SlideDef } from "./kit";

const h2 = { fontSize: 30, fontWeight: 700, color: C.ink, margin: 0 } as const;
const p = { fontSize: 22, lineHeight: 1.55, color: C.muted, margin: 0 } as const;
const DAYS = ["จันทร์ 14", "อังคาร 15", "พุธ 16", "พฤหัสบดี 17", "ศุกร์ 18"];
const CONFLICT_IDS = new Set(CONFLICTS.flat());
const OVER_IDS = new Set(BOOKINGS.filter((b) => b.n > CAPACITY[b.r]).map((b) => b.id));
const hm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/* ---------- ตารางรายสัปดาห์จากข้อมูลจริง 40 รายการ ---------- */
function WeekGrid({
  show = true,
  conflicts = false,
  room = -1,
  onlyConflicts = false,
  width = 1100,
  height = 430,
}: {
  show?: boolean;
  conflicts?: boolean;
  room?: number;
  onlyConflicts?: boolean;
  width?: number;
  height?: number;
}) {
  const axis = 62;
  const head = 30;
  const dayW = (width - axis) / 5;
  const laneW = dayW / 4;
  const y = (m: number) => head + ((m - 480) / 540) * (height - head);
  return (
    <div style={{ position: "relative", width, height, background: "#fff", border: `1.5px solid ${C.line}`, borderRadius: 14, overflow: "hidden" }}>
      {DAYS.map((d, i) => (
        <div key={d} style={{ position: "absolute", left: axis + i * dayW, top: 0, width: dayW, height, borderLeft: `1.5px solid ${C.line}` }}>
          <div style={{ height: head, background: "#eef4fb", fontSize: 16, fontWeight: 600, textAlign: "center", lineHeight: `${head}px`, color: C.ink }}>{d}</div>
        </div>
      ))}
      {[8, 10, 12, 14, 16].map((h) => (
        <div key={h} style={{ position: "absolute", left: 0, top: y(h * 60), width, borderTop: "1px dashed #e3eaf3" }}>
          <span style={{ position: "absolute", left: 6, top: -1, fontSize: 14, color: C.muted }}>{h}:00</span>
        </div>
      ))}
      {BOOKINGS.map((b, i) => {
        const isC = CONFLICT_IDS.has(b.id);
        const dim = (room >= 0 && b.r !== room) || (onlyConflicts && !isC) || (conflicts && !isC && room < 0 && !onlyConflicts);
        const hidden = (room >= 0 && b.r !== room) || (onlyConflicts && !isC);
        const hot = (conflicts || onlyConflicts) && isC && !hidden;
        return (
          <div
            key={b.id}
            className={hot ? "sl-pulse" : ""}
            title={b.id}
            style={{
              position: "absolute",
              left: axis + b.d * dayW + b.r * laneW + 3,
              top: y(b.s) + 1,
              width: laneW - 6,
              height: y(b.e) - y(b.s) - 2,
              borderRadius: 6,
              background: ROOM_COLORS[b.r],
              border: hot ? "3px solid #b42318" : "1px solid rgba(255,255,255,.6)",
              opacity: !show ? 0 : hidden ? 0.06 : dim ? 0.28 : hot ? 1 : 0.9,
              transform: show ? "none" : "translateY(-26px) scale(.8)",
              transition: `opacity .5s ${show && !conflicts && room < 0 && !onlyConflicts ? i * 28 : 0}ms, transform .5s ${show && !conflicts && room < 0 && !onlyConflicts ? i * 28 : 0}ms, border .3s`,
              mixBlendMode: "multiply",
            }}
          />
        );
      })}
    </div>
  );
}

function Legend() {
  return (
    <div style={{ display: "flex", gap: 16, fontSize: 18, color: C.ink, flexWrap: "wrap" }}>
      {ROOMS.map((r, i) => (
        <span key={r} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 16, height: 16, borderRadius: 4, background: ROOM_COLORS[i] }} />
          {r}
        </span>
      ))}
      <span style={{ color: C.muted }}>· แต่ละวันแบ่ง 4 ช่องตามห้อง กล่องที่ทับกันในช่องเดียวกันคือรายการที่ชน</span>
    </div>
  );
}

function Kpi({ label, children, sub, color = C.blue, on }: { label: string; children: React.ReactNode; sub?: string; color?: string; on: boolean }) {
  return (
    <div className={`sl-r sl-from-up ${on ? "on" : ""}`} style={{ flex: 1 }}>
      <Card accent={color} style={{ padding: "12px 18px" }}>
        <div style={{ fontSize: 18, color: C.muted }}>{label}</div>
        <div style={{ fontSize: 50, fontWeight: 700, color, lineHeight: 1.15 }}>{children}</div>
        {sub && <div style={{ fontSize: 16.5, color: C.muted }}>{sub}</div>}
      </Card>
    </div>
  );
}

/* แถบเวลาสองรายการ ใช้อธิบายนิยามเวลาชนกัน */
function Bars({ a, b, on, label, bad, overlap }: { a: [number, number]; b: [number, number]; on: boolean; label: string; bad: boolean; overlap?: [number, number] }) {
  const W = 1060;
  const x = (m: number) => ((m - 480) / 540) * W;
  return (
    <div style={{ position: "relative", width: W, height: 132 }}>
      {[8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map((h) => (
        <div key={h} style={{ position: "absolute", left: x(h * 60), top: 0, height: 108, borderLeft: "1px dashed #d5e0ee" }}>
          <span style={{ position: "absolute", top: 108, left: -18, fontSize: 15, color: C.muted }}>{h}:00</span>
        </div>
      ))}
      {[a, b].map((r, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: 8 + i * 46,
            left: x(r[0]),
            width: on ? x(r[1]) - x(r[0]) : 0,
            height: 38,
            borderRadius: 9,
            background: i ? "#4f9ae6" : C.blue,
            color: "#fff",
            fontSize: 18,
            fontWeight: 600,
            lineHeight: "38px",
            paddingLeft: 10,
            overflow: "hidden",
            whiteSpace: "nowrap",
            transition: `width .9s cubic-bezier(.2,.8,.2,1) ${i * 350}ms`,
          }}
        >
          {hm(r[0])}–{hm(r[1])}
        </div>
      ))}
      {overlap && (
        <div className={`sl-r sl-from-none ${on ? "on" : ""}`} style={{ position: "absolute", top: 2, left: x(overlap[0]), width: x(overlap[1]) - x(overlap[0]), height: 96, background: "rgba(180,35,24,.22)", border: "3px solid #b42318", borderRadius: 8, transitionDelay: "1300ms" }} />
      )}
      <div className={`sl-r sl-from-right ${on ? "on" : ""}`} style={{ position: "absolute", right: 0, top: 22, transitionDelay: "1500ms" }}>
        <Tag color="#fff" soft={bad ? "#b42318" : C.ok} style={{ fontSize: 24, padding: "6px 20px" }}>
          {label}
        </Tag>
      </div>
    </div>
  );
}

/* เส้นเวลาของทุน เทียบกับวันที่อ้างอิง */
function GrantLine({ step }: { step: number }) {
  const W = 1080;
  const t0 = Date.UTC(2026, 10, 24);
  const t1 = Date.UTC(2027, 2, 8);
  const ref = Date.UTC(2026, 11, 8);
  const x = (t: number) => ((t - t0) / (t1 - t0)) * W;
  const day = 86400000;
  return (
    <div style={{ position: "relative", width: W, height: 300, marginTop: 30 }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, height: 6, background: "#c3d3e8", borderRadius: 6 }} />
      {/* ช่วง 14 วัน */}
      <div className={`sl-r sl-from-none ${step >= 2 ? "on" : ""}`} style={{ position: "absolute", left: x(ref), width: x(ref + 14 * day) - x(ref), top: 96, height: 114, background: "rgba(142,21,24,.14)", borderRadius: 10, border: "2px dashed #8e1518" }}>
        <span style={{ position: "absolute", top: -64, left: 0, whiteSpace: "nowrap", fontSize: 18, color: "#fff", background: C.red, borderRadius: 999, padding: "2px 14px", fontWeight: 600 }}>ไม่เกิน 14 วัน = ใกล้ปิดรับ</span>
      </div>
      {/* วันที่อ้างอิง */}
      <div style={{ position: "absolute", left: x(ref) - 2, top: 60, width: 4, height: 190, background: C.navy }}>
        <span style={{ position: "absolute", top: 196, left: -120, width: 244, textAlign: "center", whiteSpace: "nowrap", fontSize: 18, fontWeight: 700, color: C.navy }}>วันที่อ้างอิง 8 ธ.ค. 2569</span>
      </div>
      {GRANTS.map((g, i) => {
        const t = Date.parse(g.due + "T00:00:00Z");
        const left = Math.round((t - ref) / day);
        const state = left < 0 ? "closed" : left <= 14 ? "soon" : "open";
        const col = step < 2 ? C.blue : state === "closed" ? "#8a97ad" : state === "soon" ? C.red : C.ok;
        const up = i % 2 === 0;
        return (
          <div key={g.id} className={`sl-r sl-from-scale ${step >= 1 ? "on" : ""}`} style={{ position: "absolute", left: x(t) - 15, top: 138, transitionDelay: step === 1 ? `${i * 140}ms` : "0ms" }}>
            <div style={{ width: 30, height: 30, borderRadius: 30, background: col, border: "4px solid #fff", boxShadow: "0 3px 8px rgba(0,0,0,.25)", transition: "background .5s" }} />
            <div style={{ position: "absolute", left: -35, top: up ? -58 : 40, width: 100, textAlign: "center", fontSize: 17, fontWeight: 700, color: col, transition: "color .5s" }}>
              {g.id}
              <div style={{ fontSize: 14.5, fontWeight: 500, color: C.muted }}>{left < 0 ? `ปิดแล้ว` : `เหลือ ${left} วัน`}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const RAW = [
  ["ทุนวิจัยนักวิจัยรุ่นใหม่ … วงเงินไม่เกิน ", "1.5 แสนบาท", " ปิดรับ ", "12 ธ.ค. 69"],
  ["ทุนพัฒนานวัตกรรมชุมชน … โครงการละ ", "300,000 บาท", " หมดเขต ", "18/12/2569"],
  ["ทุนวิจัยร่วมภาคอุตสาหกรรม … ให้สูงสุด ", "8 แสน", " ปิดรับวันที่ ", "22 ธันวาคม 2569"],
  ["ทุนวิจัยเชิงพื้นที่ … วงเงิน ", "1.2 ล้านบาท", " ส่งได้ถึง ", "สิ้นเดือนมกราคม 2570"],
];
const RAW_ROWS = ["G01", "G02", "G03", "G05"].map((id) => GRANTS.find((g) => g.id === id)!);

const NOTES = [
  { id: "raw", label: "raw", x: 70, y: 200, c: "#8a97ad" },
  { id: "01", label: "01 โจทย์", x: 300, y: 70, c: C.blue },
  { id: "02", label: "02 ข้อมูล", x: 300, y: 330, c: C.blue },
  { id: "data", label: "grants.csv", x: 540, y: 400, c: "#0f8a7e" },
  { id: "03", label: "03 กติกา", x: 540, y: 200, c: C.blue },
  { id: "04", label: "04 หน้าจอ", x: 760, y: 90, c: C.blue },
  { id: "web", label: "web", x: 940, y: 250, c: C.red },
  { id: "05", label: "05 บันทึก", x: 760, y: 400, c: C.navy },
];
const LINKS: [string, string][] = [["raw", "02"], ["01", "02"], ["02", "data"], ["02", "03"], ["data", "03"], ["01", "04"], ["03", "04"], ["04", "web"], ["data", "web"], ["web", "05"]];

export const SLIDES_B: SlideDef[] = [
  {
    id: "e2-data",
    section: "โจทย์ 2",
    title: "เริ่มจากไฟล์ CSV หนึ่งไฟล์: การจอง 40 รายการ",
    steps: 2,
    talk: [
      "โจทย์ 2 ไม่มี template เริ่มจากไฟล์ข้อมูลการจองห้องประชุมหนึ่งสัปดาห์",
      "คำสั่งแรกให้ AI อ่านและสรุปก่อน ยังไม่สร้างอะไร นี่คือการจองจริงทั้ง 40 รายการ",
      "AI ต้องตอบได้ว่ามี 8 คอลัมน์ 40 แถว 4 ห้อง 5 วัน ซึ่งเทียบกับ Excel ได้",
    ],
    terms: [
      ["room-bookings.csv", "ข้อมูลจำลอง 1 สัปดาห์ 4 ห้อง 6 หน่วยงาน"],
      ["อ่านก่อนสร้าง", "คำสั่งแรกลงท้ายว่า ยังไม่ต้องสร้างไฟล์ใด ๆ"],
      ["จุดตรวจ", "8 คอลัมน์ 40 แถว · ห้องละ 15 / 10 / 6 / 9 รายการ"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", gap: 14 }}>
          <Kpi label="การจองทั้งหมด" on={s >= 2} sub="วันละ 8 รายการ">
            <Count to={40} on={s >= 2} />
          </Kpi>
          <Kpi label="ห้องประชุม" on={s >= 2} color={C.navy}>
            <Count to={4} on={s >= 2} />
          </Kpi>
          <Kpi label="วันทำการ" on={s >= 2} color={C.navy}>
            <Count to={5} on={s >= 2} />
          </Kpi>
          <Kpi label="คอลัมน์ในไฟล์" on={s >= 2} color={C.red}>
            <Count to={8} on={s >= 2} />
          </Kpi>
        </div>
        <WeekGrid show={s >= 1} height={470} />
        <Legend />
      </div>
    ),
  },
  {
    id: "e2-definition",
    section: "โจทย์ 2",
    title: "นิยามให้ชัดก่อนสร้าง: เวลาชนกันคืออะไร",
    steps: 3,
    talk: [
      "คำสั่งที่ 2 ให้ AI เขียนแผนลงไฟล์ PLAN.md พร้อมนิยามคำว่า เวลาชนกัน",
      "รายการที่จบ 10:30 และรายการถัดไปเริ่ม 10:30 พอดี ไม่นับว่าชน",
      "รายการ 13:00 ถึง 15:00 กับ 14:00 ถึง 16:00 ทับกันหนึ่งชั่วโมง นับว่าชน",
      "ต้องครบ 3 เงื่อนไข ถ้าไม่เขียนให้ชัด AI อาจนับรายการที่ต่อกันพอดีเป็นชน",
    ],
    terms: [
      ["PLAN.md", "ไฟล์แผนที่ AI เขียน ใช้อ้างถึงในทุกคำสั่งถัดไป"],
      ["ต่อกันพอดี", "จบและเริ่มเวลาเดียวกัน ไม่นับว่าชน (มี 7 คู่ในข้อมูล)"],
      ["ทับกัน", "เริ่มก่อนที่อีกรายการจะจบ ในห้องและวันเดียวกัน"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 20, justifyContent: "center" }}>
        <R at={1} step={s}>
          <div style={{ ...p, color: C.ink, fontWeight: 600, marginBottom: 6 }}>BK-001 และ BK-002 · ห้องประชุม 1 · วันจันทร์</div>
          <Bars a={[540, 630]} b={[630, 720]} on={s >= 1} label="ต่อกันพอดี ไม่ชน" bad={false} />
        </R>
        <R at={2} step={s}>
          <div style={{ ...p, color: C.ink, fontWeight: 600, marginBottom: 6 }}>BK-003 และ BK-004 · ห้องประชุม 1 · วันจันทร์</div>
          <Bars a={[780, 900]} b={[840, 960]} on={s >= 2} label="ทับกัน 14:00–15:00 ชน" bad overlap={[840, 900]} />
        </R>
        <div style={{ display: "flex", gap: 14 }}>
          {["ห้องเดียวกัน", "วันเดียวกัน", "ช่วงเวลาทับกัน"].map((t, i) => (
            <R key={t} at={3} step={s} delay={i * 180} from="scale" style={{ flex: 1 }}>
              <div style={{ background: C.navy, color: "#fff", borderRadius: 14, textAlign: "center", fontSize: 26, fontWeight: 600, padding: "12px 6px" }}>
                {i + 1}. {t}
              </div>
            </R>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "e2-conflicts",
    section: "โจทย์ 2",
    title: "เตือนรายการที่ชน: 5 คู่ 10 รายการ",
    steps: 2,
    talk: [
      "คำสั่งที่ 3 ได้ตารางรุ่นแรก ยังต้องไล่หาเองว่ารายการใดชน",
      "คำสั่งที่ 4 เพิ่มการตรวจตามนิยามใน PLAN.md กล่องที่ชนเด่นขึ้นมา 10 กล่อง",
      "ชนวันละหนึ่งคู่ครบ 5 วัน ตรงกับที่ฝังไว้ในข้อมูล",
    ],
    terms: [
      ["ขอบแดงและคำว่า ชน", "สถานะสำคัญไม่ใช้สีอย่างเดียว"],
      ["ห้ามแก้ไฟล์ CSV", "กัน AI แก้ข้อมูลให้หายชน"],
      ["จุดตรวจ", "5 คู่ · 10 กล่อง · BK-001 กับ BK-002 ไม่ชน"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
        <WeekGrid conflicts={s >= 1} height={s >= 2 ? 400 : 560} />
        <Legend />
        <R at={2} step={s}>
          <div style={{ display: "flex", gap: 10, alignItems: "stretch" }}>
            <Card accent="#b42318" style={{ width: 170, textAlign: "center", padding: "8px 10px" }}>
              <div style={{ fontSize: 17, color: C.muted }}>เวลาชนกัน</div>
              <div style={{ fontSize: 56, fontWeight: 700, color: "#b42318", lineHeight: 1.1 }}>
                <Count to={5} on={s >= 2} /> <span style={{ fontSize: 24 }}>คู่</span>
              </div>
            </Card>
            {CONFLICTS.map(([a, b], i) => {
              const x = BOOKINGS.find((k) => k.id === a)!;
              const y = BOOKINGS.find((k) => k.id === b)!;
              return (
                <div key={a} className={`sl-r sl-from-up ${s >= 2 ? "on" : ""}`} style={{ flex: 1, transitionDelay: s >= 2 ? `${i * 160}ms` : "0ms" }}>
                  <div style={{ height: "100%", background: "#fff", border: "2px solid #f0b8b3", borderRadius: 14, padding: "8px 10px", fontSize: 17 }}>
                    <b style={{ color: "#b42318", fontSize: 19 }}>
                      {a} / {b}
                    </b>
                    <div style={{ color: C.ink }}>{ROOMS[x.r]}</div>
                    <div style={{ color: C.muted }}>
                      {DAYS[x.d]} · {hm(Math.max(x.s, y.s))}–{hm(Math.min(x.e, y.e))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </R>
      </div>
    ),
  },
  {
    id: "e2-verify",
    section: "โจทย์ 2",
    title: "ตรวจตัวเลขด้วยวิธีที่แยกจากโค้ดเดิม",
    steps: 3,
    talk: [
      "หน้าเว็บบอกว่าชน 5 คู่ แต่เราจะเชื่อได้อย่างไรว่าโค้ดนับถูก",
      "ทางที่หนึ่งคือโค้ดของเว็บเอง ซึ่งได้ 5 คู่",
      "คำสั่งที่ 5 ให้ AI นับอีกทางด้วยสคริปต์ที่แยกจากโค้ดเดิม และขอเลขที่จองของแต่ละคู่",
      "ผลสองทางตรงกัน จึงเชื่อได้ และเรายังสุ่มเปิด Excel ตรวจตามเลขที่จองได้",
    ],
    terms: [
      ["ตรวจสองทาง", "ถ้าโค้ดเดิมผิด การตรวจด้วยโค้ดเดิมก็ผิดเหมือนเดิม"],
      ["ขอเลขที่จอง", "ไม่ใช่แค่จำนวน เพื่อให้คนตรวจตามได้"],
      ["สุ่มตรวจ", "ผู้เรียนเปิด Excel ตรวจเอง 1 คู่"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", alignItems: "center", gap: 20 }}>
        <Card accent={C.navy} style={{ width: 250, textAlign: "center" }}>
          <Icon name="table" size={70} color={C.navy} />
          <div style={{ fontSize: 24, fontWeight: 700 }}>room-bookings.csv</div>
          <div style={p}>40 รายการ</div>
        </Card>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 36 }}>
          {[
            { t: "ทางที่ 1 · โค้ดของเว็บ", d: "app.js นับแล้วแสดงบนหน้า", icon: "code", c: C.blue, at: 1 },
            { t: "ทางที่ 2 · สคริปต์แยก", d: "AI เขียนสคริปต์นับใหม่จากไฟล์ CSV", icon: "search", c: "#6b3fb5", at: 2 },
          ].map((x) => (
            <R key={x.t} at={x.at} step={s} from="left">
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontSize: 34, color: x.c }}>→</span>
                <Card accent={x.c} style={{ flex: 1, display: "flex", alignItems: "center", gap: 14 }}>
                  <Icon name={x.icon} size={52} color={x.c} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 25, fontWeight: 700 }}>{x.t}</div>
                    <div style={{ fontSize: 19, color: C.muted }}>{x.d}</div>
                  </div>
                  <div style={{ fontSize: 60, fontWeight: 700, color: x.c, lineHeight: 1 }}>
                    <Count to={5} on={s >= x.at} ms={1200} />
                    <span style={{ fontSize: 24 }}> คู่</span>
                  </div>
                </Card>
              </div>
            </R>
          ))}
        </div>
        <R at={3} step={s} from="scale">
          <div style={{ width: 230, textAlign: "center" }}>
            <div style={{ width: 150, height: 150, borderRadius: 150, background: C.ok, margin: "0 auto", display: "grid", placeItems: "center" }}>
              <svg width="90" height="90" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path className={`sl-draw ${s >= 3 ? "on" : ""}`} d="M5 12.5l4.5 4.5L19 7" />
              </svg>
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, color: C.ok, marginTop: 10 }}>ตรงกัน</div>
            <div style={{ fontSize: 18, color: C.muted }}>และแยกรายการที่ต่อกันพอดี 7 คู่ออกมาให้ดู</div>
          </div>
        </R>
      </div>
    ),
  },
  {
    id: "e2-kpi",
    section: "โจทย์ 2",
    title: "UX/UI 1 · ตัวเลขสำคัญอยู่บนสุด",
    steps: 2,
    talk: [
      "จากนี้คือการปรับ UX/UI ทีละเรื่อง เรื่องแรกคือการ์ดสรุป",
      "ระบุการ์ดทีละใบว่าต้องเป็นตัวเลขอะไร และย้ำว่าห้ามเปลี่ยนวิธีนับ",
      "นี่คือผลจริงหลังคำสั่งที่ 6 ผู้ใช้อ่านตัวเลขสำคัญได้ใน 5 วินาที",
    ],
    terms: [
      ["การ์ดสรุป", "ตัวเลขสำคัญ 4 ตัว วางบนสุดของหน้า"],
      ["สีประจำห้อง", "สีเดียวกันทั้งตาราง คำอธิบายสี และป้าย"],
      ["ห้ามเปลี่ยนวิธีนับ", "เมื่อสั่งปรับหน้าตา AI มักแก้ส่วนคำนวณไปด้วย"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 18, justifyContent: "center" }}>
        <div style={{ display: "flex", gap: 14 }}>
          <Kpi label="จำนวนการจองทั้งหมด" on={s >= 1} sub="4 ห้องประชุม · 5 วันทำการ">
            <Count to={40} on={s >= 1} /> <span style={{ fontSize: 22 }}>รายการ</span>
          </Kpi>
          <Kpi label="จำนวนคู่ที่ชนกัน" on={s >= 1} color="#b42318" sub="เกี่ยวข้อง 10 รายการ">
            <Count to={5} on={s >= 1} /> <span style={{ fontSize: 22 }}>คู่</span>
          </Kpi>
          <Kpi label="ห้องที่ถูกจองมากที่สุด" on={s >= 1} color={C.navy} sub="15 รายการ · รวม 23 ชั่วโมง">
            <span style={{ fontSize: 36 }}>ห้องประชุม 1</span>
          </Kpi>
          <Kpi label="ชั่วโมงการใช้ห้องรวม" on={s >= 1} sub="เฉลี่ย 12.6 ชั่วโมงต่อวัน">
            <Count to={63} on={s >= 1} /> <span style={{ fontSize: 22 }}>ชั่วโมง</span>
          </Kpi>
        </div>
        <R at={2} step={s} from="scale" style={{ alignSelf: "center" }}>
          <Shot src="/images/e2/p2-06.jpg" width={690} caption="หลังคำสั่งที่ 6" />
        </R>
      </div>
    ),
  },
  {
    id: "e2-filter",
    section: "โจทย์ 2",
    title: "UX/UI 2 · ตัวกรอง: ทุกส่วนต้องเปลี่ยนตาม",
    steps: 2,
    talk: [
      "เรื่องที่สองคือตัวกรอง ขณะไม่กรอง มี 40 รายการ ชน 5 คู่",
      "เลือกห้องประชุม 2 ตารางและตัวเลขต้องเปลี่ยนพร้อมกัน เหลือ 10 รายการ ชน 2 คู่",
      "ล้างแล้วกดแสดงเฉพาะรายการที่ชน เหลือ 10 รายการ 5 คู่",
    ],
    terms: [
      ["ตัวเลขเดียวกันทั้งหน้า", "กรองแล้ว การ์ด ตาราง และรายการคู่ที่ชน เปลี่ยนตามกัน"],
      ["ปุ่มล้างตัวกรอง", "ทุกการกระทำต้องมีทางย้อนกลับ"],
      ["หน้าว่างบอกเหตุผล", "มีข้อความเมื่อไม่มีรายการตรงเงื่อนไข"],
    ],
    render: (s) => {
      const items = s === 0 ? 40 : 10;
      const pairs = s === 1 ? 2 : 5;
      return (
        <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            {["ทุกห้อง", ...ROOMS].map((r, i) => {
              const active = (s === 1 && i === 2) || (s !== 1 && i === 0);
              return (
                <span key={r} style={{ fontSize: 19, fontWeight: 600, borderRadius: 999, padding: "6px 16px", background: active ? C.navy : "#fff", color: active ? "#fff" : C.ink, border: `1.5px solid ${active ? C.navy : C.line}`, transition: "all .4s" }}>
                  {r}
                </span>
              );
            })}
            <span style={{ fontSize: 19, fontWeight: 600, borderRadius: 999, padding: "6px 16px", background: s === 2 ? "#b42318" : "#fff", color: s === 2 ? "#fff" : "#b42318", border: "1.5px solid #b42318", transition: "all .4s" }}>เฉพาะรายการที่ชน</span>
          </div>
          <div style={{ display: "flex", gap: 14 }}>
            <Card accent={C.blue} style={{ flex: 1, padding: "8px 18px", display: "flex", alignItems: "baseline", gap: 10 }}>
              <span style={{ fontSize: 20, color: C.muted }}>แสดง</span>
              <span key={`i${s}`} style={{ fontSize: 52, fontWeight: 700, color: C.blue, animation: "sl-in .5s both" }}>{items}</span>
              <span style={{ fontSize: 20, color: C.muted }}>จาก 40 รายการ</span>
            </Card>
            <Card accent="#b42318" style={{ flex: 1, padding: "8px 18px", display: "flex", alignItems: "baseline", gap: 10 }}>
              <span style={{ fontSize: 20, color: C.muted }}>ชนกัน</span>
              <span key={`p${s}`} style={{ fontSize: 52, fontWeight: 700, color: "#b42318", animation: "sl-in .5s both" }}>{pairs}</span>
              <span style={{ fontSize: 20, color: C.muted }}>คู่</span>
            </Card>
          </div>
          <WeekGrid room={s === 1 ? 1 : -1} conflicts={s === 1} onlyConflicts={s === 2} height={452} />
          <Legend />
        </div>
      );
    },
  },
  {
    id: "e2-mobile",
    section: "โจทย์ 2",
    title: "UX/UI 3 · ใช้ได้บนมือถือ",
    steps: 2,
    talk: [
      "เรื่องที่สามคือมือถือ ตาราง 5 คอลัมน์ย่อให้พอดีจอแคบไม่ได้",
      "จึงบอกรูปแบบใหม่ที่ต้องการ: จอแคบกว่า 720 พิกเซล เปลี่ยนเป็นรายการเรียงตามวัน",
      "นี่คือผลจริงที่ความกว้าง 390 พิกเซล ไม่มีแถบเลื่อนแนวนอน",
    ],
    terms: [
      ["responsive", "หน้าเว็บเปลี่ยนการจัดวางตามความกว้างของจอ"],
      ["720 พิกเซล", "ใส่ตัวเลข AI จึงไม่ต้องเดา และเราทดสอบได้ตรงจุด"],
      ["F12", "ใน Chrome กด F12 แล้ว Ctrl+Shift+M เพื่อดูขนาดมือถือ"],
    ],
    render: (s) => {
      const w = s >= 1 ? 300 : 760;
      return (
        <div style={{ height: "100%", display: "flex", alignItems: "center", gap: 30 }}>
          <div style={{ width: 780, display: "flex", justifyContent: "center" }}>
            <div style={{ width: w, height: 600, border: `10px solid ${C.navy}`, borderRadius: s >= 1 ? 36 : 16, background: "#fff", overflow: "hidden", transition: "width 1.1s cubic-bezier(.2,.8,.2,1), border-radius 1.1s", padding: 12 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.muted, textAlign: "center", marginBottom: 8 }}>กว้าง {w === 300 ? "390" : "1366"} พิกเซล</div>
              <div style={{ display: "grid", gridTemplateColumns: s >= 1 ? "1fr 1fr" : "repeat(4, 1fr)", gap: 6, marginBottom: 8 }}>
                {["40", "5 คู่", "ห้อง 1", "63 ชม."].map((k) => (
                  <div key={k} style={{ background: C.blueSoft, borderRadius: 8, fontSize: 17, fontWeight: 700, color: C.blue, textAlign: "center", padding: "6px 0" }}>{k}</div>
                ))}
              </div>
              {s === 0 ? (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 4, height: 440 }}>
                  {[0, 1, 2, 3, 4].map((d) => (
                    <div key={d} style={{ background: "#f4f8fd", borderRadius: 6, position: "relative" }}>
                      {BOOKINGS.filter((b) => b.d === d).map((b) => (
                        <div key={b.id} style={{ position: "absolute", left: `${b.r * 25 + 2}%`, width: "21%", top: `${((b.s - 480) / 540) * 100}%`, height: `${((b.e - b.s) / 540) * 100}%`, background: ROOM_COLORS[b.r], borderRadius: 3, opacity: 0.85 }} />
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: C.ink }}>วันจันทร์ที่ 14 ธ.ค.</div>
                  {BOOKINGS.filter((b) => b.d === 0)
                    .sort((a, b) => a.s - b.s)
                    .slice(0, 7)
                    .map((b, i) => (
                      <div key={b.id} style={{ borderLeft: `6px solid ${ROOM_COLORS[b.r]}`, background: "#f4f8fd", borderRadius: 6, padding: "5px 8px", fontSize: 14.5, animation: `sl-in .45s ${900 + i * 110}ms both`, border: CONFLICT_IDS.has(b.id) ? "2px solid #b42318" : undefined, borderLeftWidth: 6 }}>
                        <b>
                          {hm(b.s)}–{hm(b.e)}
                        </b>{" "}
                        {b.id} {CONFLICT_IDS.has(b.id) && <span style={{ color: "#b42318", fontWeight: 700 }}>ชน</span>}
                        <div style={{ color: C.muted }}>{ROOMS[b.r]}</div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
          <R at={2} step={s} from="right">
            <div style={{ display: "flex", gap: 12 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/e2/p2-08b.jpg" alt="" style={{ height: 580, borderRadius: 18, border: `1.5px solid ${C.line}`, boxShadow: "0 10px 26px rgba(21,40,73,.18)" }} />
            </div>
            <div style={{ fontSize: 17, color: C.muted, marginTop: 6 }}>ภาพหน้าจอจริง · หลังคำสั่งที่ 8</div>
          </R>
        </div>
      );
    },
  },
  {
    id: "e2-capacity",
    section: "โจทย์ 2",
    title: "UX/UI 4 · เตือนผู้เข้าร่วมเกินความจุห้อง",
    steps: 3,
    talk: [
      "เรื่องที่สี่ ความจุห้องไม่มีในไฟล์ CSV เราจึงพิมพ์ความจุให้ AI ในคำสั่ง",
      "BK-008 จอง 14 คนในห้องที่จุ 12 คน",
      "BK-023 จอง 9 คนในห้องประชุมเล็กที่จุ 8 คน",
      "BK-028 จอง 32 คนในห้องที่จุ 30 คน รวมเกินความจุ 3 รายการ",
    ],
    terms: [
      ["ข้อมูลที่ไม่มีในไฟล์", "AI ใช้ได้เฉพาะข้อมูลที่เราให้ ต้องบอกในคำสั่ง"],
      ["มากกว่า ไม่ใช่ เท่ากับ", "20 คนในห้องจุ 20 คน ไม่เกินความจุ"],
      ["การเข้าถึง", "มีข้อความกำกับ และใช้แป้นพิมพ์เปิดรายละเอียดได้"],
    ],
    render: (s) => {
      const over = BOOKINGS.filter((b) => OVER_IDS.has(b.id));
      return (
        <div style={{ height: "100%", display: "flex", gap: 26, alignItems: "center" }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 26 }}>
            {over.map((b, i) => {
              const cap = CAPACITY[b.r];
              const on = s >= i + 1;
              const scale = 13;
              return (
                <div key={b.id} className={`sl-r sl-from-left ${on ? "on" : ""}`}>
                  <div style={{ fontSize: 23, fontWeight: 700, color: C.ink }}>
                    {b.id} <span style={{ fontWeight: 500, color: C.muted }}>· {ROOMS[b.r]}</span>
                  </div>
                  <div style={{ position: "relative", height: 46, marginTop: 6, width: 34 * scale + 20 }}>
                    <div style={{ position: "absolute", left: 0, top: 6, height: 34, width: cap * scale, background: "#dbe5f2", borderRadius: 8 }} />
                    <div style={{ position: "absolute", left: 0, top: 6, height: 34, width: on ? b.n * scale : 0, background: `linear-gradient(90deg, ${C.blue} 0, ${C.blue} ${(cap / b.n) * 100}%, #b42318 ${(cap / b.n) * 100}%)`, borderRadius: 8, transition: "width 1.2s cubic-bezier(.2,.8,.2,1) .3s" }} />
                    <div style={{ position: "absolute", left: cap * scale - 1, top: 0, height: 46, borderLeft: `3px dashed ${C.navy}` }}>
                      <span style={{ position: "absolute", top: -22, left: -34, width: 80, fontSize: 15, color: C.navy, fontWeight: 600 }}>ความจุ {cap}</span>
                    </div>
                    <span style={{ position: "absolute", left: b.n * scale + 10, top: 8, fontSize: 22, fontWeight: 700, color: "#b42318", opacity: on ? 1 : 0, transition: "opacity .4s 1.4s", whiteSpace: "nowrap" }}>{b.n} คน</span>
                  </div>
                </div>
              );
            })}
            <R at={3} step={s}>
              <Tag color="#fff" soft="#b42318" style={{ fontSize: 26, padding: "6px 22px" }}>
                เกินความจุ 3 รายการ
              </Tag>
            </R>
          </div>
          <R at={3} step={s} from="right">
            <Shot src="/images/e2/p2-09.jpg" width={520} caption="กดที่กล่อง BK-028 เห็นรายละเอียดและป้ายเกินความจุ" />
          </R>
        </div>
      );
    },
  },
  {
    id: "e2-before-after",
    section: "โจทย์ 2",
    title: "ก่อนและหลังปรับ UX/UI",
    steps: 2,
    talk: [
      "นี่คือรุ่นแรกหลังคำสั่งที่ 3 เห็นการจอง แต่ต้องไล่หาเองว่ารายการใดชน",
      "และนี่คือรุ่นส่งงานหลังคำสั่งที่ 9 ใช้ข้อมูลชุดเดียวกัน",
      "ทุกการเปลี่ยนแปลงมาจากคำสั่งทีละเรื่อง และตัวเลขยังเป็น 40 รายการ 5 คู่เหมือนเดิม",
    ],
    terms: [
      ["ทีละเรื่อง", "เมื่อหน้าพัง จะรู้ว่าพังจากคำสั่งใด"],
      ["ตรวจซ้ำทุกครั้ง", "หลังทุกคำสั่งต้องยังได้ 40 รายการ 5 คู่"],
      ["ใช้ซ้ำได้", "คำสั่งที่ 6–9 ใช้กับเว็บข้อมูลอื่นได้เกือบทั้งหมด"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 14, justifyContent: "center" }}>
        <div style={{ position: "relative", width: 1000, height: 560, alignSelf: "center", borderRadius: 16, overflow: "hidden", border: `1.5px solid ${C.line}`, boxShadow: "0 12px 30px rgba(21,40,73,.16)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/e2/p2-03.jpg" alt="" style={{ position: "absolute", inset: 0, width: "100%" }} />
          <div style={{ position: "absolute", inset: 0, clipPath: s >= 1 ? "inset(0 0 0 0)" : "inset(0 0 0 100%)", transition: "clip-path 1.6s cubic-bezier(.6,0,.2,1)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/e2/p2-final.jpg" alt="" style={{ width: "100%" }} />
          </div>
          <span style={{ position: "absolute", left: 14, top: 12, background: s >= 1 ? C.red : C.navy, color: "#fff", fontSize: 20, fontWeight: 600, borderRadius: 999, padding: "4px 16px", transition: "background .6s" }}>
            {s >= 1 ? "รุ่นส่งงาน · หลังคำสั่งที่ 9" : "รุ่นแรก · หลังคำสั่งที่ 3"}
          </span>
        </div>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          {["ตัวเลขอยู่บนสุด", "สีมีความหมาย", "ไม่ใช้สีอย่างเดียว", "ตัวกรองเปลี่ยนทุกส่วน", "ใช้บนมือถือได้", "กดดูรายละเอียด"].map((t, i) => (
            <R key={t} at={2} step={s} delay={i * 110} from="scale">
              <Tag style={{ fontSize: 20 }}>{t}</Tag>
            </R>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "e3-raw",
    section: "โจทย์ 3",
    title: "จากข้อความดิบในไลน์และอีเมล สู่ตาราง",
    steps: 3,
    talk: [
      "โจทย์ 3 ข้อมูลยังไม่เป็นตาราง เป็นข้อความที่คัดลอกจากไลน์และอีเมล",
      "วงเงินเขียน 3 แบบ วันที่เขียน 4 แบบ ปนกันอยู่",
      "คำสั่งที่ 2 ให้ AI แปลงเป็นตาราง วันที่เป็น ค.ศ. วงเงินเป็นตัวเลขล้วน",
      "และให้บันทึกวิธีแปลงลงโน้ต 02 เราจึงตรวจย้อนได้ว่าแปลงถูกหรือไม่",
    ],
    terms: [
      ["raw", "โฟลเดอร์เก็บข้อความดิบ ลบข้อมูลส่วนบุคคลก่อนเสมอ"],
      ["grants.csv", "ตารางที่ AI แปลงให้ หนึ่งแถวต่อหนึ่งทุน"],
      ["ตรวจย้อนได้", "โน้ต 02 บอกว่าค่าใดแปลงมาจากข้อความใด"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 16, justifyContent: "center" }}>
        <div style={{ background: "#0f1d3a", borderRadius: 14, padding: "14px 20px", fontSize: 21, lineHeight: 1.9, color: "#e6eefb" }}>
          {RAW.map((r, i) => (
            <div key={i}>
              {r[0]}
              <span style={{ background: s >= 1 ? "#ffd28a" : "transparent", color: s >= 1 ? "#3a2500" : "inherit", borderRadius: 5, padding: "0 4px", transition: "all .5s" }}>{r[1]}</span>
              {r[2]}
              <span style={{ background: s >= 1 ? "#9be2b4" : "transparent", color: s >= 1 ? "#0b3a1f" : "inherit", borderRadius: 5, padding: "0 4px", transition: "all .5s" }}>{r[3]}</span>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", fontSize: 34, color: s >= 2 ? C.red : "#c3d3e8", transition: "color .4s" }}>↓</div>
        <div style={{ background: "#fff", border: `1.5px solid ${C.line}`, borderRadius: 14, overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: "90px 1fr 190px 190px", background: C.navy, color: "#fff", fontSize: 20, fontWeight: 600, padding: "8px 18px" }}>
            <span>รหัส</span>
            <span>ชื่อทุน</span>
            <span>วงเงิน_บาท</span>
            <span>วันปิดรับ</span>
          </div>
          {RAW_ROWS.map((g, i) => (
            <div key={g.id} className={`sl-r sl-from-up ${s >= 2 ? "on" : ""}`} style={{ display: "grid", gridTemplateColumns: "90px 1fr 190px 190px", fontSize: 22, padding: "8px 18px", borderTop: `1px solid ${C.line}`, transitionDelay: s >= 2 ? `${i * 260}ms` : "0ms" }}>
              <b style={{ color: C.blue }}>{g.id}</b>
              <span>{g.name}</span>
              <span style={{ fontFamily: "var(--font-code), monospace", background: "#fff3df", borderRadius: 5, padding: "0 6px", justifySelf: "start" }}>{g.amount}</span>
              <span style={{ fontFamily: "var(--font-code), monospace", background: "#e2f4ea", borderRadius: 5, padding: "0 6px", justifySelf: "start" }}>{g.due}</span>
            </div>
          ))}
        </div>
        <R at={3} step={s}>
          <div style={{ ...p, color: C.ink }}>
            <b style={{ color: C.red }}>ครบ 8 แถว</b> · 12 ธ.ค. 69 → 2026-12-12 · 1.5 แสนบาท → 150000 · วิธีแปลงบันทึกไว้ในโน้ต 02-ข้อมูล
          </div>
        </R>
      </div>
    ),
  },
  {
    id: "e3-rules",
    section: "โจทย์ 3",
    title: "กติกาและตัวเลขตรวจสอบ: ใช้วันที่อ้างอิงคงที่",
    steps: 3,
    talk: [
      "คำสั่งที่ 3 เขียนกติกาของงานลงโน้ต โดยกำหนดวันที่อ้างอิงคงที่คือ 8 ธันวาคม 2569",
      "วางทุนทั้ง 8 ทุนบนเส้นเวลาตามวันปิดรับ",
      "ก่อนวันที่อ้างอิงคือปิดรับแล้ว เหลือไม่เกิน 14 วันคือใกล้ปิดรับ ที่เหลือคือเปิดรับอยู่",
      "AI คำนวณตัวเลขตรวจสอบลงโน้ต ซึ่งจะเป็นเกณฑ์ตรวจเว็บในคำสั่งที่ 5",
    ],
    terms: [
      ["วันที่อ้างอิง", "กำหนดตายตัว ตัวเลขจึงได้ผลเดิมทุกครั้งที่ตรวจ"],
      ["ใกล้ปิดรับ", "เปิดรับอยู่ และเหลือไม่เกิน 14 วัน"],
      ["ตัวเลขตรวจสอบ", "ตารางในโน้ต 03 ที่ใช้เทียบกับเว็บ"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 10, justifyContent: "center" }}>
        <GrantLine step={s} />
        <div style={{ display: "flex", gap: 14, marginTop: 34 }}>
          <Kpi label="เปิดรับอยู่" on={s >= 3} color={C.ok}>
            <Count to={7} on={s >= 3} /> <span style={{ fontSize: 22 }}>ทุน</span>
          </Kpi>
          <Kpi label="ใกล้ปิดรับ" on={s >= 3} color={C.red} sub="G01 · G02 · G03">
            <Count to={3} on={s >= 3} /> <span style={{ fontSize: 22 }}>ทุน</span>
          </Kpi>
          <Kpi label="ปิดรับแล้ว" on={s >= 3} color="#8a97ad" sub="G08">
            <Count to={1} on={s >= 3} /> <span style={{ fontSize: 22 }}>ทุน</span>
          </Kpi>
          <Kpi label="วงเงินรวมที่เปิดรับ" on={s >= 3} color={C.blue} sub="บาท">
            <span style={{ fontSize: 40 }}>
              <Count to={2550000} on={s >= 3} ms={1500} />
            </span>
          </Kpi>
        </div>
      </div>
    ),
  },
  {
    id: "e3-vault",
    section: "โจทย์ 3",
    title: "คลังความรู้ใน Obsidian: โน้ตเชื่อมถึงกัน",
    steps: 3,
    talk: [
      "ทุกคำสั่งสร้างโน้ตหนึ่งฉบับใน vault ที่ทั้งคนและ AI อ่านได้",
      "โน้ตลิงก์ถึงกัน: โจทย์ ข้อมูล กติกา หน้าจอ แล้วจึงเป็นเว็บ และบันทึกผลตรวจรับ",
      "เมื่อความรู้อยู่ในโน้ตครบ คำสั่งสร้างเว็บจึงสั้นเพียงเท่านี้",
      "ภาพจริงใน Obsidian: Graph view เห็นโน้ตเชื่อมกัน และแผนผัง mermaid ในโน้ต 04 แสดงผลทันที",
    ],
    terms: [
      ["vault", "โฟลเดอร์ที่เปิดพร้อมกันทั้งใน Obsidian และ Antigravity"],
      ["wikilink", "ลิงก์ระหว่างโน้ตแบบ [[ชื่อโน้ต]]"],
      ["เกณฑ์ตรวจรับ", "5 ข้อในโน้ต 04 ที่ใช้ตัดสินว่าเว็บเสร็จและถูก"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
        {s >= 3 ? (
          <div style={{ display: "flex", gap: 26, height: 480, alignItems: "flex-start", justifyContent: "center", animation: "sl-in .5s both" }}>
            <Shot src="/images/agy/obs-graph.png" width={600} caption="Graph view ใน Obsidian (Ctrl+G)" />
            <Shot src="/images/agy/obs-mermaid.png" width={400} caption="แผนผัง mermaid ในโน้ต 04" />
          </div>
        ) : (
        <div style={{ position: "relative", width: 1100, height: 480 }}>
          <div style={{ position: "absolute", right: 0, top: 0, display: "flex", alignItems: "center", gap: 10, fontSize: 22, fontWeight: 700, color: C.ink }}>
            <Logo name="obsidian" size={44} /> Obsidian vault
          </div>
          <svg width="1100" height="480" style={{ position: "absolute", inset: 0 }}>
            {LINKS.map(([a, b], i) => {
              const A = NOTES.find((n) => n.id === a)!;
              const B = NOTES.find((n) => n.id === b)!;
              return <line key={a + b} x1={A.x + 60} y1={A.y + 30} x2={B.x + 60} y2={B.y + 30} stroke={C.blue} strokeWidth="3" className={`sl-draw ${s >= 1 ? "on" : ""}`} style={{ animationDelay: `${i * 0.14}s` }} />;
            })}
          </svg>
          {NOTES.map((n, i) => (
            <div key={n.id} className="sl-r sl-from-scale on" style={{ position: "absolute", left: n.x, top: n.y, transitionDelay: `${i * 90}ms` }}>
              <div style={{ minWidth: 124, textAlign: "center", background: "#fff", border: `3px solid ${n.c}`, borderRadius: 16, padding: "10px 12px", fontSize: 21, fontWeight: 700, color: n.c, boxShadow: "0 6px 16px rgba(21,40,73,.12)" }}>{n.label}</div>
            </div>
          ))}
        </div>
        )}
        <R at={2} step={s}>
          <PromptBox on={s >= 2} speed={14} label="Prompt · คำสั่งที่ 5 (ตอนต้น)" text="อ่านโน้ตทุกไฟล์ในโฟลเดอร์ notes แล้วสร้างเว็บ static ในโฟลเดอร์ web ตามโน้ต 04 … เสร็จแล้วตรวจตามเกณฑ์ตรวจรับทีละข้อ และบันทึกผลลง notes/05-บันทึกการสร้าง.md" />
        </R>
      </div>
    ),
  },
  {
    id: "e3-eyes",
    section: "โจทย์ 3",
    title: "AI บอกว่าผ่านทุกข้อ แต่ต้องเปิดดูด้วยตา",
    steps: 3,
    talk: [
      "หลังคำสั่งที่ 5 AI รายงานว่าผ่านเกณฑ์ตรวจรับครบ และตัวเลขถูกทุกตัว",
      "แต่เมื่อเปิดเว็บจริง มีกล่องสีเทาของสถานะกำลังโหลดค้างทับรายการทุน",
      "เราบอกเพียงอาการที่เห็น ไม่ต้องรู้สาเหตุ และกำหนดว่าห้ามเปลี่ยนวิธีคำนวณ",
      "AI แก้ได้ รายการทุนขึ้นครบ · ข้อบกพร่องแบบนี้ไม่เกิดทุกครั้ง จึงต้องเปิดดูด้วยตาทุกครั้ง",
    ],
    terms: [
      ["ตรวจด้วยตา", "สิ่งที่ค้าง บัง ล้นจอ หรือตัวอักษรเรียงลง AI อาจไม่ได้รายงาน"],
      ["บอกอาการ", "เห็นอะไร อยากให้เป็นอย่างไร ห้ามเปลี่ยนอะไร"],
      ["บันทึกลงโน้ต", "สาเหตุและสิ่งที่แก้ ต่อท้ายโน้ต 05"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", gap: 24, alignItems: "center" }}>
        <div style={{ width: 430 }}>
          <div style={{ ...h2, marginBottom: 12 }}>รายงานของ AI</div>
          <Checks step={5} at={0} size={22} items={["ตัวเลขสรุปตรงกับโน้ต 03", "เรียงทุนที่ใกล้ปิดรับก่อน", "กรองตามสถานะและแหล่งทุนได้", "ค้นหาชื่อทุนได้", "ใช้ได้บนมือถือ"]} />
          <R at={2} step={s} style={{ marginTop: 18 }}>
            <PromptBox on={s >= 2} speed={14} label="Prompt · คำสั่งที่ 6 (ตอนต้น)" text="ฉันเปิดเว็บแล้วพบว่า กล่องสีเทาของสถานะกำลังโหลดยังค้างอยู่เหนือรายการทุน ทั้งที่ข้อมูลโหลดเสร็จแล้ว หาสาเหตุแล้วแก้ … ห้ามเปลี่ยนวิธีคำนวณ" style={{ fontSize: 18 }} />
          </R>
        </div>
        <div style={{ flex: 1, position: "relative", height: 640 }}>
          <div className={`sl-r sl-from-scale ${s >= 1 ? "on" : ""}`} style={{ position: "absolute", inset: 0, opacity: s >= 3 ? 0 : undefined }}>
            <Shot src="/images/e3/p3-web-before.jpg" width={660} caption="หลังคำสั่งที่ 5 กล่องสีเทาค้างทับรายการ" />
            {s >= 1 && s < 3 && <div className="sl-pulse" style={{ position: "absolute", left: 150, top: 232, width: 362, height: 190, border: "4px solid #b42318", borderRadius: 12 }} />}
          </div>
          <div className={`sl-r sl-from-scale ${s >= 3 ? "on" : ""}`} style={{ position: "absolute", inset: 0 }}>
            <Shot src="/images/e3/p3-web.jpg" width={660} caption="หลังคำสั่งที่ 6 รายการทุนขึ้นครบ" />
          </div>
          {s === 0 && (
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", gap: 14, justifyContent: "center", padding: "0 60px" }}>
              <div style={{ fontSize: 24, color: C.muted, textAlign: "center" }}>แล้วหน้าเว็บจริงเป็นอย่างไร</div>
              {[0, 1, 2].map((i) => (
                <div key={i} className="sl-skel" style={{ height: 96, borderRadius: 14 }} />
              ))}
            </div>
          )}
        </div>
      </div>
    ),
  },
  {
    id: "online",
    section: "ปิดท้าย",
    title: "ส่งขึ้นออนไลน์: commit → push → Vercel",
    steps: 4,
    talk: [
      "เว็บทั้ง 3 โจทย์ยังอยู่ในเครื่องเรา คนอื่นยังเปิดไม่ได้",
      "commit คือบันทึกชุดการแก้ไขพร้อมข้อความอธิบาย",
      "push คือส่งขึ้น GitHub ก่อน push ตรวจว่าไม่มีข้อมูลส่วนบุคคล",
      "Vercel ดึงโค้ดไปเผยแพร่ และทำซ้ำเองทุกครั้งที่ push",
      "ได้ลิงก์ที่เปิดจากโทรศัพท์ได้ ส่งลิงก์ในกลุ่มเพื่อส่งงาน",
    ],
    terms: [
      ["commit", "บันทึกชุดการแก้ไขลงประวัติในเครื่อง"],
      ["push", "ส่ง commit ขึ้น repo บน GitHub"],
      ["repo สาธารณะ", "ทุกคนเห็น ห้ามมีชื่อบุคคล เลขประจำตัว หรือรหัสผ่าน"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 30 }}>
        <Flow
          step={s}
          each
          at={0}
          items={[
            { icon: "folder", title: "โฟลเดอร์ในเครื่อง", sub: "เว็บที่ทำเสร็จ", color: C.navy },
            { icon: "logo:git", title: "git commit", sub: "บันทึกการแก้ไข", color: C.blue },
            { icon: "logo:github", title: "git push", sub: "ขึ้น GitHub", color: C.blue },
            { icon: "logo:vercel", title: "Vercel", sub: "build และเผยแพร่เอง", color: C.navy },
            { icon: "phone", title: "ลิงก์ vercel.app", sub: "เปิดจากมือถือได้", color: C.red },
          ]}
        />
        <R at={2} step={s}>
          <Card style={{ display: "flex", gap: 18, alignItems: "center", background: C.redSoft, borderColor: "#f0b8b3" }}>
            <Icon name="warn" size={58} color={C.red} />
            <div>
              <div style={{ ...h2, color: C.red }}>ก่อน push ทุกครั้ง</div>
              <div style={{ ...p, color: C.ink }}>ไม่มีชื่อบุคคล เลขประจำตัว เบอร์โทรส่วนตัว รหัสผ่าน หรือข้อความดิบที่ยังไม่ลบตัวตน</div>
            </div>
          </Card>
        </R>
      </div>
    ),
  },
  {
    id: "summary",
    section: "ปิดท้าย",
    title: "สรุป: ตัวเลขตรวจของทั้ง 3 โจทย์",
    steps: 3,
    talk: [
      "ก่อนส่งงาน ตรวจตัวเลขของแต่ละโจทย์ให้ครบ",
      "โจทย์ 1: 5 บริการ ค้นคำของบริการใหม่แล้วเจอ และสคริปต์ตรวจพบปัญหา 0 จุด",
      "โจทย์ 2: 40 รายการ ชน 5 คู่ 63 ชั่วโมง และเกินความจุ 3 รายการ",
      "โจทย์ 3: เปิดรับ 7 ใกล้ปิด 3 ปิดแล้ว 1 และวงเงินรวม 2,550,000 บาท",
    ],
    terms: [
      ["เริ่มจากไฟล์ที่มี", "ไม่ต้องรอระบบใหญ่"],
      ["อ่านและวางแผนก่อนสร้าง", "เขียนกติกาของงานลงไฟล์"],
      ["คนที่รู้งานเป็นผู้ยืนยัน", "ทุกขั้นมีตัวเลขที่รู้คำตอบ"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", gap: 18, alignItems: "stretch", paddingTop: 30, paddingBottom: 30 }}>
        {[
          { n: "1", t: "คู่มือบริการ", c: C.blue, items: ["หน้าแรกขึ้น 5 บริการ", "ค้น รถตู้ เจอหน้าใหม่", "npm run check พบปัญหา 0 จุด"] },
          { n: "2", t: "ตารางห้องประชุม", c: C.red, items: ["40 รายการ · ชน 5 คู่", "รวม 63 ชั่วโมง", "กรองห้องประชุม 2: 10 รายการ 2 คู่", "เกินความจุ 3 รายการ"] },
          { n: "3", t: "ทุนวิจัยที่เปิดรับ", c: C.navy, items: ["เปิดรับ 7 · ใกล้ปิด 3 · ปิดแล้ว 1", "วงเงินรวม 2,550,000 บาท", "โน้ตครบ 6 ไฟล์", "เปิดดูด้วยตาแล้วไม่มีสิ่งค้าง"] },
        ].map((x, i) => (
          <R key={x.n} at={i + 1} step={s} style={{ flex: 1 }}>
            <Card accent={x.c} style={{ height: "100%" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
                <span style={{ width: 58, height: 58, borderRadius: 16, background: x.c, color: "#fff", fontSize: 34, fontWeight: 700, display: "grid", placeItems: "center" }}>{x.n}</span>
                <span style={{ fontSize: 30, fontWeight: 700, color: x.c }}>{x.t}</span>
              </div>
              <Checks step={s >= i + 1 ? 9 : -1} at={0} size={22} items={x.items} />
            </Card>
          </R>
        ))}
      </div>
    ),
  },
];
