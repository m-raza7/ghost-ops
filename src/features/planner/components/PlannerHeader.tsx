import { motion } from "motion/react";
import {
  CalendarDays,
  CheckCircle2,
  Crosshair,
  Shield,
  Target,
} from "lucide-react";

import { usePlannerStore } from "../../../store/plannerStore";

export function PlannerHeader() {
  const tasks = usePlannerStore((state) => state.tasks);

  const completed = tasks.filter((task) => task.status === "completed").length;

  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const metrics = [
    { label: "OPERATOR", value: "ALPHA-01", icon: Shield },
    { label: "PLAN MODE", value: "OPERATIONAL", icon: Crosshair },
    { label: "ACTIVE PLANS", value: "03", icon: Target },
    { label: "COMPLETION", value: `${progress}%`, icon: CheckCircle2 },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative mb-3 overflow-hidden rounded-xl border border-emerald-400/40 bg-[#071b1c]/95 p-4 shadow-[0_0_25px_rgba(16,185,129,0.09)] sm:p-5"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(16,185,129,0.13),transparent_45%)]" />
      <div className="absolute bottom-0 left-0 top-0 w-[3px] bg-emerald-400 shadow-[0_0_16px_#10b981]" />

      <div className="relative">
        <div className="mb-2 flex items-center gap-2 font-mono text-[9px] font-bold tracking-[2px] text-emerald-400">
          <Target size={13} />
          TACTICAL PLANNER
          <span className="text-slate-600">────────</span>
          <span className="text-slate-500">GHOST OPS / MODULE 06</span>
        </div>

        <h1 className="font-['Rajdhani'] text-3xl font-black tracking-wider text-white sm:text-4xl lg:text-5xl">
          MISSION <span className="text-emerald-400">PLANNER</span>
        </h1>

        <p className="mt-1 text-xs text-slate-400 sm:text-sm">
          Plan missions, manage tasks, track goals, and execute with precision.
        </p>

        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-emerald-400/15 pt-3">
          {metrics.map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-center gap-2">
              <Icon size={12} className="text-emerald-400" />
              <span className="font-mono text-[8px] tracking-wider text-slate-500">
                {label}:
              </span>
              <span className="font-mono text-[9px] font-bold text-slate-200">
                {value}
              </span>
            </div>
          ))}
          <div className="ml-auto flex items-center gap-1 font-mono text-[8px] text-emerald-400">
            <CalendarDays size={11} />
            LOCAL PLANNER
          </div>
        </div>
      </div>
    </motion.section>
  );
}
