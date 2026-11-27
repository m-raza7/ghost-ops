import { motion } from "motion/react";
import { ChevronRight, Shield, Users } from "lucide-react";

import type { Operator, Team } from "../types/team";

interface TeamCardProps {
  team: Team;
  operators: Operator[];
  selected: boolean;
  onClick: () => void;
}

export function TeamCard({
  team,
  operators,
  selected,
  onClick,
}: TeamCardProps) {
  const available = operators.filter(
    (operator) => operator.status === "available",
  ).length;

  const training = operators.filter(
    (operator) => operator.status === "training",
  ).length;

  const assigned = operators.filter(
    (operator) => operator.status === "deployed",
  ).length;

  // Illustrative dashboard indicator, not an operational assessment.
  const readiness = operators.length
    ? Math.round(((available + assigned * 0.7) / operators.length) * 100)
    : 0;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      className={`group relative w-full overflow-hidden rounded-xl border p-4 text-left transition-all duration-300 ${
        selected
          ? "border-white/20 bg-[#172321] shadow-[0_0_30px_rgba(16,185,129,0.08)]"
          : "border-white/[0.07] bg-[#101719] hover:border-white/20"
      }`}
      style={{
        borderTopColor: team.accent,
        borderTopWidth: "2px",
      }}
    >
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full blur-3xl opacity-10"
        style={{ backgroundColor: team.accent }}
      />

      <div className="relative">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[9px] font-semibold tracking-[0.22em] text-slate-500">
              UNIT {team.code}
            </p>

            <h3
              className="mt-2 text-xl font-bold tracking-[0.12em]"
              style={{ color: team.accent }}
            >
              {team.name}
            </h3>
          </div>

          <div
            className="flex h-10 w-10 items-center justify-center rounded-lg border"
            style={{
              borderColor: `${team.accent}40`,
              backgroundColor: `${team.accent}10`,
            }}
          >
            <Shield size={20} style={{ color: team.accent }} />
          </div>
        </div>

        <p className="mt-3 text-xs font-medium text-slate-300">{team.role}</p>

        <p className="mt-1 min-h-8 text-[10px] leading-relaxed text-slate-500">
          {team.description}
        </p>

        <div className="my-4 h-px bg-white/[0.07]" />

        <div className="grid grid-cols-3 gap-2">
          <div>
            <p className="text-lg font-semibold text-white">
              {operators.length}
            </p>
            <p className="text-[9px] text-slate-500">PERSONNEL</p>
          </div>

          <div>
            <p className="text-lg font-semibold text-emerald-400">
              {available}
            </p>
            <p className="text-[9px] text-slate-500">AVAILABLE</p>
          </div>

          <div>
            <p className="text-lg font-semibold text-amber-400">{training}</p>
            <p className="text-[9px] text-slate-500">TRAINING</p>
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[9px] tracking-wider text-slate-500">
              READINESS INDICATOR
            </span>

            <span
              className="text-[10px] font-bold"
              style={{ color: team.accent }}
            >
              {readiness}%
            </span>
          </div>

          <div className="h-1 overflow-hidden rounded-full bg-white/[0.07]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${readiness}%` }}
              transition={{ duration: 0.7 }}
              className="h-full rounded-full"
              style={{ backgroundColor: team.accent }}
            />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-[9px] tracking-wider text-slate-500">
            {team.motto}
          </span>

          <div className="flex items-center gap-1 text-slate-500 transition-colors group-hover:text-emerald-400">
            <Users size={13} />
            <ChevronRight size={15} />
          </div>
        </div>
      </div>
    </motion.button>
  );
}
