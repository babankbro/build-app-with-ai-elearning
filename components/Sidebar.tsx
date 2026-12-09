"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  FileText,
  FlaskConical,
  ExternalLink,
  PenSquare,
} from "lucide-react";
import { modules } from "@/lib/modules-data";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

function SidebarSection({
  title,
  icon,
  children,
  defaultOpen = false,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="mb-1">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 w-full px-3 py-2 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
      >
        {icon}
        <span className="flex-1 text-left">{title}</span>
        {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>
      {isOpen && <div className="ml-2 mt-0.5">{children}</div>}
    </div>
  );
}

function SidebarLink({
  href,
  label,
  isActive,
  external,
  onClick,
}: {
  href: string;
  label: string;
  isActive?: boolean;
  external?: boolean;
  onClick?: () => void;
}) {
  const baseClass = "flex items-center gap-2 px-3 py-1.5 text-[13px] rounded-lg transition-colors w-full";
  const activeClass = "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-medium";
  const inactiveClass =
    "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800";

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${baseClass} ${inactiveClass}`} onClick={onClick}>
        <span className="truncate flex-1">{label}</span>
        <ExternalLink className="w-3 h-3 flex-shrink-0 opacity-50" />
      </a>
    );
  }

  return (
    <Link href={href} className={`${baseClass} ${isActive ? activeClass : inactiveClass}`} onClick={onClick}>
      <span className="truncate">{label}</span>
    </Link>
  );
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={onClose} />}

      <aside
        className={`
          fixed top-14 bottom-0 left-0 z-40 w-72 bg-white dark:bg-gray-900
          border-r border-gray-200 dark:border-gray-800
          overflow-y-auto overscroll-contain
          transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)]
          print:hidden
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <nav className="p-3 pb-20">
          <SidebarLink href="/" label="ภาพรวมหลักสูตร" isActive={pathname === "/"} onClick={onClose} />
          <SidebarLink href="/slides" label="สไลด์ประกอบการสอน" isActive={pathname === "/slides"} onClick={onClose} />
          <SidebarLink href="/prompts" label="รวมคำสั่งทั้งหมด" isActive={pathname === "/prompts"} onClick={onClose} />

          <div className="h-px bg-gray-200 dark:bg-gray-800 my-2" />

          <SidebarSection title="บทเรียน (Modules)" icon={<BookOpen className="w-4 h-4" />} defaultOpen>
            {modules.map((mod) => (
              <SidebarLink
                key={mod.id}
                href={`/module/${mod.id}`}
                label={`${mod.id}. ${mod.titleTh}`}
                isActive={pathname === `/module/${mod.id}`}
                onClick={onClose}
              />
            ))}
          </SidebarSection>

          <SidebarSection title="ใบงาน (Labs)" icon={<FlaskConical className="w-4 h-4" />}>
            {modules.map((mod) => (
              <SidebarLink
                key={mod.id}
                href={`/lab/${mod.id}`}
                label={`Lab ${mod.id}: ${mod.labTitle}`}
                isActive={pathname === `/lab/${mod.id}`}
                onClick={onClose}
              />
            ))}
          </SidebarSection>

          <SidebarSection title="แบบทดสอบ (Quizzes)" icon={<PenSquare className="w-4 h-4" />}>
            {modules.map((mod) => (
              <SidebarLink
                key={mod.id}
                href={`/exam/${mod.id}`}
                label={`Quiz ${mod.id}: ${mod.titleTh}`}
                isActive={pathname === `/exam/${mod.id}`}
                onClick={onClose}
              />
            ))}
          </SidebarSection>

          <div className="h-px bg-gray-200 dark:bg-gray-800 my-2" />

          <SidebarSection title="ไฟล์และแหล่งข้อมูล" icon={<FileText className="w-4 h-4" />} defaultOpen>
            <SidebarLink href="/api/content/downloads/manual-day1.pdf" label="คู่มืออบรม PDF 30 หน้า" external onClick={onClose} />
            <SidebarLink href="/api/content/downloads/guide-github-vercel.pdf" label="คู่มือเสริม GitHub/Vercel PDF 11 หน้า" external onClick={onClose} />
            <SidebarLink href="/api/content/downloads/room-bookings.csv" label="ข้อมูลโจทย์ 2: room-bookings.csv" external onClick={onClose} />
            <SidebarLink href="/api/content/downloads/grants-raw.txt" label="ข้อความดิบโจทย์ 3" external onClick={onClose} />
            <SidebarLink href="https://github.com/babankbro/service-guide-template" label="Template โจทย์ 1 (GitHub)" external onClick={onClose} />
            <SidebarLink href="https://antigravity.google/download" label="Antigravity" external onClick={onClose} />
            <SidebarLink href="https://nodejs.org/en/download" label="Node.js (LTS)" external onClick={onClose} />
            <SidebarLink href="https://git-scm.com/" label="Git" external onClick={onClose} />
            <SidebarLink href="https://obsidian.md/" label="Obsidian" external onClick={onClose} />
            <SidebarLink href="https://vercel.com/" label="Vercel" external onClick={onClose} />
          </SidebarSection>
        </nav>
      </aside>
    </>
  );
}
