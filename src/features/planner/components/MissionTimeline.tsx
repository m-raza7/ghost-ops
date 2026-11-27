import { useState } from "react";
import { Clock3, Plus, Circle, CheckCircle2 } from "lucide-react";
import { usePlannerStore } from "../../../store/plannerStore";

export function MissionTimeline() {
  const events = usePlannerStore((state) => state.timeline);
  const addEvent = usePlannerStore((state) => state.addTimelineEvent);

  const [adding, setAdding] = useState(false);
  const [time, setTime] = useState("17:00");
  const [title, setTitle] = useState("");

  const submit = () => {
    if (!title.trim()) return;
    addEvent(time, title.trim());
    setTitle("");
    setAdding(false);
  };

  return (
    <section className="rounded-xl border border-emerald-400/40 bg-[#061315]/95">
      <div className="flex items-center justify-between border-b border-emerald-400/20 px-4 py-3">
        <div className="flex items-center gap-2">
          <Clock3 size={19} className="text-emerald-400" />
          <h2 className="font-['Rajdhani'] text-base font-bold tracking-wider text-white">
            MISSION TIMELINE
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setAdding((value) => !value)}
          className="flex items-center gap-1 rounded border border-emerald-400/30 px-2 py-1 text-[9px] text-emerald-300 hover:bg-emerald-400/10"
        >
          <Plus size={12} /> EVENT
        </button>
      </div>

      <div className="p-3">
        {adding && (
          <div className="mb-3 flex flex-wrap gap-2 rounded-lg border border-emerald-400/20 bg-black/20 p-2">
            <input
              type="time"
              value={time}
              onChange={(event) => setTime(event.target.value)}
              className="rounded border border-white/10 bg-[#0b1b1e] px-2 text-xs text-white"
            />
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && submit()}
              placeholder="Timeline event..."
              className="min-w-0 flex-1 rounded border border-white/10 bg-[#0b1b1e] px-2 py-2 text-xs text-white outline-none focus:border-emerald-400"
            />
            <button
              type="button"
              onClick={submit}
              className="rounded bg-emerald-500 px-3 text-xs font-bold text-black"
            >
              ADD
            </button>
          </div>
        )}

        <div className="space-y-2">
          {events.map((event, index) => {
            const done = event.status === "completed";
            const active = event.status === "in-progress";

            return (
              <div key={event.id} className="flex items-center gap-2">
                <div className="flex w-8 shrink-0 justify-center">
                  {done ? (
                    <CheckCircle2 size={16} className="text-emerald-400" />
                  ) : active ? (
                    <Circle
                      size={17}
                      className="fill-amber-400 text-amber-400"
                    />
                  ) : (
                    <Circle size={15} className="text-slate-500" />
                  )}
                </div>

                <span className="w-12 shrink-0 rounded-md bg-white/[0.04] px-1.5 py-2 text-center font-mono text-[10px] text-slate-300">
                  {event.time}
                </span>

                <div
                  className={`min-w-0 flex-1 rounded-lg border px-3 py-2 text-xs ${
                    active
                      ? "border-emerald-400/60 bg-emerald-400/[0.08] text-white"
                      : "border-white/10 bg-white/[0.025] text-slate-300"
                  }`}
                >
                  {event.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
