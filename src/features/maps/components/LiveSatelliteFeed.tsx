import { Activity, Maximize, Satellite } from "lucide-react";
import { motion } from "motion/react";

export function LiveSatelliteFeed() {
  return (
    <section className="overflow-hidden rounded-xl border border-emerald-400/40 bg-[#071719]/95 p-2.5">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-['Rajdhani'] text-sm font-bold tracking-wider">
          <Satellite size={17} className="text-emerald-400" />
          LIVE SATELLITE FEED
        </h2>
        <span className="flex items-center gap-1 rounded bg-red-500/15 px-2 py-1 font-mono text-[8px] font-bold text-red-400">
          <span className="size-1.5 animate-pulse rounded-full bg-red-400" />
          LIVE
        </span>
      </div>

      <div className="relative h-28 overflow-hidden rounded-lg border border-emerald-400/20 bg-[#0b2528]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-75"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-emerald-950/20" />
        <div className="absolute left-[35%] top-[20%] size-12 border border-emerald-300/70" />
        <div className="absolute left-[48%] top-[35%] size-8 border border-emerald-300/70" />
        <motion.div
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute left-1/2 top-1/2 size-2 rounded-full bg-red-400 shadow-[0_0_12px_#f87171]"
        />
        <button
          type="button"
          aria-label="Expand satellite preview"
          className="absolute bottom-2 right-2 rounded border border-emerald-300/40 bg-black/60 p-1 text-white"
        >
          <Maximize size={13} />
        </button>
      </div>

      <div className="mt-2 flex justify-between font-mono text-[8px] text-slate-400">
        <span>SAT-04</span>
        <span>RES: 0.3 m</span>
        <span className="flex items-center gap-1 text-emerald-400">
          <Activity size={11} /> 12:19:32
        </span>
      </div>
    </section>
  );
}
