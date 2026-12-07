import SlideDeck from "@/components/slides/SlideDeck";
import { course } from "@/lib/course";

export const metadata = {
  title: `สไลด์ประกอบการสอน | ${course.titleEn}`,
  description: "สไลด์แอนิเมชันประกอบการสอน สร้างเว็บด้วย Antigravity กดถัดไปเพื่อเผยทีละขั้น มีโหมดเต็มจอและเลือกหน้าได้",
};

export default function SlidesPage() {
  return <SlideDeck />;
}
