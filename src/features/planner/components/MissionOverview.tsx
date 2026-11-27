import { motion } from "motion/react";
import { CalendarDays, Crosshair, Flag, Target } from "lucide-react";

import { usePlannerStore } from "../../../store/plannerStore";

export function MissionOverview() {
  const mission = usePlannerStore((state) => state.mission);
  const tasks = usePlannerStore((state) => state.tasks);

  const completed = tasks.filter((task) => task.status === "completed").length;

  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-xl border border-emerald-400/40 bg-[#061315]/95"
    >
      <div className="flex items-center gap-2 border-b border-emerald-400/20 px-4 py-3">
        <Target size={19} className="text-emerald-400" />
        <h2 className="font-['Rajdhani'] text-base font-bold tracking-wider text-white">
          MISSION OVERVIEW
        </h2>
      </div>

      <div className="p-3">
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-emerald-400/20 bg-white/[0.025] p-2">
          <div className="grid h-20 w-28 shrink-0 place-items-center overflow-hidden rounded-md border border-emerald-400/20 bg-[linear-gradient(135deg,#163b3c,#111b26,#8a593c)]">
            <Crosshair size={36} className="text-emerald-300/80" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[10px] text-slate-400">Operation</p>
            <h3 className="font-['Rajdhani'] text-xl font-bold text-white">
              {mission.title}
            </h3>
            <p className="font-mono text-[9px] text-emerald-400">
              {mission.code} / {mission.category}
            </p>
          </div>

          <span className="rounded-lg border border-emerald-400/40 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold text-emerald-300">
            {mission.status}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-white/[0.025] p-2">
            <Crosshair size={17} className="mb-1 text-emerald-400" />
            <p className="text-[8px] tracking-wider text-slate-500">MISSION</p>
            <p className="text-[10px] font-semibold text-slate-200">
              {mission.category}
            </p>
          </div>

          <div className="rounded-lg bg-white/[0.025] p-2">
            <CalendarDays size={17} className="mb-1 text-emerald-400" />
            <p className="text-[8px] tracking-wider text-slate-500">DUE DATE</p>
            <p className="text-[10px] font-semibold text-slate-200">
              {mission.dueDate}
            </p>
          </div>

          <div className="rounded-lg bg-white/[0.025] p-2">
            <Flag size={17} className="mb-1 text-red-400" />
            <p className="text-[8px] tracking-wider text-slate-500">PRIORITY</p>
            <p className="text-[10px] font-bold text-red-400">
              {mission.priority}
            </p>
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-2 flex justify-between">
            <span className="font-mono text-[9px] font-bold tracking-wider text-slate-400">
              MISSION PROGRESS
            </span>
            <span className="font-mono text-sm font-bold text-emerald-400">
              {progress}%
            </span>
          </div>

          <div className="h-2.5 overflow-hidden rounded-full border border-emerald-400/30 bg-black/50">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.7 }}
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-300 shadow-[0_0_12px_rgba(16,185,129,0.5)]"
            />
          </div>
          <p className="mt-2 text-right font-mono text-[8px] text-slate-500">
            {completed} / {tasks.length} OBJECTIVES COMPLETED
          </p>
        </div>
      </div>
    </motion.section>
  );
}
