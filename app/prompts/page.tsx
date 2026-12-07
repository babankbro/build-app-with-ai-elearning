import Link from "next/link";
import { TerminalSquare } from "lucide-react";
import { getPromptsContent } from "@/lib/content";
import { course } from "@/lib/course";
import { totalPrompts } from "@/lib/modules-data";
import MarkdownContent from "@/components/MarkdownContent";

export const metadata = {
  title: `รวมคำสั่งทั้งหมด | ${course.titleEn}`,
  description: "คำสั่ง (prompt) ทุกข้อที่รันจริงใน Antigravity ของทั้ง 3 โจทย์ พร้อมปุ่มคัดลอก",
};

export default async function PromptsPage() {
  const markdown = await getPromptsContent();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
        <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
          หน้าหลัก
        </Link>
        <span>/</span>
        <span className="text-gray-900 dark:text-white font-medium">รวมคำสั่งทั้งหมด</span>
      </nav>

      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-xs font-medium mb-3">
          <TerminalSquare className="w-3.5 h-3.5" /> {totalPrompts} คำสั่งที่รันจริง
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-1">รวมคำสั่งทั้งหมด</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          คัดลอกไปวางใน Antigravity ได้ทันที แล้วแทนข้อความเฉพาะงานด้วยข้อมูลของท่าน
        </p>
      </div>

      <div className="h-px bg-gray-200 dark:bg-gray-800 mb-8" />

      <article className="max-w-none">
        <MarkdownContent content={markdown} />
      </article>
    </div>
  );
}
