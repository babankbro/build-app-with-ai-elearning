import {
  CalendarClock,
  CloudUpload,
  Compass,
  GitBranch,
  MessageSquareText,
  NotebookPen,
  Palette,
  Rocket,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  CalendarClock,
  CloudUpload,
  Compass,
  GitBranch,
  MessageSquareText,
  NotebookPen,
  Palette,
  Rocket,
  Wrench,
};

export default function ModuleIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? Compass;
  return <Icon className={className} />;
}
