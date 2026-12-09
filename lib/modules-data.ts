export interface ModuleData {
  id: string;
  /** ช่วงเวลาในวันอบรม หรือ "ก่อนอบรม" */
  time: string;
  titleTh: string;
  titleEn: string;
  description: string;
  /** ผลลัพธ์การเรียนรู้ที่บทนี้รองรับ (LO1–LO4) */
  lo: string;
  /** หลักฐานที่ผู้เรียนต้องได้เมื่อจบบท */
  evidence: string[];
  topics: string[];
  labTitle: string;
  /** จำนวนคำสั่ง (prompt) ที่รันจริงในบทนี้ */
  prompts: number;
  icon: string;
  color: string;
}

// 9 บทเรียน: 00–07 เรียงตามลำดับที่ใช้ในช่วงบ่ายของวันที่ 1 และ 08 คู่มือเสริม GitHub/Vercel
export const modules: ModuleData[] = [
  {
    id: "00",
    time: "13.00–13.15",
    titleTh: "ภาพรวมและรูปแบบการสร้างเว็บ",
    titleEn: "Overview & the Way We Build Sites",
    description:
      "สามวิธีเริ่มทำเว็บ (clone template, สร้างจากศูนย์, เขียนความรู้ก่อน) และหลัก 6 ข้อของเว็บที่ดูแลง่าย: เนื้อหาแยกจากโค้ด ไฟล์กติกาให้ AI วิธีตรวจที่ไม่ใช้ตา และเว็บ static",
    lo: "LO1",
    evidence: ["บอกได้ว่างานของตนเองควรเริ่มด้วยวิธีใด"],
    topics: ["สามวิธีเริ่มงาน", "เนื้อหาแยกจากโค้ด", "Obsidian", "Markdown", "Next.js", "GitHub", "Vercel", "เว็บ static"],
    labTitle: "เลือกวิธีเริ่มให้งานของตนเอง",
    prompts: 0,
    icon: "Compass",
    color: "indigo",
  },
  {
    id: "01",
    time: "ก่อนอบรม",
    titleTh: "เตรียมเครื่องมือ",
    titleEn: "Tools Setup",
    description:
      "ติดตั้ง Antigravity, Node.js, Git และ Obsidian สมัคร GitHub และ Vercel แล้วตรวจเครื่องด้วยคำสั่ง 3 บรรทัด พร้อมเตรียมโฟลเดอร์ทำงานของทั้ง 3 โจทย์",
    lo: "LO1",
    evidence: ["node -v ได้ v22.13 ขึ้นไป", "Antigravity สร้างไฟล์ hello.txt ได้"],
    topics: ["Antigravity", "Node.js", "Git", "Obsidian", "GitHub", "Vercel", "Docker Desktop", "PowerShell"],
    labTitle: "ตรวจเครื่องและทดสอบ Antigravity",
    prompts: 1,
    icon: "Wrench",
    color: "blue",
  },
  {
    id: "02",
    time: "13.00–13.15",
    titleTh: "วิธีสั่งงาน AI ให้ได้ผล",
    titleEn: "Prompting an AI Agent",
    description:
      "คำสั่งที่ดีมี 4 ส่วน คือ บริบท งาน ขอบเขต และวิธีตรวจ ลำดับการทำงานหนึ่งรอบ และคำสั่งสั้นที่ใช้กู้สถานการณ์เมื่อ AI แก้เกินหรือหน้าเว็บพัง",
    lo: "LO1",
    evidence: ["เขียนคำสั่งที่มีครบ 4 ส่วนได้ 1 คำสั่ง"],
    topics: ["บริบท งาน ขอบเขต วิธีตรวจ", "อ่านก่อนสร้าง", "เขียนแผนลงไฟล์", "ทีละเรื่อง", "ย้อนการแก้", "ตรวจตัวเลข"],
    labTitle: "เขียนคำสั่ง 4 ส่วนสำหรับงานของตนเอง",
    prompts: 0,
    icon: "MessageSquareText",
    color: "rose",
  },
  {
    id: "03",
    time: "13.15–13.55",
    titleTh: "โจทย์ 1 · clone template แล้วทำต่อ",
    titleEn: "Exercise 1 · Clone a Template and Continue",
    description:
      "เว็บคู่มือบริการของหน่วยงาน: clone โปรเจกต์จาก GitHub ให้ AI อธิบายโครง เปลี่ยนชื่อหน่วยงาน เพิ่มบริการจากข้อมูลดิบ ตรวจการค้นหา และปรับหน้าตา 2 จุด",
    lo: "LO2",
    evidence: ["หน้าแรกขึ้น 5 บริการ", "ค้น รถตู้ เจอหน้าบริการใหม่", "npm run check พบปัญหา 0 จุด"],
    topics: ["git clone", "npm install", "AGENTS.md", "content/services", "Markdown frontmatter", "ช่องค้นหา Ctrl+K", "npm run check", "commit"],
    labTitle: "เว็บคู่มือบริการของหน่วยงาน (6 คำสั่ง)",
    prompts: 6,
    icon: "GitBranch",
    color: "blue",
  },
  {
    id: "04",
    time: "13.55–14.20",
    titleTh: "โจทย์ 2 · สร้างจากศูนย์และตรวจตัวเลข",
    titleEn: "Exercise 2A · Build from Scratch and Verify",
    description:
      "ตารางการใช้ห้องประชุมจากไฟล์ CSV: ให้ AI อ่านข้อมูล เขียนแผนและนิยามคำว่า เวลาชนกัน สร้างตารางรายสัปดาห์ เตือนรายการที่ชน แล้วตรวจตัวเลขด้วยวิธีที่แยกจากโค้ดเดิม",
    lo: "LO3",
    evidence: ["หน้าเว็บขึ้น เวลาชนกัน 5 คู่", "กล่องขอบแดง 10 กล่อง", "AI ยืนยันด้วยการนับอีกทางหนึ่ง"],
    topics: ["CSV", "PLAN.md", "นิยามเวลาชนกัน", "PapaParse", "ตารางรายสัปดาห์", "npx serve", "ตรวจตัวเลข"],
    labTitle: "ตารางห้องประชุม คำสั่งที่ 1–5",
    prompts: 5,
    icon: "CalendarClock",
    color: "indigo",
  },
  {
    id: "05",
    time: "14.20–14.50",
    titleTh: "โจทย์ 2 · ปรับ UX/UI ทีละเรื่อง",
    titleEn: "Exercise 2B · Improve UX/UI Step by Step",
    description:
      "ปรับเว็บตารางห้องประชุม 4 เรื่อง: การ์ดสรุปและสีประจำห้อง ตัวกรอง การใช้บนมือถือ และรายละเอียดพร้อมเตือนเกินความจุ แล้วเตรียมส่งงาน",
    lo: "LO3",
    evidence: ["การ์ดสรุป 40 · 5 คู่ · 63 ชั่วโมง", "กรองห้องประชุม 2 เหลือ 10 รายการ 2 คู่", "เกินความจุ 3 รายการ"],
    topics: ["การ์ดสรุป", "สีประจำห้อง", "ตัวกรอง", "responsive", "หน้าต่างรายละเอียด", "การเข้าถึง", "README"],
    labTitle: "ตารางห้องประชุม คำสั่งที่ 6–10",
    prompts: 5,
    icon: "Palette",
    color: "rose",
  },
  {
    id: "06",
    time: "15.15–16.00",
    titleTh: "โจทย์ 3 · เขียนความรู้ก่อน แล้วสร้างเว็บของตนเอง",
    titleEn: "Exercise 3 · Knowledge First with Obsidian",
    description:
      "สร้างคลังความรู้ Obsidian ของงานตนเอง 4 โน้ต (โจทย์ ข้อมูล กติกา หน้าจอ) ให้ AI สร้างเว็บจากโน้ต แล้วตรวจด้วยตาและสั่งแก้ ตัวอย่าง: เว็บทุนวิจัยที่เปิดรับ",
    lo: "LO4",
    evidence: ["โน้ต 6 ไฟล์ (00–05)", "เปิดรับ 7 · ใกล้ปิดรับ 3 · ปิดแล้ว 1", "วงเงินรวม 2,550,000 บาท"],
    topics: ["Obsidian vault", "ข้อความดิบ", "grants.csv", "วันที่อ้างอิง", "ตัวเลขตรวจสอบ", "mermaid", "เกณฑ์ตรวจรับ", "ตรวจด้วยตา"],
    labTitle: "เว็บของตนเองจากคลังความรู้ (6 คำสั่ง)",
    prompts: 6,
    icon: "NotebookPen",
    color: "blue",
  },
  {
    id: "07",
    time: "14.50–15.00 · 16.00–16.30",
    titleTh: "ส่งขึ้นออนไลน์และตรวจงาน",
    titleEn: "Go Online & Check Your Work",
    description:
      "ส่งโค้ดขึ้น GitHub เผยแพร่ด้วย Vercel รันเว็บใน Docker ด้วย nginx รายการตรวจก่อนส่งงานของทั้ง 3 โจทย์ และปัญหาที่พบบ่อยพร้อมวิธีแก้",
    lo: "LO4",
    evidence: ["ลิงก์ vercel.app เปิดจากมือถือได้", "ผ่านรายการตรวจก่อนส่งงาน"],
    topics: ["git commit", "git push", "GitHub", "Vercel", "Docker", "nginx", "รายการตรวจ", "ข้อมูลส่วนบุคคล"],
    labTitle: "ส่งเว็บขึ้นออนไลน์และตรวจตามรายการ",
    prompts: 0,
    icon: "Rocket",
    color: "rose",
  },
  {
    id: "08",
    time: "บทเสริม · ทบทวนได้ทุกเมื่อ",
    titleTh: "คู่มือเสริม · GitHub, Vercel และการรันเว็บ",
    titleEn: "Supplement · GitHub, Vercel and Running Sites",
    description:
      "ลำดับการกดทีละขั้นพร้อมภาพหน้าจอจริง: สร้าง repo นำไฟล์เข้า clone รันด้วย npx serve เชื่อม gh และสร้าง token นำขึ้น Vercel แล้วแก้เว็บ push และดูเว็บจริงเปลี่ยนเอง",
    lo: "LO4",
    evidence: ["gh auth status ขึ้นชื่อบัญชีของท่าน", "repo บน GitHub มีไฟล์ครบ ไม่มีไฟล์ลับ", "แก้ 1 จุด → push → เว็บ vercel.app เปลี่ยนเองภายใน 2 นาที"],
    topics: ["gh repo create", "git add / commit / push", "git clone", "npx serve", "gh auth login", "Personal access token", "Vercel Import", "auto deploy"],
    labTitle: "จาก repo ใหม่ถึงเว็บจริงที่อัปเดตเอง",
    prompts: 6,
    icon: "CloudUpload",
    color: "teal",
  },
];

export function getModuleById(id: string): ModuleData | undefined {
  return modules.find((m) => m.id === id);
}

export const totalPrompts = modules.reduce((n, m) => n + m.prompts, 0);

export const colorMap: Record<string, { bg: string; text: string; border: string; accent: string }> = {
  slate: { bg: "bg-slate-100 dark:bg-slate-800/40", text: "text-slate-700 dark:text-slate-300", border: "border-slate-200 dark:border-slate-700", accent: "from-slate-500 to-gray-500" },
  blue: { bg: "bg-blue-50 dark:bg-blue-900/20", text: "text-blue-700 dark:text-blue-300", border: "border-blue-200 dark:border-blue-800", accent: "from-blue-500 to-cyan-500" },
  green: { bg: "bg-green-50 dark:bg-green-900/20", text: "text-green-700 dark:text-green-300", border: "border-green-200 dark:border-green-800", accent: "from-green-500 to-emerald-500" },
  purple: { bg: "bg-purple-50 dark:bg-purple-900/20", text: "text-purple-700 dark:text-purple-300", border: "border-purple-200 dark:border-purple-800", accent: "from-purple-500 to-violet-500" },
  teal: { bg: "bg-teal-50 dark:bg-teal-900/20", text: "text-teal-700 dark:text-teal-300", border: "border-teal-200 dark:border-teal-800", accent: "from-teal-500 to-cyan-500" },
  indigo: { bg: "bg-indigo-50 dark:bg-indigo-900/20", text: "text-indigo-700 dark:text-indigo-300", border: "border-indigo-200 dark:border-indigo-800", accent: "from-indigo-500 to-blue-500" },
  orange: { bg: "bg-orange-50 dark:bg-orange-900/20", text: "text-orange-700 dark:text-orange-300", border: "border-orange-200 dark:border-orange-800", accent: "from-orange-500 to-amber-500" },
  rose: { bg: "bg-rose-50 dark:bg-rose-900/20", text: "text-rose-700 dark:text-rose-300", border: "border-rose-200 dark:border-rose-800", accent: "from-rose-500 to-pink-500" },
};
