import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BookOpen,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Search,
  Users,
  X,
} from "lucide-react";

import type { Operator, CourseStatus } from "../types/team";

interface TrainingTrackerProps {
  operators: Operator[];
}

interface TrainingRecord {
  id: string;
  name: string;
  status: CourseStatus;
  progress: number;
  operatorName: string;
  operatorId: string;
}

type TrainingFilter = CourseStatus | "all";

const courseStatusStyles: Record<CourseStatus, string> = {
  enrolled: "border-sky-400/20 bg-sky-400/10 text-sky-400",
  "in-progress": "border-amber-400/20 bg-amber-400/10 text-amber-400",
  completed: "border-emerald-400/20 bg-emerald-400/10 text-emerald-400",
  pending: "border-slate-400/20 bg-slate-400/10 text-slate-400",
};

const filterOptions: { label: string; value: TrainingFilter }[] = [
  { label: "ALL COURSES", value: "all" },
  { label: "ENROLLED", value: "enrolled" },
  { label: "IN PROGRESS", value: "in-progress" },
  { label: "COMPLETED", value: "completed" },
  { label: "PENDING", value: "pending" },
];

function getProgress(progress: number) {
  return Math.min(100, Math.max(0, Number.isFinite(progress) ? progress : 0));
}

export function TrainingTracker({ operators }: TrainingTrackerProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<TrainingFilter>("all");

  // --------------------------------------------------
  // TRAINING RECORDS
  // --------------------------------------------------

  const records = useMemo<TrainingRecord[]>(
    () =>
      operators.flatMap((operator) =>
        operator.courses.map((course) => ({
          ...course,
          operatorName: operator.callsign,
          operatorId: operator.id,
        })),
      ),
    [operators],
  );

  // --------------------------------------------------
  // STATISTICS
  // --------------------------------------------------

  const statistics = useMemo(
    () => ({
      total: records.length,
      completed: records.filter((record) => record.status === "completed")
        .length,
      inProgress: records.filter((record) => record.status === "in-progress")
        .length,
      enrolled: records.filter((record) => record.status === "enrolled").length,
      pending: records.filter((record) => record.status === "pending").length,
    }),
    [records],
  );

  const completionRate = statistics.total
    ? Math.round((statistics.completed / statistics.total) * 100)
    : 0;

  // --------------------------------------------------
  // SEARCH AND FILTER
  // --------------------------------------------------

  const filteredRecords = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return records.filter((record) => {
      const searchableText =
        `${record.name} ${record.operatorName} ${record.operatorId}`.toLowerCase();

      const matchesSearch =
        !normalizedSearch || searchableText.includes(normalizedSearch);

      const matchesStatus =
        statusFilter === "all" || record.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [records, search, statusFilter]);

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <section className="space-y-5">
      {/* HEADER */}

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <GraduationCap size={18} className="text-emerald-400" />

            <h2 className="text-sm font-bold tracking-wider text-white">
              TRAINING ACADEMY
            </h2>

            <span className="rounded border border-emerald-400/20 bg-emerald-400/[0.06] px-2 py-0.5 text-[8px] font-bold tracking-widest text-emerald-400">
              PERSONNEL DEVELOPMENT
            </span>
          </div>

          <p className="mt-1 text-[10px] text-slate-500">
            Personnel development and course qualification records.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-emerald-400/15 bg-emerald-400/[0.04] px-3 py-2">
          <div>
            <p className="text-[9px] tracking-widest text-slate-500">
              TOTAL COURSE RECORDS
            </p>

            <p className="mt-1 text-lg font-bold text-emerald-400">
              {String(statistics.total).padStart(2, "0")}
            </p>
          </div>

          <div className="h-8 w-px bg-white/[0.08]" />

          <div>
            <p className="text-[9px] tracking-widest text-slate-500">
              COMPLETION
            </p>

            <p className="mt-1 text-lg font-bold text-white">
              {completionRate}%
            </p>
          </div>
        </div>
      </div>

      {/* COURSE STATISTICS */}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-white/[0.08] bg-[#10191a] p-4">
          <CheckCircle2 size={17} className="text-emerald-400" />

          <p className="mt-3 text-2xl font-bold text-white">
            {statistics.completed}
          </p>

          <p className="mt-1 text-[9px] tracking-widest text-slate-500">
            COMPLETED
          </p>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#10191a] p-4">
          <Clock3 size={17} className="text-amber-400" />

          <p className="mt-3 text-2xl font-bold text-white">
            {statistics.inProgress}
          </p>

          <p className="mt-1 text-[9px] tracking-widest text-slate-500">
            IN PROGRESS
          </p>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#10191a] p-4">
          <BookOpen size={17} className="text-sky-400" />

          <p className="mt-3 text-2xl font-bold text-white">
            {statistics.enrolled}
          </p>

          <p className="mt-1 text-[9px] tracking-widest text-slate-500">
            ENROLLED
          </p>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#10191a] p-4">
          <Users size={17} className="text-slate-400" />

          <p className="mt-3 text-2xl font-bold text-white">
            {statistics.pending}
          </p>

          <p className="mt-1 text-[9px] tracking-widest text-slate-500">
            PENDING
          </p>
        </div>
      </div>

      {/* OVERALL PROGRESS */}

      <div className="rounded-xl border border-white/[0.08] bg-[#10191a] p-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold tracking-widest text-slate-300">
              ACADEMY COMPLETION OVERVIEW
            </p>

            <p className="mt-1 text-[9px] text-slate-500">
              Completed courses across the selected personnel.
            </p>
          </div>

          <span className="text-sm font-bold text-emerald-400">
            {completionRate}%
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${completionRate}%` }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300"
          />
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
            placeholder="Search course or operator..."
            aria-label="Search training records"
            className="w-full rounded-lg border border-white/[0.08] bg-[#10191a] py-2.5 pl-9 pr-9 text-xs text-white outline-none placeholder:text-slate-600 focus:border-emerald-400/40"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors hover:text-white"
            >
              <X size={13} />
            </button>
          )}
        </div>

        <select
          value={statusFilter}
          onChange={(event) =>
            setStatusFilter(event.target.value as TrainingFilter)
          }
          className="rounded-lg border border-white/[0.08] bg-[#172323] px-3 py-2.5 text-[10px] text-slate-300 outline-none focus:border-emerald-400/40"
          aria-label="Filter training records by status"
        >
          {filterOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* COURSE RECORDS */}

      <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#10191a]">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
          <div>
            <p className="text-[9px] font-bold tracking-widest text-slate-300">
              OPERATOR QUALIFICATION RECORDS
            </p>

            <p className="mt-1 text-[9px] text-slate-500">
              Showing {filteredRecords.length} of {records.length} records
            </p>
          </div>

          <span className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-[9px] text-slate-400">
            {statusFilter === "all"
              ? "ALL STATUS"
              : statusFilter.replace("-", " ").toUpperCase()}
          </span>
        </div>

        <AnimatePresence mode="wait">
          {filteredRecords.length > 0 ? (
            <motion.div
              key={`${search}-${statusFilter}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="divide-y divide-white/[0.06]"
            >
              {filteredRecords.map((record, index) => (
                <motion.div
                  key={`${record.operatorId}-${record.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.035 }}
                  className="p-4 transition-colors hover:bg-white/[0.02]"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs font-semibold text-white">
                        {record.name}
                      </p>

                      <p className="mt-1 text-[10px] text-slate-500">
                        OPERATOR: {record.operatorName} · {record.operatorId}
                      </p>
                    </div>

                    <span
                      className={`w-fit rounded border px-2 py-1 text-[9px] font-bold tracking-wider ${courseStatusStyles[record.status]}`}
                    >
                      {record.status.replace("-", " ").toUpperCase()}
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[9px] tracking-wider text-slate-500">
                        COURSE PROGRESS
                      </span>

                      <span className="text-[10px] font-bold text-emerald-400">
                        {getProgress(record.progress)}%
                      </span>
                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width: `${getProgress(record.progress)}%`,
                        }}
                        transition={{
                          duration: 0.7,
                          delay: index * 0.035,
                          ease: "easeOut",
                        }}
                        className="h-full rounded-full bg-emerald-400"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center px-5 py-12 text-center"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03]">
                <Search size={18} className="text-slate-500" />
              </div>

              <p className="text-xs font-semibold text-slate-300">
                NO TRAINING RECORDS FOUND
              </p>

              <p className="mt-1 max-w-xs text-[10px] text-slate-500">
                Try another search term or change the course status filter.
              </p>

              {(search || statusFilter !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setStatusFilter("all");
                  }}
                  className="mt-4 rounded-lg border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-2 text-[9px] font-bold tracking-wider text-emerald-400 transition-colors hover:bg-emerald-400/[0.12]"
                >
                  CLEAR ALL FILTERS
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
