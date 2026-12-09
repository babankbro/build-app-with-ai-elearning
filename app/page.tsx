import Link from "next/link";
import {
  BookOpen,
  FileEdit,
  ArrowRight,
  GraduationCap,
  Layers,
  PenSquare,
  Target,
  Library,
  TerminalSquare,
  FileDown,
  Clock,
  Presentation,
} from "lucide-react";
import { modules, colorMap, totalPrompts } from "@/lib/modules-data";
import { course } from "@/lib/course";
import ModuleIcon from "@/components/ModuleIcon";

const stats = [
  { icon: BookOpen, label: `${modules.length} บทเรียน`, sub: "Modules", color: "text-blue-600 dark:text-blue-400" },
  { icon: FileEdit, label: `${modules.length} ใบงาน`, sub: "Labs ทำตามได้ทีละขั้น", color: "text-indigo-700 dark:text-indigo-300" },
  { icon: TerminalSquare, label: `${totalPrompts} คำสั่ง`, sub: "Prompts ที่รันจริง", color: "text-purple-700 dark:text-purple-300" },
  { icon: PenSquare, label: `${modules.length} แบบทดสอบ`, sub: "Quizzes", color: "text-purple-600 dark:text-purple-400" },
];

const los = [
  { id: "LO1", text: "เตรียมเครื่องมือ และเขียนคำสั่งให้ผู้ช่วย AI ที่มีบริบท งาน ขอบเขต และวิธีตรวจ" },
  { id: "LO2", text: "clone โปรเจกต์จาก GitHub แล้วสั่ง AI ทำต่อ โดยไม่ทำโครงเดิมพัง" },
  { id: "LO3", text: "สร้างเว็บจากไฟล์ข้อมูลตั้งแต่ศูนย์ ตรวจตัวเลข และปรับ UX/UI ทีละเรื่อง" },
  { id: "LO4", text: "เขียนความรู้ของงานลง Obsidian ให้ AI สร้างเว็บจากโน้ต แล้วส่งขึ้นออนไลน์" },
];

const references = [
  { label: "Template เว็บคู่มือบริการ (ใช้ในโจทย์ 1)", href: course.templateRepo },
  { label: "เว็บรายวิชา EN-012-314 Artificial Intelligence (ต้นแบบของโครงเว็บนี้)", href: course.referenceSite },
  { label: "เว็บรายวิชา EN-001-020 Programming and Problem Solving (ต้นแบบของ template)", href: "https://en-001-020-programming.vercel.app" },
];

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      {/* Hero */}
      <div className="ceai-hero mb-12 rounded-3xl border border-blue-100 dark:border-gray-800 px-6 py-8 sm:px-10 sm:py-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 text-xs font-medium mb-4">
          <GraduationCap className="w-3.5 h-3.5" />
          สื่อการเรียนรู้ออนไลน์ · อบรม {course.date}
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-blue-700 dark:text-blue-300 mb-2">{course.titleEn}</h1>
        <h2 className="text-2xl md:text-3xl font-bold text-indigo-900 dark:text-white mb-4">{course.titleTh}</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-1">จัดทำโดย</p>
        <p className="text-xl font-semibold text-gray-900 dark:text-white mb-1">{course.instructor}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          {course.program} · {course.faculty}
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl">
          เรียนรู้การสร้างเว็บด้วยผู้ช่วย AI สำหรับผู้ที่ไม่ได้เขียนโปรแกรมเป็นอาชีพ ผ่าน 3 โจทย์จากง่ายไปยาก: clone template แล้วทำต่อ
          สร้างจากไฟล์ข้อมูลตั้งแต่ศูนย์ และเขียนความรู้ของงานก่อนให้ AI สร้างเว็บ ทุกคำสั่งในบทเรียนผ่านการรันจริงใน Antigravity
          พร้อมคำตอบจริงของ AI ภาพหน้าจอของเว็บที่ได้ และตัวเลขที่ใช้ตรวจงาน
        </p>
        <div className="ceai-divider mt-6" aria-hidden="true" />
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
        {stats.map(({ icon: Icon, label, sub, color }) => (
          <div key={sub} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
            <Icon className={`w-5 h-5 ${color}`} />
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{label}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Slides */}
      <Link
        href="/slides"
        className="flex items-center gap-4 p-5 mb-4 rounded-2xl border border-indigo-200 dark:border-indigo-800 bg-white dark:bg-gray-900 hover:shadow-md transition-all"
      >
        <div className="w-12 h-12 rounded-xl bg-indigo-900 text-white flex items-center justify-center flex-shrink-0">
          <Presentation className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <p className="font-bold text-gray-900 dark:text-white">สไลด์ประกอบการสอน 27 แผ่น</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            สไลด์แอนิเมชันตามลำดับการสอน กดถัดไปเพื่อเผยทีละขั้น มีโหมดเต็มจอ เล่นอัตโนมัติ และเลือกหน้าได้
          </p>
        </div>
        <ArrowRight className="w-5 h-5 text-indigo-700 dark:text-indigo-300" />
      </Link>

      {/* All prompts */}
      <Link
        href="/prompts"
        className="flex items-center gap-4 p-5 mb-12 rounded-2xl border border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-900/20 hover:shadow-md transition-all"
      >
        <div className="w-12 h-12 rounded-xl bg-purple-700 text-white flex items-center justify-center flex-shrink-0">
          <TerminalSquare className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <p className="font-bold text-gray-900 dark:text-white">รวมคำสั่งทั้ง {totalPrompts} ข้อ</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            คำสั่งของทั้ง 3 โจทย์และบทเสริม GitHub/Vercel ในหน้าเดียว มีปุ่มคัดลอก และแบบคำสั่งสำหรับนำไปใช้กับงานของท่าน
          </p>
        </div>
        <ArrowRight className="w-5 h-5 text-purple-700 dark:text-purple-300" />
      </Link>

      <a
        href="/api/content/downloads/manual-day1.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-4 p-5 -mt-8 mb-4 rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20 hover:shadow-md transition-all"
      >
        <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
          <FileDown className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <p className="font-bold text-gray-900 dark:text-white">คู่มืออบรมฉบับ PDF 30 หน้า</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            เนื้อหาเดียวกับเว็บนี้ในรูปแบบพิมพ์ได้ สำหรับใช้ในห้องอบรม
          </p>
        </div>
        <ArrowRight className="w-5 h-5 text-blue-600 dark:text-blue-400" />
      </a>

      <a
        href="/api/content/downloads/guide-github-vercel.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-4 p-5 mb-12 rounded-2xl border border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-900/20 hover:shadow-md transition-all"
      >
        <div className="w-12 h-12 rounded-xl bg-teal-600 text-white flex items-center justify-center flex-shrink-0">
          <FileDown className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <p className="font-bold text-gray-900 dark:text-white">คู่มือเสริม GitHub, Vercel และการรันเว็บ · PDF 11 หน้า</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            สร้าง repo · clone · รันด้วย npx serve · login gh และสร้าง token · ขึ้น Vercel · แก้แล้ว push ลำดับการกดพร้อมภาพหน้าจอจริง (เนื้อหาเดียวกับบทที่ 08)
          </p>
        </div>
        <ArrowRight className="w-5 h-5 text-teal-600 dark:text-teal-400" />
      </a>

      {/* Module List */}
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
        <Layers className="w-5 h-5" />
        บทเรียนทั้งหมด
      </h2>

      <div className="space-y-3">
        {modules.map((mod) => {
          const colors = colorMap[mod.color] ?? colorMap.blue;
          return (
            <div
              key={mod.id}
              className={`group flex items-start gap-4 p-4 rounded-xl border ${colors.border} hover:shadow-md transition-all bg-white dark:bg-gray-900`}
            >
              <Link
                href={`/module/${mod.id}`}
                className={`flex-shrink-0 w-11 h-11 rounded-xl ${colors.bg} ${colors.text} flex flex-col items-center justify-center hover:opacity-80 transition-opacity`}
              >
                <ModuleIcon name={mod.icon} className="w-4 h-4" />
                <span className="text-[10px] font-bold leading-none mt-0.5">{mod.id}</span>
              </Link>

              <div className="flex-1 min-w-0">
                <Link href={`/module/${mod.id}`} className="block">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                      {mod.titleTh}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[11px] text-gray-400 dark:text-gray-500">
                      <Clock className="w-3 h-3" /> {mod.time} · {mod.lo}
                      {mod.prompts > 0 && ` · ${mod.prompts} คำสั่ง`}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{mod.titleEn}</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{mod.description}</p>
                </Link>

                <div className="flex flex-wrap gap-2 mt-3">
                  <Link
                    href={`/lab/${mod.id}`}
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors"
                  >
                    <FileEdit className="w-3 h-3" /> ใบงาน
                  </Link>
                  <Link
                    href={`/exam/${mod.id}`}
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold rounded-md bg-purple-600 dark:bg-purple-700 text-white hover:bg-purple-700 dark:hover:bg-purple-600 transition-colors"
                  >
                    <PenSquare className="w-3 h-3" /> แบบทดสอบ
                  </Link>
                </div>
              </div>

              <Link href={`/module/${mod.id}`} className="flex-shrink-0 mt-1" aria-label={`ไปที่บทที่ ${mod.id}`}>
                <ArrowRight className="w-5 h-5 text-gray-300 dark:text-gray-600 hover:text-blue-500 dark:hover:text-blue-400 transition-colors" />
              </Link>
            </div>
          );
        })}
      </div>

      {/* Learning outcomes */}
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-12 mb-5 flex items-center gap-2">
        <Target className="w-5 h-5" />
        ผลลัพธ์การเรียนรู้ (LO)
      </h2>
      <div className="grid md:grid-cols-2 gap-3">
        {los.map((lo) => {
          const related = modules.filter((m) => m.lo === lo.id).map((m) => m.id);
          return (
            <div key={lo.id} className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              <p className="text-sm font-bold text-violet-700 dark:text-violet-300 mb-1">{lo.id}</p>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">{lo.text}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">บทที่ {related.join(", ")}</p>
            </div>
          );
        })}
      </div>

      {/* References */}
      <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-blue-700 via-indigo-900 to-purple-700 text-white">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Library className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold mb-2">เว็บต้นแบบและ template</h3>
            <ul className="space-y-1.5 text-sm text-blue-50">
              {references.map((r) => (
                <li key={r.href}>
                  •{" "}
                  <a href={r.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
                    {r.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
