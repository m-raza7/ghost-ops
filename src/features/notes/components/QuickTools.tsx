import {
  CalendarDays,
  CheckSquare,
  ClipboardList,
  Mic,
  Pencil,
  ScanLine,
  Zap,
} from "lucide-react";
import type { QuickTool } from "../types/note";

interface QuickToolsProps {
  onCreate: (tool: QuickTool) => void;
}

const tools: {
  id: QuickTool;
  label: string;
  icon: typeof CheckSquare;
}[] = [
  { id: "checklist", label: "Checklists", icon: CheckSquare },
  { id: "daily-log", label: "Daily Log", icon: CalendarDays },
  { id: "todo", label: "To-Do", icon: ClipboardList },
  { id: "voice-note", label: "Voice Note", icon: Mic },
  { id: "sketch", label: "Draw / Sketch", icon: Pencil },
  { id: "scan", label: "Scan & Save", icon: ScanLine },
];

export function QuickTools({ onCreate }: QuickToolsProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-emerald-400/40 bg-[#061416]/95">
      <div className="flex h-10 items-center gap-2 border-b border-emerald-400/15 px-3">
        <Zap size={15} className="text-emerald-400" />
        <h2 className="font-['Rajdhani'] text-xs font-bold tracking-wider text-white">
          QUICK TOOLS
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-1.5 p-2">
        {tools.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onCreate(id)}
            className="group flex min-h-[68px] flex-col items-center justify-center gap-2 rounded-lg border border-emerald-400/15 bg-[#091b1d] p-2 text-center transition hover:border-emerald-400/60 hover:bg-emerald-400/[0.08]"
          >
            <Icon
              size={21}
              className="text-emerald-400 transition group-hover:scale-110"
            />
            <span className="text-[9px] font-medium text-slate-300 group-hover:text-white">
              {label}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
