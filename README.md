# Build and Launch Productivity App with AI · สื่อการเรียนรู้ออนไลน์ วันที่ 1

เว็บ e-learning สำหรับการอบรม "สร้างเว็บด้วย Antigravity" โครงเว็บย่อมาจากเว็บรายวิชา EN-012-314 Artificial Intelligence
(Next.js 14 + Tailwind CSS + Markdown)

| ส่วน | อยู่ที่ |
|---|---|
| ข้อมูลหลักสูตร | `lib/course.ts` |
| รายการบทเรียน (ชื่อ เวลา ผลลัพธ์ หลักฐาน) | `lib/modules-data.ts` |
| เนื้อหาบทเรียน | `content/modules/module-XX.md` |
| ใบงาน | `content/labs/lab-XX.md` |
| แบบทดสอบ | `content/exams/exam-XX.json` |
| หน้ารวมคำสั่ง | `content/prompts.md` |
| ไฟล์ให้ดาวน์โหลด | `content/downloads/` |
| ภาพหน้าจอ | `public/images/` |

## คำสั่ง

```
npm install
npm run dev      # http://localhost:3000
npm run check    # ตรวจว่าทุกบทมีบทเรียน ใบงาน แบบทดสอบ และรูปครบ
npm run build
```

## Markdown ที่รองรับเพิ่ม

- ```` ```prompt ```` กล่องคำสั่งพร้อมปุ่มคัดลอก
- ```` ```output ```` กล่องผลลัพธ์จริง
- ```` ```mermaid ```` แผนภาพ (ข้อความในโหนดต้องอยู่ในเครื่องหมายคำพูด)
- `> [!NOTE]`, `> [!TIP]`, `> [!WARNING]` กล่องเน้น
- `<details><summary>…</summary>` เนื้อหาพับได้ (ใช้กับคำตอบจริงของ AI และเฉลย)

เนื้อหาชุดแรกสร้างจากคำสั่ง คำตอบ และภาพหน้าจอของการรันจริงเมื่อ 8 ธ.ค. 2569 หลังจากนี้แก้ไฟล์ใน `content/` ได้โดยตรง
