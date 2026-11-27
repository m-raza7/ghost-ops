import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Crosshair,
  LockKeyhole,
  Search,
  ShieldAlert,
} from "lucide-react";

import type { AssignmentClassification, TeamAssignment } from "../types/team";

interface AssignmentBoardProps {
  assignments: TeamAssignment[];
  onStatusChange: (id: string, status: TeamAssignment["status"]) => void;
}

const classificationStyles: Record<AssignmentClassification, string> = {
  standard: "border-emerald-400/20 bg-emerald-400/10 text-emerald-400",
  restricted: "border-amber-400/20 bg-amber-400/10 text-amber-400",
  confidential: "border-sky-400/20 bg-sky-400/10 text-sky-400",
  "top-secret": "border-rose-400/20 bg-rose-400/10 text-rose-400",
};

const classificationLabels: Record<AssignmentClassification, string> = {
  standard: "STANDARD",
  restricted: "RESTRICTED",
  confidential: "CONFIDENTIAL",
  "top-secret": "TOP SECRET",
};

const assignmentStatusStyles: Record<TeamAssignment["status"], string> = {
  planned: "text-amber-400",
  active: "text-emerald-400",
  completed: "text-sky-400",
};

export function AssignmentBoard({
  assignments,
  onStatusChange,
}: AssignmentBoardProps) {
  const [search, setSearch] = useState("");
  const [classificationFilter, setClassificationFilter] = useState("all");

  const filteredAssignments = useMemo(
    () =>
      assignments.filter((assignment) => {
        const matchesSearch =
          `${assignment.title} ${assignment.description} ${assignment.id}`
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesClassification =
          classificationFilter === "all" ||
          assignment.classification === classificationFilter;

        return matchesSearch && matchesClassification;
      }),
    [assignments, search, classificationFilter],
  );

  const activeCount = assignments.filter(
    (assignment) => assignment.status === "active",
  ).length;

  const plannedCount = assignments.filter(
    (assignment) => assignment.status === "planned",
  ).length;

  const completedCount = assignments.filter(
    (assignment) => assignment.status === "completed",
  ).length;

  return (
    <section className="space-y-4">
      {/* HEADER */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Crosshair size={17} className="text-emerald-400" />

            <h2 className="text-sm font-bold tracking-wider text-white">
              ASSIGNMENT CONTROL
            </h2>
          </div>

          <p className="mt-1 text-[10px] text-slate-500">
            Unit exercises, assignments and activity records.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-emerald-400/15 bg-emerald-400/[0.04] px-3 py-2">
          <ShieldAlert size={15} className="text-emerald-400" />

          <span className="text-[9px] font-bold tracking-wider text-emerald-400">
            ASSIGNMENT MONITOR
          </span>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-white/[0.08] bg-[#10191a] p-3 sm:p-4">
          <Clock3 size={16} className="text-amber-400" />

          <p className="mt-3 text-xl font-bold text-white">{plannedCount}</p>

          <p className="mt-1 text-[9px] tracking-wider text-slate-500">
            PLANNED
          </p>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#10191a] p-3 sm:p-4">
          <Crosshair size={16} className="text-emerald-400" />

          <p className="mt-3 text-xl font-bold text-white">{activeCount}</p>

          <p className="mt-1 text-[9px] tracking-wider text-slate-500">
            ACTIVE
          </p>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#10191a] p-3 sm:p-4">
          <CheckCircle2 size={16} className="text-sky-400" />

          <p className="mt-3 text-xl font-bold text-white">{completedCount}</p>

          <p className="mt-1 text-[9px] tracking-wider text-slate-500">
            COMPLETED
          </p>
        </div>
      </div>

      {/* FILTERS */}
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search assignments..."
            className="w-full rounded-lg border border-white/[0.08] bg-[#10191a] py-2.5 pl-9 pr-3 text-xs text-white outline-none placeholder:text-slate-600 focus:border-emerald-400/40"
          />
        </div>

        <select
          value={classificationFilter}
          onChange={(event) => setClassificationFilter(event.target.value)}
          className="rounded-lg border border-white/[0.08] bg-[#172323] px-3 py-2.5 text-[10px] text-slate-300 outline-none"
          aria-label="Filter assignments by classification"
        >
          <option value="all">ALL CLASSIFICATIONS</option>
          <option value="standard">STANDARD</option>
          <option value="restricted">RESTRICTED</option>
          <option value="confidential">CONFIDENTIAL</option>
          <option value="top-secret">TOP SECRET</option>
        </select>
      </div>

      {/* ASSIGNMENT LIST */}
      <div className="space-y-3">
        {filteredAssignments.length > 0 ? (
          filteredAssignments.map((assignment, index) => (
            <motion.article
              key={assignment.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#10191a] p-4 transition-colors hover:border-white/[0.15]"
            >
              <div className="absolute inset-y-0 left-0 w-0.5 bg-emerald-400/50" />

              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[9px] tracking-widest text-slate-500">
                      {assignment.id}
                    </span>

                    <span
                      className={`flex items-center gap-1 rounded border px-2 py-1 text-[9px] font-bold tracking-wider ${classificationStyles[assignment.classification]}`}
                    >
                      <LockKeyhole size={10} />

                      {classificationLabels[assignment.classification]}
                    </span>
                  </div>

                  <h3 className="mt-3 text-sm font-bold text-white">
                    {assignment.title}
                  </h3>

                  <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-500">
                    {assignment.description}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      assignment.status === "active"
                        ? "animate-pulse bg-emerald-400"
                        : assignment.status === "completed"
                          ? "bg-sky-400"
                          : "bg-amber-400"
                    }`}
                  />

                  <span
                    className={`text-[9px] font-bold tracking-wider ${assignmentStatusStyles[assignment.status]}`}
                  >
                    {assignment.status.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-col justify-between gap-3 border-t border-white/[0.06] pt-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2 text-[10px] text-slate-500">
                  <CalendarDays size={13} />

                  <span>{assignment.date}</span>
                </div>

                <label className="flex items-center gap-2">
                  <span className="text-[9px] tracking-wider text-slate-500">
                    UPDATE STATUS
                  </span>

                  <select
                    value={assignment.status}
                    onChange={(event) =>
                      onStatusChange(
                        assignment.id,
                        event.target.value as TeamAssignment["status"],
                      )
                    }
                    className="rounded-md border border-white/[0.08] bg-[#172323] px-2 py-1.5 text-[9px] font-semibold text-slate-300 outline-none focus:border-emerald-400/40"
                    aria-label={`Update ${assignment.title} status`}
                  >
                    <option value="planned">PLANNED</option>
                    <option value="active">ACTIVE</option>
                    <option value="completed">COMPLETED</option>
                  </select>
                </label>
              </div>
            </motion.article>
          ))
        ) : (
          <div className="rounded-xl border border-white/[0.08] bg-[#10191a] p-10 text-center">
            <Crosshair size={25} className="mx-auto text-slate-600" />

            <p className="mt-3 text-xs text-slate-400">
              No matching assignments found.
            </p>
          </div>
        )}
      </div>

      <p className="text-[9px] leading-relaxed text-slate-600">
        Classification labels are fictional application categories for this
        demonstration. They do not represent real security clearances or
        authorization.
      </p>
    </section>
  );
}
