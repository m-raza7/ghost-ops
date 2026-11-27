import { useState } from "react";
import { motion } from "motion/react";
import { Radio, Filter, Clock3 } from "lucide-react";

const feedItems = [
  {
    id: "01",
    title: "Movement detected at Sector D-5",
    description: "2 vehicles, non-hostile.",
    time: "12:17",
    type: "MOVEMENT",
    level: "normal",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400&q=75",
  },
  {
    id: "02",
    title: "New satellite scan processed",
    description: "High-resolution imagery available.",
    time: "12:09",
    type: "SATELLITE",
    level: "warning",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=75",
  },
  {
    id: "03",
    title: "Comms activity spike",
    description: "Increased traffic in remote zone.",
    time: "12:03",
    type: "COMMS",
    level: "danger",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&q=75",
  },
  {
    id: "04",
    title: "Patrol unit check-in",
    description: "All units safe. No threats.",
    time: "11:58",
    type: "UNIT",
    level: "normal",
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&q=75",
  },
];

export function LiveIntelFeed() {
  const [filter, setFilter] = useState("ALL");

  const visibleItems = feedItems.filter(
    (item) => filter === "ALL" || item.type === filter,
  );

  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-emerald-400/35 bg-[#061417]/95 shadow-[0_12px_35px_rgba(0,0,0,.35)]">
      <header className="flex items-center gap-2 border-b border-emerald-400/20 px-3 py-3">
        <Radio size={17} className="text-emerald-400" />
        <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-slate-100">
          LIVE INTEL FEED
        </h2>
        <label className="relative ml-auto flex items-center">
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            aria-label="Filter intelligence feed"
            className="appearance-none rounded-md border border-white/10 bg-[#0b1a1e] py-1 pl-2 pr-6 font-mono text-[8px] text-slate-300 outline-none focus:border-emerald-400/50"
          >
            <option value="ALL">ALL</option>
            <option value="MOVEMENT">MOVEMENT</option>
            <option value="SATELLITE">SATELLITE</option>
            <option value="COMMS">COMMS</option>
            <option value="UNIT">UNIT</option>
          </select>
          <Filter
            size={10}
            className="pointer-events-none absolute right-2 text-slate-500"
          />
        </label>
      </header>

      <div className="space-y-1.5 p-3">
        {visibleItems.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            className="flex min-w-0 items-center gap-2 rounded-lg border border-emerald-400/15 bg-[#091d20] p-1.5"
          >
            <img
              src={item.image}
              alt=""
              className="h-12 w-[76px] shrink-0 rounded-md border border-white/10 object-cover"
            />

            <div className="min-w-0 flex-1">
              <div className="flex items-start gap-1.5">
                <span
                  className={`mt-1 size-1.5 shrink-0 rounded-full ${
                    item.level === "danger"
                      ? "bg-red-500"
                      : item.level === "warning"
                        ? "bg-amber-400"
                        : "bg-emerald-400"
                  }`}
                />
                <p className="truncate text-[10px] font-semibold text-slate-200">
                  {item.title}
                </p>
              </div>
              <p className="mt-1 truncate pl-3 text-[8px] text-slate-400">
                {item.description}
              </p>
            </div>

            <span className="shrink-0 font-mono text-[8px] text-slate-400">
              {item.time}
            </span>
          </motion.article>
        ))}

        {visibleItems.length === 0 && (
          <p className="py-8 text-center font-mono text-[9px] text-slate-500">
            NO EVENTS IN THIS CATEGORY
          </p>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.06] px-3 py-2">
        <span className="flex items-center gap-1.5 font-mono text-[7px] text-slate-500">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
          SAMPLE FEED
        </span>
        <span className="flex items-center gap-1 font-mono text-[7px] text-slate-500">
          <Clock3 size={9} />4 EVENTS
        </span>
      </div>
    </section>
  );
}
