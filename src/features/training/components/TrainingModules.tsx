import { useMemo, useState } from "react";
import {
  Laptop,
  Mountain,
  Crosshair,
  Target,
  Plane,
  Shield,
  Play,
} from "lucide-react";
import { motion } from "motion/react";
import { trainingModules } from "../data/trainingData";
import type { TrainingFilter } from "../types/training";

const icons = {
  combat: Crosshair,
  target: Target,
  mountain: Mountain,
  laptop: Laptop,
  drone: Plane,
  simulation: Shield,
};

export function TrainingModules() {
  const [filter, setFilter] = useState<TrainingFilter>("All");

  const filteredModules = useMemo(() => {
    if (filter === "All") return trainingModules;
    return trainingModules.filter((module) => module.status === filter);
  }, [filter]);

  return (
    <section className="rounded-xl border border-emerald-400/30 bg-[#071316]/95 p-3">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-['Rajdhani'] text-base font-bold tracking-wider text-white">
          <span className="mr-2 text-emerald-400">♧</span> TRAINING MODULES
        </h2>
        <div className="flex gap-1">
          {(["All", "In Progress", "Completed"] as TrainingFilter[]).map(
            (item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-md border px-2 py-1 text-[9px] ${
                  filter === item
                    ? "border-emerald-400 bg-emerald-400/15 text-emerald-300"
                    : "border-white/10 text-slate-400 hover:border-emerald-400/40"
                }`}
              >
                {item}
              </button>
            ),
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 2xl:grid-cols-3">
        {filteredModules.map((module) => {
          const Icon = icons[module.icon];
          return (
            <motion.button
              key={module.id}
              type="button"
              whileHover={{ y: -3 }}
              className="group overflow-hidden rounded-lg border border-emerald-400/20 bg-black/25 text-left transition hover:border-emerald-400/60"
            >
              <div className="relative h-24 overflow-hidden">
                <img
                  src={module.image}
                  alt={module.title}
                  className="h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-110 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061211] to-transparent" />
                <span className="absolute right-2 top-2 rounded bg-black/60 px-2 py-1 font-mono text-[8px] text-emerald-300">
                  {module.category}
                </span>
              </div>
              <div className="p-2">
                <div className="flex items-center gap-2">
                  <Icon size={18} className="shrink-0 text-emerald-400" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-white">
                      {module.title}
                    </p>
                    <p className="truncate text-[9px] text-slate-400">
                      {module.description}
                    </p>
                  </div>
                  <Play
                    size={13}
                    className="text-slate-500 group-hover:text-emerald-400"
                  />
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-emerald-400"
                      style={{ width: `${module.progress}%` }}
                    />
                  </div>
                  <span className="font-mono text-[9px] text-slate-300">
                    {module.progress}%
                  </span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
