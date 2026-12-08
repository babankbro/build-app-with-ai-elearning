"use client";

import { C, Card, Checks, Count, Flow, Icon, PromptBox, R, Shot, Tag, Typing, type SlideDef } from "./kit";

const h2 = { fontSize: 30, fontWeight: 700, color: C.ink, margin: 0 } as const;
const p = { fontSize: 22, lineHeight: 1.55, color: C.muted, margin: 0 } as const;

/* ---------- ชิ้นส่วนเฉพาะของช่วงเริ่มต้นและโจทย์ 1 ---------- */

function Terminal({ lines, on, width = 520 }: { lines: [string, string][]; on: boolean; width?: number }) {
  return (
    <div style={{ width, background: "#0f1d3a", borderRadius: 14, padding: "14px 18px", fontFamily: "var(--font-code), Consolas, monospace", fontSize: 21, lineHeight: 1.7, color: "#e6eefb", minHeight: 150 }}>
      {lines.map(([cmd, out], i) => (
        <div key={cmd} className={`sl-r sl-from-none ${on ? "on" : ""}`} style={{ transitionDelay: on ? `${i * 900}ms` : "0ms" }}>
          <div>
            <span style={{ color: "#86bbf0" }}>PS&gt; </span>
            {cmd}
          </div>
          <div style={{ color: "#9be2b4" }}>{out}</div>
        </div>
      ))}
    </div>
  );
}

const LOOP = [
  { icon: "folder", t: "เปิดโฟลเดอร์", s: "เลือกโฟลเดอร์ของโจทย์" },
  { icon: "chat", t: "พิมพ์คำสั่ง", s: "หนึ่งคำสั่ง หนึ่งเรื่อง" },
  { icon: "warn", t: "อ่านก่อนอนุญาต", s: "ถ้าขึ้นกล่อง Allow" },
  { icon: "doc", t: "อ่านคำตอบ", s: "แก้ไฟล์ใดไปบ้าง" },
  { icon: "eye", t: "ตรวจเอง", s: "เปิดเว็บ เทียบตัวเลข" },
];

// คำสั่งที่ 4 ของโจทย์ 2 แยกเป็นส่วนตามหน้าที่ (ข้อความเดิมทุกตัวอักษร)
const ANATOMY: { text: string; part: 1 | 2 | 3 | 4 }[] = [
  { text: "เพิ่มการตรวจเวลาชนกัน", part: 2 },
  { text: "ตามนิยามใน PLAN.md ", part: 1 },
  { text: "กล่องของรายการที่ชนให้มีขอบสีแดงและมีคำว่า ชน กำกับ ", part: 2 },
  { text: "ด้านบนของหน้าแสดงจำนวนคู่ที่ชนกัน และใต้ตารางมีรายการคู่ที่ชน บอกเลขที่จองทั้งสองรายการ ห้อง วันที่ และช่วงเวลาที่ทับกัน ", part: 4 },
  { text: "ห้ามแก้ไฟล์ CSV", part: 3 },
];
const PARTS = [
  { n: 1, name: "บริบท", ask: "อ้างถึงอะไร ใครใช้", color: C.blue, soft: "#d9eafb" },
  { n: 2, name: "งาน", ask: "ให้ทำอะไร เรื่องเดียว", color: "#0f8a7e", soft: "#d8f1ee" },
  { n: 3, name: "ขอบเขต", ask: "ห้ามทำอะไร", color: C.red, soft: "#f8d9d9" },
  { n: 4, name: "วิธีตรวจ", ask: "รู้ได้อย่างไรว่าถูก", color: "#6b3fb5", soft: "#e8defa" },
];

function MiniSite({ count, newItem, title }: { count: number; newItem: boolean; title: string }) {
  const menu = ["ขอใช้ห้องประชุม", "แจ้งซ่อมอุปกรณ์คอมพิวเตอร์", "ขอหนังสือรับรอง", "ขอเบิกวัสดุสำนักงาน"];
  return (
    <div style={{ width: 520, border: `1.5px solid ${C.line}`, borderRadius: 16, overflow: "hidden", background: "#fff", boxShadow: "0 10px 26px rgba(21,40,73,.12)" }}>
      <div style={{ background: C.navy, color: "#fff", fontSize: 19, fontWeight: 600, padding: "8px 16px" }}>{title}</div>
      <div style={{ display: "flex" }}>
        <div style={{ width: 250, borderRight: `1.5px solid ${C.line}`, padding: "12px 14px", fontSize: 18, lineHeight: 2 }}>
          <div style={{ color: C.muted, fontSize: 15, fontWeight: 600 }}>เมนูบริการ</div>
          {menu.map((m) => (
            <div key={m}>{m}</div>
          ))}
          <div className={`sl-r sl-from-left ${newItem ? "on" : ""}`} style={{ background: C.redSoft, color: C.red, fontWeight: 700, borderRadius: 8, padding: "0 8px", margin: "0 -8px" }}>
            ขอใช้รถยนต์ส่วนกลาง
          </div>
        </div>
        <div style={{ flex: 1, padding: "16px 18px", textAlign: "center" }}>
          <div style={{ fontSize: 18, color: C.muted }}>จำนวนบริการบนหน้าแรก</div>
          <div style={{ fontSize: 96, fontWeight: 700, color: newItem ? C.red : C.blue, lineHeight: 1.1, transition: "color .5s" }}>{count}</div>
          <div style={{ fontSize: 18, color: C.muted }}>บริการ</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- สไลด์ ---------- */

export const SLIDES_A: SlideDef[] = [
  {
    id: "title",
    section: "เริ่มต้น",
    title: "สร้างเว็บด้วย AI จาก template สู่เว็บของตนเอง",
    steps: 1,
    talk: ["วันนี้ช่วงบ่าย เราจะสร้างเว็บ 3 เว็บด้วยผู้ช่วย AI โดยไม่ต้องเขียนโค้ดเอง", "สามโจทย์ จากง่ายไปยาก และทุกคำสั่งผ่านการรันจริงมาแล้ว"],
    terms: [
      ["agent", "ผู้ช่วย AI ที่สร้าง แก้ไฟล์ และรันคำสั่งในโฟลเดอร์ของเราได้"],
      ["Antigravity", "แอปผู้ช่วย AI แบบ agent ที่ใช้ในการอบรมนี้"],
      ["prompt", "คำสั่งที่เราพิมพ์บอก AI ว่าต้องการอะไร"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 22 }}>
        <R step={s} from="left">
          <Tag color="#fff" soft={C.red} style={{ fontSize: 22 }}>
            วันที่ 1 · 8 ธันวาคม 2569 · ช่วงบ่าย
          </Tag>
        </R>
        <R step={s} delay={150}>
          <div style={{ fontSize: 74, fontWeight: 700, lineHeight: 1.15, color: C.blue }}>Build and Launch</div>
          <div style={{ fontSize: 74, fontWeight: 700, lineHeight: 1.15, color: C.navy }}>Productivity App with AI</div>
        </R>
        <R step={s} delay={350}>
          <div style={{ height: 8, width: 520, borderRadius: 8, background: `linear-gradient(90deg, ${C.blue} 0%, ${C.blue} 45%, ${C.red} 100%)` }} />
          <div style={{ fontSize: 34, fontWeight: 600, color: C.ink, marginTop: 16 }}>สร้างเว็บด้วย Antigravity จาก template สู่เว็บของตนเอง</div>
          <div style={{ ...p, marginTop: 6 }}>ศูนย์ความเป็นเลิศทางด้านปัญญาประดิษฐ์ประยุกต์ (CEAi) · มหาวิทยาลัยกาฬสินธุ์</div>
        </R>
        <div style={{ display: "flex", gap: 16, marginTop: 10 }}>
          {[
            ["3", "โจทย์ จากง่ายไปยาก"],
            ["22", "คำสั่งที่รันจริง"],
            ["3", "เว็บที่ได้กลับไป"],
          ].map(([n, t], i) => (
            <R key={t} at={1} step={s} delay={i * 180} from="scale">
              <Card style={{ width: 300, display: "flex", alignItems: "center", gap: 16 }} accent={i === 1 ? C.red : C.blue}>
                <span style={{ fontSize: 62, fontWeight: 700, color: i === 1 ? C.red : C.blue, lineHeight: 1 }}>
                  <Count to={Number(n)} on={s >= 1} />
                </span>
                <span style={{ fontSize: 22, color: C.ink }}>{t}</span>
              </Card>
            </R>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "why",
    section: "เริ่มต้น",
    title: "คนที่รู้งาน สร้างเว็บเองได้",
    steps: 3,
    talk: [
      "งานจำนวนมากยังอยู่ในกระดาษ ไลน์ และ Excel เพราะต้องรอคิวพัฒนาระบบ",
      "AI เขียนโค้ดแทนเรา สิ่งแรกที่เราต้องทำคือบอกให้ชัด",
      "สิ่งที่สองคืออ่านผล ว่า AI แก้ไฟล์ใดไปบ้าง",
      "และสิ่งที่สำคัญที่สุด คือตรวจให้ถูก ด้วยตัวเลขที่เรารู้คำตอบ",
    ],
    terms: [
      ["บอกให้ชัด", "ต้องการอะไร ใครใช้ และห้ามทำอะไร"],
      ["อ่านผล", "AI สร้างหรือแก้ไฟล์ใด และบอกให้ตรวจที่ใด"],
      ["ตรวจให้ถูก", "เทียบกับตัวเลขหรือผลลัพธ์ที่รู้คำตอบล่วงหน้า"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 26, justifyContent: "center" }}>
        <R step={s}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            {["กระดาษ", "ไลน์", "อีเมล", "Excel"].map((t) => (
              <Tag key={t} color={C.muted} soft="#e9eef6">
                {t}
              </Tag>
            ))}
            <span style={{ fontSize: 30, color: C.muted }}>→</span>
            <Tag color="#fff" soft={C.blue}>
              เว็บที่เปิดจากลิงก์ได้
            </Tag>
          </div>
          <div style={{ ...h2, fontSize: 38, marginTop: 14 }}>AI เขียนโค้ด ส่วนเราทำ 3 เรื่อง</div>
        </R>
        <div style={{ display: "flex", gap: 22 }}>
          {[
            { icon: "chat", t: "1 บอกให้ชัด", d: "ต้องการอะไร ใครใช้ ห้ามทำอะไร", c: C.blue },
            { icon: "doc", t: "2 อ่านผล", d: "AI แก้ไฟล์ใด บอกให้ตรวจที่ใด", c: C.navy },
            { icon: "check", t: "3 ตรวจให้ถูก", d: "เทียบกับตัวเลขที่รู้คำตอบ", c: C.red },
          ].map((x, i) => (
            <R key={x.t} at={i + 1} step={s} from="up" style={{ flex: 1 }}>
              <Card accent={x.c} style={{ minHeight: 250, textAlign: "center", paddingTop: 30 }}>
                <Icon name={x.icon} size={84} color={x.c} />
                <div style={{ fontSize: 34, fontWeight: 700, color: x.c, marginTop: 10 }}>{x.t}</div>
                <div style={{ ...p, marginTop: 6 }}>{x.d}</div>
              </Card>
            </R>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "three-ways",
    section: "เริ่มต้น",
    title: "สามวิธีเริ่มทำเว็บ",
    steps: 3,
    talk: [
      "เมื่อจะทำเว็บหนึ่งเว็บ เริ่มได้ 3 ทาง เลือกตามลักษณะงาน",
      "วิธีที่ 1 เร็วที่สุด เพราะโครงเว็บ เมนู และช่องค้นหามีให้แล้ว",
      "วิธีที่ 2 ยืดหยุ่นที่สุด เริ่มจากไฟล์ข้อมูลหนึ่งไฟล์",
      "วิธีที่ 3 ใช้เมื่องานมีกติกามากเกินจะพิมพ์ในคำสั่งเดียว",
    ],
    terms: [
      ["template", "โปรเจกต์ตั้งต้นที่มีโครงเว็บให้แล้ว"],
      ["CSV", "ไฟล์ข้อความที่เก็บข้อมูลแบบตาราง"],
      ["vault", "โฟลเดอร์โน้ตที่เปิดด้วย Obsidian"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", gap: 20, alignItems: "center" }}>
        {[
          { n: "1", t: "clone template", from: "โปรเจกต์บน GitHub", fit: "เนื้อหาที่ต้องอ่านและค้น", web: "คู่มือบริการของหน่วยงาน", icon: "logo:github", c: C.blue, img: "/images/e1/p1-05-home.jpg" },
          { n: "2", t: "สร้างจากศูนย์", from: "ไฟล์ CSV หนึ่งไฟล์", fit: "ข้อมูลตาราง หาสิ่งผิดปกติ", web: "ตารางการใช้ห้องประชุม", icon: "table", c: C.red, img: "/images/e2/p2-final.jpg" },
          { n: "3", t: "เขียนความรู้ก่อน", from: "โน้ตใน Obsidian", fit: "งานมีกติกาเฉพาะ", web: "ทุนวิจัยที่เปิดรับ", icon: "logo:obsidian", c: C.navy, img: "/images/e3/p3-web.jpg" },
        ].map((x, i) => (
          <R key={x.n} at={i + 1} step={s} style={{ flex: 1 }}>
            <Card accent={x.c} style={{ padding: 0, overflow: "hidden" }}>
              <div style={{ padding: "16px 20px 12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ width: 54, height: 54, borderRadius: 14, background: x.c, color: "#fff", fontSize: 32, fontWeight: 700, display: "grid", placeItems: "center" }}>{x.n}</span>
                  <span style={{ fontSize: 29, fontWeight: 700, color: C.ink, flex: 1 }}>{x.t}</span>
                  {x.icon.startsWith("logo:") && <Icon name={x.icon} size={40} />}
                </div>
                <div style={{ fontSize: 20, color: C.muted, marginTop: 12, lineHeight: 1.6 }}>
                  เริ่มจาก <b style={{ color: C.ink }}>{x.from}</b>
                  <br />
                  เหมาะกับ <b style={{ color: C.ink }}>{x.fit}</b>
                </div>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={x.img} alt="" style={{ display: "block", width: "100%", height: 250, objectFit: "cover", objectPosition: "top", borderTop: `1.5px solid ${C.line}` }} />
              <div style={{ background: x.c, color: "#fff", fontSize: 21, fontWeight: 600, textAlign: "center", padding: "8px 6px" }}>{x.web}</div>
            </Card>
          </R>
        ))}
      </div>
    ),
  },
  {
    id: "pipeline",
    section: "เริ่มต้น",
    title: "เส้นทางจากความรู้สู่เว็บออนไลน์",
    steps: 2,
    talk: [
      "รูปแบบนี้มาจากเว็บรายวิชาที่ใช้สอนจริง เนื้อหาเดินทาง 5 จุด",
      "เขียนเนื้อหาเป็นไฟล์ โค้ดอ่านไปแสดง แล้วส่งขึ้น GitHub",
      "เมื่อ push ครั้งใด Vercel เผยแพร่ใหม่ให้เอง ลิงก์เดิมแสดงเว็บรุ่นใหม่",
    ],
    terms: [
      ["Markdown", "ไฟล์ข้อความ .md ที่ใช้เครื่องหมายง่าย ๆ กำหนดหัวข้อและตาราง"],
      ["GitHub", "ที่เก็บโค้ดพร้อมประวัติการแก้ไข"],
      ["Vercel", "บริการที่ดึงโค้ดจาก GitHub ไปเผยแพร่เป็นเว็บ"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 34 }}>
        <Flow
          step={s}
          at={1}
          items={[
            { icon: "logo:obsidian", title: "Obsidian", sub: "เขียนความรู้เป็นโน้ต", color: C.navy },
            { icon: "logo:markdown", title: "content", sub: "ไฟล์ Markdown แยกจากโค้ด", color: C.blue },
            { icon: "logo:nextdotjs", title: "โค้ดของเว็บ", sub: "Next.js อ่านเนื้อหามาแสดง", color: C.blue },
            { icon: "logo:github", title: "GitHub", sub: "เก็บโค้ดและประวัติ", color: C.navy },
            { icon: "logo:vercel", title: "Vercel", sub: "เผยแพร่เองเมื่อ push", color: C.red },
          ]}
        />
        <R at={2} step={s}>
          <Card style={{ display: "flex", alignItems: "center", gap: 20, background: C.blueSoft, borderColor: "#b6d6f7" }}>
            <Icon name="rocket" size={64} color={C.red} />
            <div>
              <div style={h2}>แก้ไฟล์เนื้อหา → push → เว็บเปลี่ยนเองภายในประมาณ 1 นาที</div>
              <div style={p}>ผู้ดูแลแก้เนื้อหาได้โดยไม่ต้องแตะโค้ดของเว็บ</div>
            </div>
          </Card>
        </R>
      </div>
    ),
  },
  {
    id: "principles",
    section: "เริ่มต้น",
    title: "หลัก 6 ข้อของเว็บที่ดูแลง่าย",
    steps: 3,
    talk: [
      "ทั้ง 3 โจทย์ใช้หลักชุดเดียวกัน 6 ข้อ",
      "สองข้อแรก: เนื้อหาแยกจากโค้ด และเขียนความรู้ก่อนสร้าง",
      "สองข้อถัดมา: มีไฟล์กติกาให้ AI อ่าน และมีวิธีตรวจที่ไม่ใช้ตา",
      "สองข้อสุดท้าย: โครงหน้าชุดเดียวทั้งเว็บ และเป็นเว็บ static ที่ฝากได้ทุกที่",
    ],
    terms: [
      ["AGENTS.md", "ไฟล์กติกาที่บอกโครงสร้างและข้อห้ามให้ AI"],
      ["npm run check", "สคริปต์ตรวจว่าเนื้อหาครบรูปแบบ"],
      ["เว็บ static", "เว็บที่มีแต่ไฟล์ ไม่มีฐานข้อมูล"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, alignContent: "center" }}>
        {[
          ["1", "เนื้อหาแยกจากโค้ด", "หนึ่งบริการคือหนึ่งไฟล์ Markdown", "doc"],
          ["2", "เขียนความรู้ก่อนสร้าง", "โน้ต 4 ไฟล์ก่อนสั่งสร้างเว็บ", "note"],
          ["3", "มีไฟล์กติกาให้ AI อ่าน", "AGENTS.md และ PLAN.md", "chat"],
          ["4", "มีวิธีตรวจที่ไม่ใช้ตา", "สคริปต์ตรวจ และการนับอีกทางหนึ่ง", "check"],
          ["5", "โครงหน้าชุดเดียวทั้งเว็บ", "ส่วนหัว เมนู ช่องค้นหา ใช้ร่วมทุกหน้า", "table"],
          ["6", "เว็บ static ฝากได้ทุกที่", "ขึ้น Vercel และรันใน Docker ได้", "cloud"],
        ].map(([n, t, d, icon], i) => (
          <R key={n} at={Math.floor(i / 2) + 1} step={s} from={i % 2 ? "right" : "left"} delay={(i % 2) * 150}>
            <Card style={{ display: "flex", alignItems: "center", gap: 18, minHeight: 138 }} accent={i % 2 ? C.red : C.blue}>
              <Icon name={icon} size={62} color={i % 2 ? C.red : C.blue} />
              <div>
                <div style={{ fontSize: 28, fontWeight: 700, color: C.ink }}>
                  {n} {t}
                </div>
                <div style={p}>{d}</div>
              </div>
            </Card>
          </R>
        ))}
      </div>
    ),
  },
  {
    id: "tools",
    section: "เริ่มต้น",
    title: "เครื่องมือที่ต้องพร้อม",
    steps: 2,
    talk: [
      "เครื่องมือหลักมี 4 ตัว และบัญชีอีก 2 บัญชี",
      "ตรวจเครื่องด้วยคำสั่งสองบรรทัด ต้องได้เลขรุ่นทั้งคู่",
      "แล้วทดสอบว่า Antigravity สร้างไฟล์ในเครื่องเราได้จริง",
    ],
    terms: [
      ["Node.js", "ตัวรันเว็บในเครื่อง ต้องเป็นรุ่น LTS v22.13 ขึ้นไป"],
      ["Git", "เครื่องมือ clone โปรเจกต์และส่งโค้ดขึ้น GitHub"],
      ["PowerShell", "หน้าต่างพิมพ์คำสั่งของ Windows"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 22, justifyContent: "center" }}>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {[
            ["Antigravity", "ผู้ช่วย AI", "logo:antigravity", C.red],
            ["Node.js", "รันและ build เว็บ", "logo:nodedotjs", C.blue],
            ["Git", "clone และ push", "logo:git", C.navy],
            ["Obsidian", "โน้ตความรู้", "logo:obsidian", C.navy],
            ["GitHub", "ที่เก็บโค้ด", "logo:github", C.blue],
            ["Vercel", "เผยแพร่เว็บ", "logo:vercel", C.blue],
          ].map(([t, d, icon, c], i) => (
            <R key={t} step={s} delay={i * 110} from="scale">
              <Card style={{ width: 173, textAlign: "center", padding: "18px 8px 14px" }}>
                <Icon name={icon} color={c} size={64} />
                <div style={{ fontSize: 23, fontWeight: 700, color: C.ink }}>{t}</div>
                <div style={{ fontSize: 17, color: C.muted }}>{d}</div>
              </Card>
            </R>
          ))}
        </div>
        <div style={{ display: "flex", gap: 22, alignItems: "stretch" }}>
          <R at={1} step={s} from="left">
            <div style={{ ...p, marginBottom: 8, fontWeight: 600, color: C.ink }}>ตรวจเครื่อง (ผลจริงบนเครื่องที่ใช้เตรียมสื่อ)</div>
            <Terminal
              on={s >= 1}
              lines={[
                ["node -v", "v24.14.0"],
                ["git --version", "git version 2.42.0.windows.2"],
              ]}
            />
          </R>
          <R at={2} step={s} from="right" style={{ flex: 1 }}>
            <div style={{ ...p, marginBottom: 8, fontWeight: 600, color: C.ink }}>ทดสอบ Antigravity</div>
            <PromptBox on={s >= 2} text="สร้างไฟล์ hello.txt มีข้อความ ok หนึ่งบรรทัด แล้วตอบสั้น ๆ ว่าทำอะไรไป" speed={22} />
            <div className={`sl-r sl-from-up ${s >= 2 ? "on" : ""}`} style={{ transitionDelay: "2400ms", marginTop: 10 }}>
              <Shot src="/images/agy/hello-reply.png" width={560} caption="คำตอบในแอป Antigravity สร้าง hello.txt แล้ว" />
            </div>
          </R>
        </div>
      </div>
    ),
  },
  {
    id: "loop",
    section: "เริ่มต้น",
    title: "ลำดับการทำงานหนึ่งรอบกับ AI",
    steps: 5,
    talk: [
      "ทุกคำสั่งในวันนี้เดินตามวงรอบเดียวกัน 5 จังหวะ",
      "เริ่มจากเปิดโฟลเดอร์ของโจทย์ AI จะทำงานเฉพาะในโฟลเดอร์นี้",
      "พิมพ์คำสั่งทีละเรื่อง ถ้าพังจะรู้ว่าพังจากคำสั่งใด",
      "AI รันคำสั่งส่วนใหญ่ในกล่องทรายเอง ถ้าขึ้นกล่อง Allow อ่านคำสั่งก่อนกด Yes ทุกครั้ง",
      "อ่านคำตอบว่า AI สร้างหรือแก้ไฟล์ใด",
      "แล้วเปิดเว็บตรวจเองเสมอ จากนั้นจึงพิมพ์คำสั่งถัดไป",
    ],
    terms: [
      ["โฟลเดอร์ทำงาน", "โฟลเดอร์ที่เปิดไว้ในแอป AI อ่านและเขียนไฟล์ในนี้"],
      ["การขออนุญาต", "แอปถามก่อนรันคำสั่งนอกกล่องทราย เช่น คำสั่งที่ต้องออกอินเทอร์เน็ต"],
      ["จุดตรวจ", "ตัวเลขหรือผลที่ต้องได้หลังแต่ละคำสั่ง"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 30 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "stretch", padding: "0 14px" }}>
          {LOOP.map((x, i) => {
            const active = s === i + 1;
            const done = s > i + 1;
            return (
              <div key={x.t} style={{ flex: 1, display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    flex: 1,
                    textAlign: "center",
                    borderRadius: 20,
                    padding: "22px 8px",
                    background: active ? C.navy : "#fff",
                    border: `2.5px solid ${active ? C.navy : done ? C.blue : C.line}`,
                    transform: active ? "scale(1.09)" : "scale(1)",
                    boxShadow: active ? "0 14px 30px rgba(27,47,91,.35)" : "none",
                    transition: "all .5s cubic-bezier(.2,.8,.2,1)",
                  }}
                >
                  <div style={{ fontSize: 20, fontWeight: 700, color: active ? "#9fc6ee" : C.muted }}>{i + 1}</div>
                  <Icon name={x.icon} size={62} color={active ? "#fff" : done ? C.blue : "#a9b8cd"} />
                  <div style={{ fontSize: 25, fontWeight: 700, color: active ? "#fff" : C.ink }}>{x.t}</div>
                  <div style={{ fontSize: 17.5, color: active ? "#cfe0f5" : C.muted }}>{x.s}</div>
                </div>
                {i < LOOP.length - 1 && <span style={{ fontSize: 30, color: s > i + 1 ? C.red : "#c3d3e8", transition: "color .4s" }}>→</span>}
              </div>
            );
          })}
        </div>
        <R at={3} step={s} style={{ display: "flex", justifyContent: "center" }}>
          <Shot src="/images/agy/pdf-clone-box.png" width={640} caption="กล่องขออนุญาตในแอป ขึ้นเมื่อคำสั่งต้องออกอินเทอร์เน็ต เช่น git clone" />
        </R>
        <R at={5} step={s}>
          <div style={{ textAlign: "center", fontSize: 26, color: C.red, fontWeight: 600 }}>↺ แล้วกลับไปพิมพ์คำสั่งถัดไป ในบทสนทนาเดิม</div>
        </R>
      </div>
    ),
  },
  {
    id: "anatomy",
    section: "เริ่มต้น",
    title: "คำสั่งที่ดีมี 4 ส่วน",
    steps: 4,
    talk: [
      "นี่คือคำสั่งที่ 4 ของโจทย์ 2 ที่รันจริง ลองแยกดูว่ามีส่วนใดบ้าง",
      "บริบท: อ้างถึงนิยามที่ตกลงกันไว้ในไฟล์ PLAN.md",
      "งาน: บอกสิ่งที่ต้องทำในรอบนี้ เรื่องเดียว",
      "ขอบเขต: ห้ามแก้ไฟล์ข้อมูล กัน AI แก้ข้อมูลให้หายชน",
      "วิธีตรวจ: ผลที่ต้องเห็นบนหน้าเว็บ ซึ่งเทียบกับข้อมูลได้",
    ],
    terms: [
      ["บริบท", "ไฟล์นี้คืออะไร ใครใช้ อ้างถึงกติกาใด"],
      ["ขอบเขต", "สิ่งที่ห้ามทำ หรือยังไม่ต้องทำ"],
      ["วิธีตรวจ", "สิ่งที่ใช้ตัดสินว่างานเสร็จและถูก"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 22, justifyContent: "center" }}>
        <div style={{ borderRadius: 18, border: `2px solid ${C.navy}`, overflow: "hidden", background: "#fff" }}>
          <div style={{ background: C.navy, color: "#fff", fontSize: 19, fontWeight: 600, padding: "6px 18px" }}>Prompt · คำสั่งที่ 4 ของโจทย์ 2 (ข้อความจริง)</div>
          <div style={{ padding: "18px 22px", fontSize: 27, lineHeight: 1.85, color: C.ink }}>
            {ANATOMY.map((seg, i) => {
              const part = PARTS[seg.part - 1];
              const on = s >= seg.part;
              return (
                <span
                  key={i}
                  style={{
                    background: on ? part.soft : "transparent",
                    borderBottom: `4px solid ${on ? part.color : "transparent"}`,
                    borderRadius: 6,
                    padding: "2px 2px",
                    transition: "background .5s, border-color .5s",
                  }}
                >
                  {seg.text}
                </span>
              );
            })}
          </div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {PARTS.map((x) => (
            <R key={x.n} at={x.n} step={s} from="up" style={{ flex: 1 }}>
              <div style={{ borderRadius: 16, background: x.soft, borderLeft: `8px solid ${x.color}`, padding: "12px 16px" }}>
                <div style={{ fontSize: 28, fontWeight: 700, color: x.color }}>{x.name}</div>
                <div style={{ fontSize: 20, color: C.ink }}>{x.ask}</div>
              </div>
            </R>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "e1-clone",
    section: "โจทย์ 1",
    title: "clone template แล้วให้ AI อธิบายโครง",
    steps: 4,
    talk: [
      "โจทย์ 1 เริ่มจากโปรเจกต์สำเร็จรูปที่อยู่บน GitHub",
      "คำสั่งแรก: ให้ clone ติดตั้ง แล้วอ่านไฟล์กติกา โดยยังไม่แก้อะไร",
      "clone คือคัดลอกโปรเจกต์ทั้งชุดพร้อมประวัติมาไว้ในเครื่องเรา",
      "AI สรุปกลับมาว่าเนื้อหาอยู่ที่ใด เราจึงเข้าใจโครงเดียวกับที่ AI เข้าใจ",
      "ในแอปจริง ขั้น git clone ขึ้นกล่อง Allow อ่านคำสั่งแล้วกด Yes, allow this time",
    ],
    terms: [
      ["clone", "คัดลอกโปรเจกต์จาก GitHub มาไว้ในเครื่อง"],
      ["npm install", "ติดตั้งไลบรารีที่โปรเจกต์ต้องใช้"],
      ["อ่านก่อนสร้าง", "ให้ AI สรุปสิ่งที่เห็นก่อนลงมือแก้"],
    ],
    render: (s) => {
      const files = ["content/site.json", "content/services/*.md", "content/faq.md", "src/", "AGENTS.md"];
      return (
        <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 18, justifyContent: "center" }}>
          <R at={1} step={s}>
            <PromptBox on={s >= 1} speed={10} label="Prompt · คำสั่งที่ 1 (ตอนต้น)" text="clone โปรเจกต์จาก https://github.com/babankbro/service-guide-template.git ลงโฟลเดอร์ my-service-guide ในโฟลเดอร์นี้ แล้วรัน npm install ในโฟลเดอร์นั้น จากนั้นอ่าน README.md และ AGENTS.md แล้วสรุปให้ฉันเป็นภาษาไทย … ยังไม่ต้องแก้ไฟล์ใด" />
          </R>
          {s >= 4 ? (
            <div style={{ display: "flex", justifyContent: "center", animation: "sl-in .5s both" }}>
              <Shot src="/images/agy/clone-permission.png" width={540} caption="กล่องขออนุญาต git clone ในแอป Antigravity 8 ธ.ค. 2569" />
            </div>
          ) : (
          <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
            <Card accent={C.navy} style={{ width: 330 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Icon name="logo:github" size={40} />
                <b style={{ fontSize: 23 }}>GitHub</b>
              </div>
              <div style={{ fontSize: 18, color: C.muted, margin: "4px 0 8px" }}>service-guide-template</div>
              {files.map((f) => (
                <div key={f} style={{ fontFamily: "var(--font-code), monospace", fontSize: 18, lineHeight: 1.8 }}>
                  {f}
                </div>
              ))}
            </Card>
            <div style={{ flex: 1, position: "relative", height: 8, background: "#c3d3e8", borderRadius: 8 }}>
              {s >= 2 && [0, 1, 2].map((i) => <span key={i} className="sl-dot" style={{ animation: `sl-run 1.3s linear ${i * 0.4}s infinite`, top: -4 }} />)}
              <div style={{ position: "absolute", left: 0, right: 0, top: -40, textAlign: "center", fontSize: 21, fontWeight: 600, color: s >= 2 ? C.red : C.muted }}>git clone</div>
            </div>
            <Card accent={C.blue} style={{ width: 400 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Icon name="folder" color={C.blue} size={40} />
                <b style={{ fontSize: 23 }}>เครื่องของเรา</b>
              </div>
              <div style={{ fontSize: 18, color: C.muted, margin: "4px 0 8px" }}>workshop / my-service-guide</div>
              {files.map((f, i) => (
                <div key={f} className={`sl-r sl-from-left ${s >= 2 ? "on" : ""}`} style={{ transitionDelay: s >= 2 ? `${500 + i * 260}ms` : "0ms", fontFamily: "var(--font-code), monospace", fontSize: 18, lineHeight: 1.8 }}>
                  {f}
                </div>
              ))}
            </Card>
          </div>
          )}
          <R at={3} step={s}>
            <div style={{ background: C.okSoft, borderRadius: 14, padding: "10px 18px", fontSize: 21, color: C.ink, lineHeight: 1.6 }}>
              <b style={{ color: C.ok }}>คำตอบจริงของ AI (ย่อ):</b> ติดตั้ง 152 แพ็กเกจสำเร็จ ยังไม่ได้แก้ไขไฟล์ใด · เนื้อหาอยู่ใน content/ · เพิ่มบริการใหม่ด้วยการสร้างไฟล์ Markdown ที่มีส่วนหัว 7 ช่องและ 3 หัวข้อ
            </div>
          </R>
        </div>
      );
    },
  },
  {
    id: "e1-file-page",
    section: "โจทย์ 1",
    title: "หนึ่งไฟล์ = หนึ่งหน้า เมนูและตัวเลขเปลี่ยนเอง",
    steps: 3,
    talk: [
      "template มี 4 บริการ แต่ละบริการคือไฟล์ Markdown หนึ่งไฟล์",
      "เราเล่าข้อมูลดิบเป็นประโยคธรรมดา AI จัดเป็นไฟล์ตามรูปแบบใน AGENTS.md",
      "เพิ่มไฟล์เดียว เมนูมีรายการใหม่ และตัวเลขบนหน้าแรกเปลี่ยนจาก 4 เป็น 5",
      "นี่คือหน้าแรกจริงหลังคำสั่งที่ 3 โดยไม่มีใครแก้หน้าแรก",
    ],
    terms: [
      ["frontmatter", "ส่วนหัวของไฟล์ Markdown ระหว่างบรรทัด --- เก็บชื่อ หมวด คำค้น"],
      ["ข้อมูลดิบ", "สิ่งที่เรารู้เกี่ยวกับงาน เล่าเป็นประโยคธรรมดา"],
      ["จุดตรวจ", "หน้าแรกขึ้น 5 บริการ"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", gap: 26, alignItems: "center" }}>
        <div style={{ width: 540 }}>
          <div style={{ ...p, fontWeight: 600, color: C.ink, marginBottom: 8 }}>content/services/vehicle-booking.md (ไฟล์จริงที่ AI เขียน)</div>
          <div style={{ background: "#0f1d3a", borderRadius: 14, padding: "14px 18px", fontFamily: "var(--font-code), monospace", fontSize: 18.5, lineHeight: 1.75, color: "#e6eefb", minHeight: 400 }}>
            {[
              ["---", "#86bbf0"],
              ["title: ขอใช้รถยนต์ส่วนกลาง", "#fff"],
              ["category: อาคารสถานที่", "#fff"],
              ["time: 2 วันทำการ", "#fff"],
              ["keywords: ขอใช้รถ, รถตู้, รถกระบะ, ยพ.04", "#ffd28a"],
              ["---", "#86bbf0"],
              ["## ขั้นตอน", "#9be2b4"],
              ["1. ตรวจสอบประเภทและจำนวนรถ …", "#cfd8e6"],
              ["## เอกสารที่ใช้", "#9be2b4"],
              ["| แบบขอใช้รถ (ยพ.04) | 1 ฉบับ | …", "#cfd8e6"],
              ["## คำถามพบบ่อย", "#9be2b4"],
            ].map(([t, c], i) => (
              <div key={i} className={`sl-r sl-from-left ${s >= 1 ? "on" : ""}`} style={{ color: c, transitionDelay: s >= 1 ? `${i * 170}ms` : "0ms" }}>
                {t}
              </div>
            ))}
          </div>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
          {s < 3 ? (
            <>
              <MiniSite title="งานบริการการศึกษา" newItem={s >= 2} count={s >= 2 ? 5 : 4} />
              <R at={2} step={s}>
                <Tag color="#fff" soft={C.red} style={{ fontSize: 23 }}>
                  4 → 5 บริการ โดยไม่แก้โค้ด
                </Tag>
              </R>
            </>
          ) : (
            <R at={3} step={s} from="scale">
              <Shot src="/images/e1/p1-03-home.jpg" width={540} caption="หน้าแรกหลังคำสั่งที่ 3 ขึ้น 5 บริการ" />
            </R>
          )}
        </div>
      </div>
    ),
  },
  {
    id: "e1-search",
    section: "โจทย์ 1",
    title: "ตรวจด้วยการค้นหา: คำที่กำหนดต้องเจอหน้าที่ถูก",
    steps: 2,
    talk: [
      "เว็บนี้ไม่มีตัวเลขให้ตรวจมากนัก จึงตรวจด้วยการค้นหา",
      "กด Ctrl+K พิมพ์ รถตู้ ต้องเจอหน้าบริการที่เพิ่งเพิ่ม",
      "AI รายงานเป็นตาราง 4 คำ เรานำไปทดสอบในเว็บจริง ได้ผลตรงกันทุกคำ",
    ],
    terms: [
      ["ดัชนีค้นหา", "รายการคำที่เว็บสร้างจากเนื้อหาตอน build"],
      ["keywords", "คำค้นในส่วนหัวของไฟล์บริการ"],
      ["ตรวจตามได้", "ขอผลเป็นตาราง เพื่อทดสอบซ้ำทีละคำ"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", gap: 26, alignItems: "center" }}>
        <div style={{ width: 520 }}>
          <Card style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 18px", borderBottom: `1.5px solid ${C.line}`, fontSize: 28 }}>
              <Icon name="search" size={30} color={C.muted} />
              <Typing text="รถตู้" on={s >= 1} speed={260} />
            </div>
            {[
              ["ขอใช้รถยนต์ส่วนกลาง", "อาคารสถานที่ · จองรถยนต์ส่วนกลางสำหรับเดินทางไปราชการ"],
              ["รถตู้", "คำค้น · ขอใช้รถยนต์ส่วนกลาง"],
            ].map(([t, d], i) => (
              <div key={t} className={`sl-r sl-from-up ${s >= 1 ? "on" : ""}`} style={{ transitionDelay: s >= 1 ? `${1100 + i * 250}ms` : "0ms", padding: "12px 18px", background: i === 0 ? C.blueSoft : "#fff" }}>
                <div style={{ fontSize: 23, fontWeight: 600 }}>{t}</div>
                <div style={{ fontSize: 17, color: C.muted }}>{d}</div>
              </div>
            ))}
          </Card>
          <R at={2} step={s} style={{ marginTop: 18 }}>
            <Checks
              step={s}
              at={2}
              size={22}
              items={["รถตู้ → ขอใช้รถยนต์ส่วนกลาง", "โปรเจกเตอร์ → ขอใช้ห้องประชุม", "ที่จอดรถ → คำถามพบบ่อย", "หนังสือรับรอง → ขอหนังสือรับรอง"]}
            />
          </R>
        </div>
        <R at={2} step={s} from="right">
          <Shot src="/images/e1/p1-04-search.jpg" width={580} caption="ค้น รถตู้ ในเว็บจริง" />
        </R>
      </div>
    ),
  },
  {
    id: "e1-result",
    section: "โจทย์ 1",
    title: "ผลของโจทย์ 1 และจุดตรวจ",
    steps: 4,
    talk: [
      "หลังครบ 6 คำสั่ง ได้เว็บคู่มือบริการของหน่วยงานตนเอง",
      "จุดตรวจแรก: หน้าแรกขึ้น 5 บริการ",
      "จุดตรวจที่สอง: ค้นคำของบริการใหม่แล้วเจอ",
      "จุดตรวจที่สาม: สคริปต์ตรวจเนื้อหาพบปัญหา 0 จุด",
      "และสำคัญที่สุด: ผู้รู้งานอ่านเนื้อหาที่ AI เขียนทุกบรรทัดก่อนเผยแพร่",
    ],
    terms: [
      ["แยกเนื้อหากับหน้าตา", "คำสั่งที่ 2–4 แก้เนื้อหา คำสั่งที่ 5 แก้หน้าตา"],
      ["commit", "บันทึกชุดการแก้ไขลงประวัติของ Git"],
      ["ผู้ยืนยัน", "ขั้นตอน ระยะเวลา รหัสแบบฟอร์ม ต้องให้คนที่รู้งานตรวจ"],
    ],
    render: (s) => (
      <div style={{ height: "100%", display: "flex", gap: 28, alignItems: "center" }}>
        <R step={s} from="left">
          <Shot src="/images/e1/p1-05-home.jpg" width={640} caption="หน้าแรกหลังคำสั่งที่ 5 มีแถบบริการที่ใช้บ่อย" />
        </R>
        <div style={{ flex: 1 }}>
          <div style={{ ...h2, marginBottom: 16 }}>จุดตรวจ</div>
          <Checks step={s} at={1} size={25} items={["หน้าแรกขึ้น 5 บริการ", "ค้น รถตู้ เจอหน้าบริการใหม่", "npm run check พบปัญหา 0 จุด", "อ่านเนื้อหาที่ AI เขียนครบทุกบรรทัด"]} />
          <R at={3} step={s} style={{ marginTop: 18 }}>
            <div style={{ background: "#0f1d3a", color: "#9be2b4", borderRadius: 12, padding: "10px 16px", fontFamily: "var(--font-code), monospace", fontSize: 19 }}>ตรวจ 5 ไฟล์ พบปัญหา 0 จุด</div>
          </R>
        </div>
      </div>
    ),
  },
];
