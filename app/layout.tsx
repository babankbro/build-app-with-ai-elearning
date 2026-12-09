import type { Metadata } from "next";
import { Prompt, Source_Code_Pro } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import AppShell from "@/components/AppShell";
import { course } from "@/lib/course";

const promptFont = Prompt({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-prompt",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-code",
});

export const metadata: Metadata = {
  title: `${course.titleEn} — ${course.part}`,
  description:
    "สื่อการเรียนรู้ออนไลน์ สร้างเว็บด้วยผู้ช่วย AI (Antigravity) 9 บทเรียน 3 โจทย์และบทเสริม GitHub/Vercel พร้อมใบงาน คำสั่งที่รันจริง และแบบทดสอบ",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={`${promptFont.variable} ${sourceCodePro.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (saved === 'dark' || (!saved && prefersDark)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="font-prompt bg-[#f6f9fe] dark:bg-gray-950 text-gray-800 dark:text-gray-200 antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
