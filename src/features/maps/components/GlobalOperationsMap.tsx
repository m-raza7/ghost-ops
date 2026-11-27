import { motion } from "motion/react";
import { Globe2, Crosshair } from "lucide-react";

const sectors = [
  { name: "SECTOR D-5", status: "ACTIVE", color: "text-emerald-400" },
  { name: "SECTOR A-2", status: "STANDBY", color: "text-slate-400" },
  { name: "SECTOR F-7", status: "ALERT", color: "text-red-400" },
  { name: "SECTOR C-3", status: "SCAN", color: "text-amber-400" },
];

export function GlobalOperationsMap() {
  return (
    <section className="rounded-xl border border-emerald-400/40 bg-[#071719]/95 p-2.5">
      <h2 className="mb-2 flex items-center gap-2 font-['Rajdhani'] text-sm font-bold tracking-wider">
        <Globe2 size={17} className="text-emerald-400" />
        GLOBAL OPERATIONS MAP
      </h2>

      <div className="grid grid-cols-[1.1fr_1fr] items-center gap-2 rounded-lg border border-white/10 bg-black/20 p-2">
        <div className="relative mx-auto grid aspect-square w-full max-w-[210px] place-items-center overflow-hidden rounded-full border border-emerald-400/50 bg-[radial-gradient(circle_at_40%_35%,#176f61,#082b2c_58%,#041316_75%)] shadow-[0_0_30px_rgba(16,185,129,.2)]">
          <div className="absolute inset-3 rounded-full border border-emerald-300/30" />
          <div className="absolute inset-8 rounded-full border border-emerald-300/25" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_49.5%,rgba(52,211,153,.2)_50%,transparent_50.5%),linear-gradient(transparent_49.5%,rgba(52,211,153,.2)_50%,transparent_50.5%)]" />
          <Globe2
            size="72%"
            strokeWidth={0.55}
            className="relative text-emerald-300/80"
          />
          <motion.span
            animate={{ scale: [1, 1.8, 1], opacity: [1, 0.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute left-[67%] top-[40%] size-3 rounded-full border border-red-300 bg-red-500 shadow-[0_0_15px_#ef4444]"
          />
          <span className="absolute left-[30%] top-[60%] size-2 rounded-full bg-amber-300 shadow-[0_0_10px_#fbbf24]" />
          <span className="absolute left-[48%] top-[28%] size-2 rounded-full bg-emerald-300 shadow-[0_0_10px_#34d399]" />
        </div>

        <div className="space-y-2">
          {sectors.map((sector) => (
            <div
              key={sector.name}
              className="flex items-center justify-between gap-1 rounded-md border border-white/10 bg-[#0b2022] px-2 py-2"
            >
              <span className="flex items-center gap-1 text-[8px] text-slate-300">
                <Crosshair size={11} />
                {sector.name}
              </span>
              <span className={`text-[8px] font-bold ${sector.color}`}>
                {sector.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
