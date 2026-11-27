import { motion } from "motion/react";

import { PlannerHeader } from "./components/PlannerHeader";
import { MissionOverview } from "./components/MissionOverview";
import { TaskObjectivePanel } from "./components/TaskObjectivePanel";
import { OperationCalendar } from "./components/OperationCalendar";
import { MissionTimeline } from "./components/MissionTimeline";
import { GoalsPlanning } from "./components/GoalsPlanning";
import { ResourcesLoadout } from "./components/ResourcesLoadout";

export function PlannerPage() {
  return (
    <div className="relative min-h-full w-full overflow-hidden bg-[#071114] text-slate-100">
      {/* TACTICAL BACKGROUND */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(16,185,129,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.035) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-[radial-gradient(ellipse_at_50%_100%,rgba(120,75,42,0.28),transparent_70%)]"
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative mx-auto w-full max-w-[1800px] space-y-3 p-3 sm:p-4 lg:p-5"
      >
        <PlannerHeader />

        {/* MISSION OVERVIEW + OBJECTIVES */}
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
          <MissionOverview />
          <TaskObjectivePanel />
        </div>

        {/* CALENDAR + TIMELINE */}
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
          <OperationCalendar />
          <MissionTimeline />
        </div>

        {/* GOALS + LOADOUT */}
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
          <GoalsPlanning />
          <ResourcesLoadout />
        </div>

        {/* FOOTER INFORMATION */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-emerald-400/15 pt-3 font-mono text-[8px] tracking-wider text-slate-600">
          <span>GHOST OPS / MISSION PLANNER</span>
          <span>LOCAL PLANNER DATA / BUILD 01.00</span>
        </div>
      </motion.div>
    </div>
  );
}
