import { motion } from "motion/react";
import { Activity, BadgeCheck, BookOpen, Crosshair, Users } from "lucide-react";

import type { Operator, Team } from "../types/team";

interface TeamOverviewProps {
  teams: Team[];
  operators: Operator[];
  selectedTeam: Team;
  assignmentsCount: number;
}

interface OverviewStatProps {
  label: string;
  value: number;
  detail: string;
  icon: typeof Users;
  accent?: string;
}

function OverviewStat({
  label,
  value,
  detail,
  icon: Icon,
  accent = "#65e6a8",
}: OverviewStatProps) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#101a1b]/90 p-4"
    >
      <div
        className="absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-[0.08] blur-2xl"
        style={{ backgroundColor: accent }}
      />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.18em] text-slate-500">
            {label}
          </p>

          <p className="mt-2 text-2xl font-semibold text-white">{value}</p>

          <p className="mt-1 text-[10px] text-slate-500">{detail}</p>
        </div>

        <div
          className="rounded-lg border p-2"
          style={{
            color: accent,
            borderColor: `${accent}30`,
            backgroundColor: `${accent}10`,
          }}
        >
          <Icon size={17} />
        </div>
      </div>
    </motion.div>
  );
}

export function TeamOverview({
  teams,
  operators,
  selectedTeam,
  assignmentsCount,
}: TeamOverviewProps) {
  const available = operators.filter(
    (operator) => operator.status === "available",
  ).length;

  const training = operators.filter(
    (operator) => operator.status === "training",
  ).length;

  const assigned = operators.filter(
    (operator) => operator.status === "deployed",
  ).length;

  const completedCourses = operators.reduce(
    (total, operator) =>
      total +
      operator.courses.filter((course) => course.status === "completed").length,
    0,
  );

  return (
    <section className="space-y-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-[10px] font-bold tracking-[0.2em] text-emerald-400">
            COMMAND STATISTICS
          </p>

          <h2 className="mt-1 text-base font-bold tracking-wider text-white">
            PERSONNEL OVERVIEW
          </h2>
        </div>

        <div className="flex items-center gap-2 text-[10px] text-slate-500">
          <Activity size={13} className="text-emerald-400" />
          {teams.length} REGISTERED UNITS
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <OverviewStat
          label="TOTAL PERSONNEL"
          value={operators.length}
          detail="Registered operators"
          icon={Users}
        />

        <OverviewStat
          label="AVAILABLE"
          value={available}
          detail="Marked available"
          icon={BadgeCheck}
          accent="#65e6a8"
        />

        <OverviewStat
          label="IN TRAINING"
          value={training}
          detail="Training status"
          icon={BookOpen}
          accent="#f2bd68"
        />

        <OverviewStat
          label="ASSIGNMENTS"
          value={assignmentsCount + completedCourses}
          detail={`${assignmentsCount} assignments · ${completedCourses} qualifications`}
          icon={Crosshair}
          accent="#75baff"
        />
      </div>

      <div
        className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#10191a]"
        style={{
          backgroundImage: `linear-gradient(110deg, ${selectedTeam.accent}12, transparent 65%)`,
        }}
      >
        <div className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
          <div>
            <p className="text-[9px] font-bold tracking-[0.2em] text-slate-500">
              SELECTED UNIT / {selectedTeam.code}
            </p>

            <h3
              className="mt-2 text-2xl font-bold tracking-[0.12em]"
              style={{ color: selectedTeam.accent }}
            >
              {selectedTeam.name} COMMAND
            </h3>

            <p className="mt-1 text-xs text-slate-400">{selectedTeam.role}</p>
          </div>

          <div className="rounded-lg border border-white/[0.08] bg-black/20 px-4 py-3">
            <p className="text-[9px] tracking-widest text-slate-500">
              UNIT COMMANDER
            </p>

            <p className="mt-1 text-sm font-semibold text-white">
              {selectedTeam.commander}
            </p>

            <p className="mt-1 text-[9px] text-emerald-400">
              {selectedTeam.motto}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
