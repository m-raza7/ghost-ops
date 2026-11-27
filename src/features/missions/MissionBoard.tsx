import { useState } from "react";
import type { FormEvent } from "react";

import { AnimatePresence, motion } from "motion/react";

import {
  Check,
  ClipboardList,
  Crosshair,
  Flag,
  Plus,
  ShieldCheck,
  Target,
  X,
  Zap,
} from "lucide-react";

import { Panel } from "../../components/common/Panel";
import { useMissionStore } from "../../store/missionStore";
import { TacticalModal } from "../../components/animations/TacticalModal";
import { toast } from "sonner";

export function MissionBoard() {
  const missions = useMissionStore((s) => s.missions);
  const toggle = useMissionStore((s) => s.toggleObjective);
  const addMission = useMissionStore((s) => s.addMission);

  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [selectedMissionId, setSelectedMissionId] = useState<string | null>(
    null,
  );

  const active =
    missions.find((mission) => mission.id === selectedMissionId) ?? missions[0];

  const completed =
    active?.objectives.filter((item) => item.completed).length ?? 0;

  const total = active?.objectives.length ?? 0;

  const progress = total ? Math.round((completed / total) * 100) : 0;

  const isComplete = total > 0 && progress === 100;

  function createMission(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const missionTitle = title.trim();

    if (!missionTitle) {
      toast.error("Enter a mission designation");
      return;
    }

    const missionId = crypto.randomUUID();

    addMission({
      id: missionId,
      title: missionTitle,
      category: "Custom Mission",
      description: "A new operator-defined objective.",
      status: "pending",
      createdAt: new Date().toISOString(),
      objectives: [
        {
          id: crypto.randomUUID(),
          title: "Define your first objective",
          completed: false,
        },
      ],
    });

    setSelectedMissionId(missionId);
    setTitle("");
    setOpen(false);

    toast.success("Mission created successfully");
  }

  return (
    <>
      <Panel
        title="MISSION BOARD"
        icon={<ClipboardList size={17} />}
        action={
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setOpen(true)}
            aria-label="Create mission"
            className="grid size-8 place-items-center rounded-lg border border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-400 transition-colors hover:bg-emerald-400/15"
          >
            <Plus size={17} />
          </motion.button>
        }
      >
        <div className="flex flex-col gap-4">
          {/* MISSION HEADER */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-40" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>

              <span className="font-mono text-[9px] tracking-[1.5px] text-slate-400">
                OPERATIONAL RECORDS
              </span>
            </div>

            <span className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono text-[9px] text-slate-400">
              {missions.length.toString().padStart(2, "0")} MISSIONS
            </span>
          </div>

          {/* MISSION SELECTOR */}
          {missions.length > 0 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {missions.map((mission, index) => {
                const isSelected = active?.id === mission.id;

                return (
                  <motion.button
                    key={mission.id}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setSelectedMissionId(mission.id)}
                    className={`flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-left transition-colors ${
                      isSelected
                        ? "border-emerald-400/30 bg-emerald-400/[0.09] text-emerald-300"
                        : "border-white/[0.07] bg-white/[0.02] text-slate-500 hover:border-white/20 hover:text-slate-300"
                    }`}
                  >
                    <Crosshair size={12} />

                    <span className="max-w-28 truncate font-mono text-[9px] tracking-wider">
                      OP-{String(index + 1).padStart(2, "0")}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          )}

          {/* ACTIVE MISSION */}
          <AnimatePresence mode="wait">
            {active ? (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(3px)" }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-4"
              >
                {/* MISSION TITLE */}
                <div className="relative overflow-hidden rounded-xl border border-emerald-400/15 bg-gradient-to-br from-emerald-400/[0.08] to-transparent p-4">
                  <div className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full border border-emerald-400/[0.08]" />
                  <div className="pointer-events-none absolute -right-3 -top-3 size-20 rounded-full border border-emerald-400/[0.08]" />

                  <div className="relative flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="mb-2 flex items-center gap-2">
                        <Flag size={12} className="text-emerald-400" />

                        <span className="font-mono text-[8px] tracking-[1.8px] text-emerald-400">
                          ACTIVE DESIGNATION
                        </span>
                      </div>

                      <h3 className="break-words text-base font-bold tracking-wide text-white">
                        {active.title}
                      </h3>

                      <p className="mt-1 text-[10px] text-slate-500">
                        {active.category}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <span className="block font-mono text-2xl font-bold text-emerald-400">
                        {progress}%
                      </span>

                      <span className="font-mono text-[8px] tracking-widest text-slate-500">
                        COMPLETE
                      </span>
                    </div>
                  </div>

                  {/* PROGRESS BAR */}
                  <div className="relative mt-5">
                    <div className="h-2 overflow-hidden rounded-full bg-black/40">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{
                          duration: 0.7,
                          ease: "easeOut",
                        }}
                        className="relative h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-300"
                      >
                        <div className="absolute inset-0 animate-pulse bg-white/20" />
                      </motion.div>
                    </div>

                    <div className="mt-2 flex justify-between font-mono text-[8px] text-slate-500">
                      <span>MISSION PROGRESS</span>
                      <span>
                        {completed}/{total} OBJECTIVES
                      </span>
                    </div>
                  </div>
                </div>

                {/* OBJECTIVES */}
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Target size={13} className="text-emerald-400" />

                      <span className="font-mono text-[9px] tracking-[1.5px] text-slate-300">
                        MISSION OBJECTIVES
                      </span>
                    </div>

                    <span className="font-mono text-[9px] text-slate-500">
                      {total.toString().padStart(2, "0")} TASKS
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <AnimatePresence initial={false}>
                      {active.objectives.map((objective, index) => (
                        <motion.label
                          key={objective.id}
                          layout
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.25,
                            delay: index * 0.035,
                          }}
                          className={`group flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-colors ${
                            objective.completed
                              ? "border-emerald-400/15 bg-emerald-400/[0.045]"
                              : "border-white/[0.06] bg-white/[0.02] hover:border-emerald-400/20 hover:bg-white/[0.04]"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={objective.completed}
                            onChange={() => toggle(active.id, objective.id)}
                            className="sr-only"
                          />

                          <motion.span
                            animate={{
                              scale: objective.completed ? [1, 1.2, 1] : 1,
                            }}
                            className={`grid size-6 shrink-0 place-items-center rounded-md border transition-colors ${
                              objective.completed
                                ? "border-emerald-400 bg-emerald-400 text-[#06110c]"
                                : "border-slate-600 bg-transparent text-transparent group-hover:border-emerald-400/50"
                            }`}
                          >
                            <Check size={13} />
                          </motion.span>

                          <span
                            className={`min-w-0 flex-1 text-xs transition-colors ${
                              objective.completed
                                ? "text-slate-500 line-through"
                                : "text-slate-300"
                            }`}
                          >
                            {objective.title}
                          </span>

                          <span className="shrink-0 font-mono text-[8px] text-slate-600">
                            {objective.completed ? "DONE" : "PENDING"}
                          </span>
                        </motion.label>
                      ))}
                    </AnimatePresence>

                    {total === 0 && (
                      <p className="rounded-lg border border-dashed border-white/10 p-4 text-center text-xs text-slate-500">
                        No objectives assigned to this mission.
                      </p>
                    )}
                  </div>
                </div>

                {/* MISSION STATUS */}
                <motion.div
                  layout
                  className={`flex items-center gap-3 rounded-lg border p-3 ${
                    isComplete
                      ? "border-emerald-400/25 bg-emerald-400/[0.07]"
                      : "border-white/[0.06] bg-white/[0.02]"
                  }`}
                >
                  <div
                    className={`grid size-8 shrink-0 place-items-center rounded-lg ${
                      isComplete
                        ? "bg-emerald-400/15 text-emerald-400"
                        : "bg-white/[0.04] text-slate-400"
                    }`}
                  >
                    {isComplete ? <ShieldCheck size={17} /> : <Zap size={16} />}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[9px] tracking-widest text-slate-300">
                      {isComplete
                        ? "MISSION OBJECTIVES COMPLETE"
                        : "MISSION STATUS"}
                    </p>

                    <p className="mt-1 text-[10px] text-slate-500">
                      {isComplete
                        ? "All assigned objectives have been completed."
                        : `${total - completed} objective(s) remaining`}
                    </p>
                  </div>

                  <span
                    className={`font-mono text-[8px] tracking-wider ${
                      isComplete ? "text-emerald-400" : "text-amber-400"
                    }`}
                  >
                    {isComplete ? "COMPLETE" : "IN PROGRESS"}
                  </span>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 px-4 py-10 text-center"
              >
                <Crosshair size={30} className="mb-3 text-slate-600" />

                <p className="text-sm font-semibold text-slate-300">
                  No mission assigned
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Create a mission to initialize your operations.
                </p>

                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  className="mt-4 rounded-lg border border-emerald-400/25 bg-emerald-400/[0.07] px-4 py-2 font-mono text-[9px] tracking-widest text-emerald-300 transition-colors hover:bg-emerald-400/15"
                >
                  CREATE MISSION
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* FOOTER */}
          <div className="flex items-center justify-between border-t border-white/[0.06] pt-3">
            <span className="font-mono text-[8px] tracking-widest text-slate-600">
              GHOST OPS / MISSION CONTROL
            </span>

            <span className="flex items-center gap-1.5 font-mono text-[8px] text-emerald-400">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              LOCAL RECORDS
            </span>
          </div>
        </div>
      </Panel>

      {/* CREATE MISSION MODAL */}
      <TacticalModal
        open={open}
        title="CREATE MISSION"
        onClose={() => {
          setOpen(false);
          setTitle("");
        }}
      >
        <form onSubmit={createMission} className="flex flex-col gap-5">
          <div className="flex items-center gap-3 rounded-lg border border-emerald-400/15 bg-emerald-400/[0.05] p-3">
            <div className="grid size-10 place-items-center rounded-lg bg-emerald-400/10 text-emerald-400">
              <Crosshair size={20} />
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-widest text-emerald-300">
                NEW OPERATION
              </p>

              <p className="mt-1 text-[10px] text-slate-500">
                Define a new mission for your command center.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="mission-title"
              className="font-mono text-[9px] tracking-[1.5px] text-slate-400"
            >
              MISSION DESIGNATION
            </label>

            <input
              id="mission-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Enter mission name..."
              autoFocus
              maxLength={70}
              className="w-full rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-600 focus:border-emerald-400/40"
            />

            <span className="text-right font-mono text-[8px] text-slate-600">
              {title.length}/70
            </span>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setTitle("");
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 px-4 py-3 font-mono text-[9px] tracking-widest text-slate-400 transition-colors hover:bg-white/[0.05]"
            >
              <X size={14} />
              CANCEL
            </button>

            <button
              type="submit"
              disabled={!title.trim()}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 py-3 font-mono text-[9px] font-bold tracking-widest text-[#06110c] transition-colors hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus size={14} />
              INITIALIZE
            </button>
          </div>
        </form>
      </TacticalModal>
    </>
  );
}
