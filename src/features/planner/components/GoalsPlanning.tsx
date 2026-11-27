import { useState } from "react";
import {
  Activity,
  Plus,
  Target,
  Footprints,
  Dumbbell,
  Laptop,
  Crosshair,
} from "lucide-react";
import { usePlannerStore } from "../../../store/plannerStore";

const goalIcons = [Footprints, Dumbbell, Laptop, Crosshair];

export function GoalsPlanning() {
  const goals = usePlannerStore((state) => state.goals);
  const addGoal = usePlannerStore((state) => state.addGoal);
  const updateGoal = usePlannerStore((state) => state.updateGoal);

  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");

  const submit = () => {
    if (!title.trim()) return;
    addGoal(title.trim());
    setTitle("");
    setAdding(false);
  };

  return (
    <section className="rounded-xl border border-emerald-400/40 bg-[#061315]/95">
      <div className="flex items-center justify-between border-b border-emerald-400/20 px-4 py-3">
        <div className="flex items-center gap-2">
          <Target size={19} className="text-emerald-400" />
          <h2 className="font-['Rajdhani'] text-base font-bold tracking-wider text-white">
            GOALS & PLANNING
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setAdding((value) => !value)}
          className="flex items-center gap-1 rounded-md border border-emerald-400/40 px-2.5 py-1.5 text-[10px] font-bold text-emerald-300 hover:bg-emerald-400/10"
        >
          <Plus size={12} /> ADD GOAL
        </button>
      </div>

      <div className="space-y-2 p-3">
        {adding && (
          <div className="flex gap-2">
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && submit()}
              placeholder="Enter goal name..."
              className="min-w-0 flex-1 rounded-md border border-emerald-400/30 bg-black/30 px-3 py-2 text-xs text-white outline-none focus:border-emerald-400"
            />
            <button
              type="button"
              onClick={submit}
              className="rounded-md bg-emerald-500 px-3 text-xs font-bold text-black"
            >
              SAVE
            </button>
          </div>
        )}

        {goals.map((goal, index) => {
          const Icon = goalIcons[index % goalIcons.length];

          return (
            <div
              key={goal.id}
              className="flex items-center gap-3 rounded-lg border border-emerald-400/20 bg-white/[0.025] px-3 py-2"
            >
              <Icon size={23} className="shrink-0 text-emerald-400" />
              <span className="min-w-0 flex-1 text-xs text-slate-200">
                {goal.title}
              </span>

              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={goal.progress}
                onChange={(event) =>
                  updateGoal(goal.id, Number(event.target.value))
                }
                aria-label={`${goal.title} progress`}
                className="hidden w-20 accent-emerald-400 sm:block"
              />

              <div className="h-2 w-16 overflow-hidden rounded-full bg-black/50 sm:w-24">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-300"
                  style={{ width: `${goal.progress}%` }}
                />
              </div>

              <span className="w-9 text-right font-mono text-[10px] font-bold text-slate-300">
                {goal.progress}%
              </span>
            </div>
          );
        })}

        {goals.length === 0 && (
          <p className="py-5 text-center text-xs text-slate-500">
            No goals created yet.
          </p>
        )}
      </div>
    </section>
  );
}
