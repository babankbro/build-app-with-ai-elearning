// ตรวจเนื้อหาก่อน build: ทุกบทต้องมีบทเรียน ใบงาน และแบบทดสอบครบ รูปภาพที่อ้างถึงต้องมีอยู่จริง
// ใช้:  npm run check
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const src = fs.readFileSync(path.join(root, "lib", "modules-data.ts"), "utf8");
const ids = [...src.matchAll(/^\s{4}id: "(\d{2})"/gm)].map((m) => m[1]);
let errors = 0;
const fail = (msg) => {
  errors += 1;
  console.log(`✗ ${msg}`);
};

function checkImages(file, text) {
  for (const m of text.matchAll(/!\[[^\]]*\]\((\/images\/[^)]+)\)/g)) {
    if (!fs.existsSync(path.join(root, "public", m[1]))) fail(`${file}: ไม่พบรูป ${m[1]}`);
  }
  for (const m of text.matchAll(/\]\((\/api\/content\/[^)]+)\)/g)) {
    if (!fs.existsSync(path.join(root, "content", m[1].replace("/api/content/", "")))) fail(`${file}: ไม่พบไฟล์ ${m[1]}`);
  }
  for (const m of text.matchAll(/\]\(\/(module|lab|exam)\/(\d{2})\)/g)) {
    if (!ids.includes(m[2])) fail(`${file}: ลิงก์ไปบทที่ไม่มี /${m[1]}/${m[2]}`);
  }
  if (/\[\[[^\]]+\]\]\(/.test(text)) fail(`${file}: มี wikilink ที่ใช้เป็นลิงก์`);
}

for (const id of ids) {
  for (const [dir, name] of [["modules", `module-${id}.md`], ["labs", `lab-${id}.md`]]) {
    const f = path.join(root, "content", dir, name);
    if (!fs.existsSync(f)) {
      fail(`ไม่พบ content/${dir}/${name}`);
      continue;
    }
    const text = fs.readFileSync(f, "utf8");
    if (text.trim().length < 400) fail(`${name}: เนื้อหาสั้นเกินไป`);
    if ((text.match(/```/g) ?? []).length % 2) fail(`${name}: บล็อกโค้ดเปิดปิดไม่ครบ`);
    checkImages(name, text);
  }
  const ef = path.join(root, "content", "exams", `exam-${id}.json`);
  if (!fs.existsSync(ef)) {
    fail(`ไม่พบ content/exams/exam-${id}.json`);
    continue;
  }
  const exam = JSON.parse(fs.readFileSync(ef, "utf8"));
  if (exam.moduleId !== id) fail(`exam-${id}.json: moduleId ไม่ตรง`);
  if (exam.questions.length < 5) fail(`exam-${id}.json: ต้องมีอย่างน้อย 5 ข้อ`);
  for (const q of exam.questions) {
    if (q.choices.length !== 4) fail(`exam-${id}.json ข้อ ${q.id}: ต้องมี 4 ตัวเลือก`);
    if (!q.choices.some((c) => c.key === q.answer)) fail(`exam-${id}.json ข้อ ${q.id}: เฉลยไม่ตรงกับตัวเลือก`);
    if (!q.explanation) fail(`exam-${id}.json ข้อ ${q.id}: ไม่มีคำอธิบาย`);
  }
}
const pf = path.join(root, "content", "prompts.md");
if (!fs.existsSync(pf)) fail("ไม่พบ content/prompts.md");
else checkImages("prompts.md", fs.readFileSync(pf, "utf8"));

console.log(`${errors ? "" : "✓ "}ตรวจ ${ids.length} บท พบปัญหา ${errors} จุด`);
process.exit(errors ? 1 : 0);
