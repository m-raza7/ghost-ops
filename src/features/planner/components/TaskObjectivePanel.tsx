import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarDays, Check, GripVertical, Plus, Trash2 } from "lucide-react";
import { usePlannerStore } from "../../../store/plannerStore";

export function TaskObjectivePanel() {
  const tasks = usePlannerStore((state) => state.tasks);
  const addTask = usePlannerStore((state) => state.addTask);
  const toggleTask = usePlannerStore((state) => state.toggleTask);
  const deleteTask = usePlannerStore((state) => state.deleteTask);

  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");

  const submitTask = () => {
    if (!title.trim()) return;
    addTask(title.trim());
    setTitle("");
    setAdding(false);
  };

  return (
    <section className="rounded-xl border border-emerald-400/40 bg-[#061315]/95">
      <div className="flex items-center justify-between border-b border-emerald-400/20 px-4 py-3">
        <div className="flex items-center gap-2">
          <Check size={19} className="text-emerald-400" />
          <h2 className="font-['Rajdhani'] text-base font-bold tracking-wider text-white">
            TASKS & OBJECTIVES
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setAdding((value) => !value)}
          className="flex items-center gap-1 rounded-md border border-emerald-400/50 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold text-emerald-300 hover:bg-emerald-400/20"
        >
          <Plus size={13} /> ADD TASK
        </button>
      </div>

      <div className="space-y-1.5 p-3">
        <AnimatePresence>
          {adding && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex gap-2 overflow-hidden pb-2"
            >
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") submitTask();
                }}
                placeholder="Enter a new objective..."
                autoFocus
                className="min-w-0 flex-1 rounded-md border border-emerald-400/30 bg-black/30 px-3 py-2 text-xs text-white outline-none placeholder:text-slate-600 focus:border-emerald-400"
              />
              <button
                type="button"
                onClick={submitTask}
                className="rounded-md bg-emerald-500 px-3 text-xs font-bold text-black"
              >
                SAVE
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {tasks.map((task) => {
          const done = task.status === "completed";

          return (
            <motion.div
              layout
              key={task.id}
              className="group flex min-h-10 items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.025] px-2 hover:border-emerald-400/30"
            >
              <GripVertical size={14} className="shrink-0 text-slate-600" />

              <button
                type="button"
                onClick={() => toggleTask(task.id)}
                aria-label={done ? "Mark task incomplete" : "Complete task"}
                className={`grid size-5 shrink-0 place-items-center rounded border ${
                  done
                    ? "border-emerald-400 bg-emerald-400 text-black"
                    : "border-slate-500 hover:border-emerald-400"
                }`}
              >
                {done && <Check size={13} />}
              </button>

              <span
                className={`min-w-0 flex-1 text-xs ${
                  done ? "text-slate-500 line-through" : "text-slate-200"
                }`}
              >
                {task.title}
              </span>

              {task.dueLabel && !done && (
                <span className="hidden items-center gap-1 text-[9px] text-slate-400 sm:flex">
                  <CalendarDays size={11} />
                  {task.dueLabel}
                </span>
              )}

              <span
                className={`shrink-0 text-[9px] font-bold ${
                  done
                    ? "text-emerald-400"
                    : task.status === "in-progress"
                      ? "text-amber-400"
                      : "text-slate-500"
                }`}
              >
                {done
                  ? "✓ DONE"
                  : task.status === "in-progress"
                    ? "IN PROGRESS"
                    : "PENDING"}
              </span>

              <button
                type="button"
                onClick={() => deleteTask(task.id)}
                aria-label={`Delete ${task.title}`}
                className="ml-1 text-slate-600 opacity-100 transition hover:text-red-400 sm:opacity-0 sm:group-hover:opacity-100"
              >
                <Trash2 size={13} />
              </button>
            </motion.div>
          );
        })}

        {tasks.length === 0 && (
          <p className="py-6 text-center text-xs text-slate-500">
            No objectives yet. Add your first task.
          </p>
        )}
      </div>
    </section>
  );
}
