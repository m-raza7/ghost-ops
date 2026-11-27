import { useState } from "react";
import { CalendarDays, Circle, CircleCheck } from "lucide-react";
import { trainingSchedule } from "../data/trainingData";

export function TrainingSchedule() {
  const [completed, setCompleted] = useState(
    trainingSchedule.filter((item) => item.completed).map((item) => item.id),
  );

  const toggle = (id: string) => {
    setCompleted((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <section className="rounded-xl border border-emerald-400/30 bg-[#071316]/95 p-3">
      <h2 className="mb-2 font-['Rajdhani'] text-base font-bold tracking-wider text-white">
        <CalendarDays className="mr-2 inline text-emerald-400" size={17} />
        TRAINING SCHEDULE
      </h2>

      <div className="space-y-1">
        {trainingSchedule.map((item) => {
          const done = completed.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className="flex w-full items-center gap-2 rounded-md border border-white/[0.07] bg-black/20 px-2 py-2 text-left hover:border-emerald-400/30"
            >
              <span className="w-16 shrink-0 font-mono text-[9px] text-emerald-400">
                {item.day}
              </span>
              <span className="min-w-0 flex-1 truncate text-[10px] text-slate-300">
                {item.title}
              </span>
              {done ? (
                <CircleCheck size={15} className="shrink-0 text-emerald-400" />
              ) : (
                <Circle size={15} className="shrink-0 text-slate-500" />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
