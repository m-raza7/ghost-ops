import { useState } from "react";
import { motion } from "motion/react";
import { Crosshair, UserRound, ShieldAlert } from "lucide-react";

const initialTargets = [
  { id: "TGT-7841", priority: "HIGH", description: "Movement in Sector D-5" },
  { id: "TGT-6630", priority: "MEDIUM", description: "Comms link active" },
  { id: "TGT-2294", priority: "LOW", description: "No activity (Monitoring)" },
];

export function TargetWatchlist() {
  const [selected, setSelected] = useState<string | null>(null);

  const priorityClass = (priority: string) => {
    if (priority === "HIGH") return "border-red-400/30 bg-red-500 text-white";
    if (priority === "MEDIUM")
      return "border-amber-400/30 bg-amber-500 text-[#171006]";
    return "border-emerald-400/30 bg-emerald-500/20 text-emerald-300";
  };

  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-emerald-400/35 bg-[#061417]/95 shadow-[0_12px_35px_rgba(0,0,0,.35)]">
      <header className="flex items-center gap-2 border-b border-emerald-400/20 px-3 py-3">
        <Crosshair size={17} className="text-emerald-400" />
        <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-slate-100">
          TARGET WATCHLIST
        </h2>
      </header>

      <div className="space-y-2 p-3">
        {initialTargets.map((target, index) => (
          <motion.button
            key={target.id}
            type="button"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 }}
            onClick={() =>
              setSelected((current) =>
                current === target.id ? null : target.id,
              )
            }
            className={`flex w-full min-w-0 items-center gap-2 rounded-lg border p-2 text-left transition ${
              selected === target.id
                ? "border-emerald-400/50 bg-emerald-400/[0.08]"
                : "border-emerald-400/15 bg-[#091d20] hover:border-emerald-400/35"
            }`}
          >
            <div className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-md border border-white/10 bg-gradient-to-br from-slate-700 to-[#071417]">
              <UserRound size={22} className="text-slate-400" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full border px-2 py-0.5 font-mono text-[7px] font-bold ${priorityClass(target.priority)}`}
                >
                  {target.priority}
                </span>
                <span className="font-mono text-[9px] font-bold text-slate-200">
                  {target.id}
                </span>
              </div>
              <p className="mt-1 truncate text-[8px] text-slate-400">
                {target.description}
              </p>
            </div>

            <Crosshair size={16} className="shrink-0 text-slate-400" />
          </motion.button>
        ))}

        {selected && (
          <div className="flex items-center gap-2 rounded-md border border-amber-400/20 bg-amber-400/[0.05] p-2">
            <ShieldAlert size={13} className="shrink-0 text-amber-400" />
            <p className="text-[8px] text-slate-300">
              Selected {selected}. Target details are sample interface data.
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={() =>
            window.dispatchEvent(new CustomEvent("intel-manage-watchlist"))
          }
          className="mt-1 flex w-full items-center justify-center rounded-md border border-emerald-400/50 bg-emerald-400/[0.06] py-2 font-mono text-[8px] font-bold tracking-wider text-emerald-300 transition hover:bg-emerald-400/15"
        >
          MANAGE WATCHLIST →
        </button>
      </div>
    </section>
  );
}
