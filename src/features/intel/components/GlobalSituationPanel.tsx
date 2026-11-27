import { motion } from "motion/react";
import {
  Crosshair,
  FileText,
  ShieldAlert,
  Users,
  Globe2,
  ArrowRight,
} from "lucide-react";

const stats = [
  {
    label: "ACTIVE ZONES",
    value: "03",
    icon: Crosshair,
    color: "text-cyan-400",
  },
  {
    label: "POTENTIAL THREATS",
    value: "01",
    icon: ShieldAlert,
    color: "text-red-400",
  },
  {
    label: "FRIENDLY UNITS",
    value: "06",
    icon: Users,
    color: "text-emerald-400",
  },
  {
    label: "INTEL REPORTS",
    value: "24",
    icon: FileText,
    color: "text-cyan-400",
  },
];

export function GlobalSituationPanel() {
  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-emerald-400/35 bg-[#061417]/95 shadow-[0_12px_35px_rgba(0,0,0,.35)]">
      <header className="flex items-center gap-2 border-b border-emerald-400/20 px-3 py-3">
        <ShieldAlert size={17} className="text-emerald-400" />
        <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-slate-100">
          GLOBAL SITUATION
        </h2>
        <span className="ml-auto font-mono text-[8px] text-slate-500">
          GLOBAL GRID · DEMO
        </span>
      </header>

      <div className="grid min-w-0 grid-cols-1 gap-3 p-3 sm:grid-cols-[minmax(0,1fr)_minmax(150px,.8fr)]">
        {/* RADAR GLOBE */}
        <div className="relative flex min-h-[205px] items-center justify-center overflow-hidden rounded-lg border border-emerald-400/15 bg-[#031114]">
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(16,185,129,.16),transparent_65%)]" />

          <div className="relative aspect-square w-[190px] max-w-[85%]">
            {[100, 82, 62, 42].map((size, index) => (
              <motion.div
                key={size}
                animate={{ rotate: index % 2 === 0 ? 360 : -360 }}
                transition={{
                  duration: 25 + index * 8,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute rounded-full border border-emerald-400/25"
                style={{
                  inset: `${(100 - size) / 2}%`,
                  borderStyle: index === 1 ? "dashed" : "solid",
                }}
              />
            ))}

            <div className="absolute inset-[10%] overflow-hidden rounded-full border border-cyan-300/50 bg-[radial-gradient(circle_at_35%_30%,rgba(45,212,191,.28),rgba(2,30,34,.95)_65%)] shadow-[0_0_30px_rgba(16,185,129,.25)]">
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(45,212,191,.22) 1px,transparent 1px),linear-gradient(90deg,rgba(45,212,191,.22) 1px,transparent 1px)",
                  backgroundSize: "15px 15px",
                }}
              />

              <svg viewBox="0 0 200 200" className="absolute inset-0 size-full">
                <g
                  fill="rgba(45,212,191,.16)"
                  stroke="#2dd4bf"
                  strokeWidth="1.1"
                >
                  <path d="M32 35 L51 26 66 34 72 48 64 57 74 68 68 83 55 88 48 106 34 98 28 78 18 67 22 50Z" />
                  <path d="M67 105 L83 112 91 132 84 154 74 169 66 151 59 130Z" />
                  <path d="M104 31 L123 24 139 31 151 42 146 55 132 59 128 72 112 66 105 51Z" />
                  <path d="M111 78 L132 70 152 81 165 101 153 120 144 144 127 157 113 138 105 112Z" />
                  <path d="M153 151 L169 147 179 158 170 169 155 165Z" />
                </g>
                <path
                  d="M0 100 H200 M100 0 V200"
                  stroke="#34d399"
                  strokeOpacity=".25"
                  strokeDasharray="3 5"
                />
              </svg>

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0deg, rgba(16,185,129,.25) 35deg, transparent 85deg)",
                }}
              />

              <motion.div
                animate={{ opacity: [0.35, 1, 0.35], scale: [0.8, 1.2, 0.8] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="absolute left-[68%] top-[49%] size-5 rounded-full border border-red-400 bg-red-500/20 shadow-[0_0_16px_rgba(239,68,68,.9)]"
              >
                <span className="absolute inset-1 rounded-full bg-red-400" />
              </motion.div>
            </div>

            <span className="absolute left-0 top-1/2 h-px w-full bg-emerald-400/20" />
            <span className="absolute left-1/2 top-0 h-full w-px bg-emerald-400/20" />
          </div>

          <span className="absolute bottom-2 left-3 font-mono text-[7px] tracking-widest text-emerald-500/70">
            GLOBAL POSITION GRID
          </span>
          <span className="absolute right-3 top-2 font-mono text-[7px] text-slate-500">
            3D RADAR
          </span>
        </div>

        {/* SITUATION COUNTERS */}
        <div className="flex min-w-0 flex-col gap-2">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
                className="flex min-h-[43px] items-center gap-2 rounded-lg border border-emerald-400/15 bg-[#091d20] px-2.5"
              >
                <Icon size={18} className={item.color} />
                <span className="min-w-0 flex-1 truncate font-mono text-[8px] text-slate-300">
                  {item.label}
                </span>
                <strong className={`font-['Rajdhani'] text-xl ${item.color}`}>
                  {item.value}
                </strong>
              </motion.div>
            );
          })}

          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new CustomEvent("intel-open-map"))
            }
            className="mt-auto flex min-h-[34px] items-center justify-center gap-2 rounded-md border border-emerald-400/50 bg-emerald-400/[0.07] font-mono text-[8px] font-bold tracking-wider text-emerald-300 transition hover:bg-emerald-400/15"
          >
            VIEW MAP <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </section>
  );
}
