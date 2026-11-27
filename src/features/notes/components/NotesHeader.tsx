import { motion } from "motion/react";
import { BookOpen, FileText, Pin, Tags, RefreshCw } from "lucide-react";
import type { Note } from "../types/note";

interface Props {
  notes: Note[];
  notebooksCount: number;
}

export function NotesHeader({ notes, notebooksCount }: Props) {
  const stats = [
    { label: "TOTAL NOTES", value: notes.length, icon: FileText },
    { label: "NOTEBOOKS", value: notebooksCount, icon: BookOpen },
    { label: "PINNED", value: notes.filter((n) => n.pinned).length, icon: Pin },
    {
      label: "TAGS",
      value: new Set(notes.flatMap((n) => n.tags)).size,
      icon: Tags,
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative mb-3 overflow-hidden rounded-xl border border-emerald-400/40 bg-[#071719]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(16,185,129,.18),transparent_55%)]" />

      <div className="relative p-4 sm:p-5">
        <div className="mb-1 flex items-center gap-2 font-mono text-[9px] font-bold tracking-[2px] text-emerald-400">
          <RefreshCw size={12} />
          TACTICAL KNOWLEDGE SYSTEM
        </div>

        <h1 className="font-['Rajdhani'] text-3xl font-extrabold tracking-wider text-white sm:text-4xl">
          NOTES <span className="text-emerald-400">CENTER</span>
        </h1>

        <p className="mt-1 text-xs text-slate-300 sm:text-sm">
          Capture ideas, mission intel, training notes, plans, and personal logs
          — secure and organized.
        </p>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-3 font-mono text-[9px] tracking-wider text-slate-400">
          {stats.map(({ label, value, icon: Icon }) => (
            <span key={label} className="flex items-center gap-1.5">
              <Icon size={11} />
              {label}:
              <strong className="text-emerald-400">
                {String(value).padStart(2, "0")}
              </strong>
            </span>
          ))}
          <span>
            SYNC: <strong className="text-emerald-400">LOCAL</strong>
          </span>
        </div>
      </div>
    </motion.section>
  );
}
