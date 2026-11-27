import { motion } from "motion/react";
import {
  Activity,
  AlertTriangle,
  Crosshair,
  Laptop,
  Mountain,
} from "lucide-react";

const threatCategories = [
  { label: "TERROR", value: "12%", icon: Crosshair, color: "text-red-400" },
  { label: "CYBER", value: "28%", icon: Laptop, color: "text-cyan-400" },
  { label: "BORDER", value: "08%", icon: Mountain, color: "text-emerald-400" },
];

const graphValues = [
  30, 38, 32, 45, 55, 42, 31, 38, 50, 61, 48, 37, 43, 52, 44, 35,
];

export function ThreatAnalysisPanel() {
  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-emerald-400/35 bg-[#061417]/95 shadow-[0_12px_35px_rgba(0,0,0,.35)]">
      <header className="flex items-center gap-2 border-b border-emerald-400/20 px-3 py-3">
        <Activity size={17} className="text-emerald-400" />
        <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-slate-100">
          THREAT ANALYSIS
        </h2>
        <span className="ml-auto rounded-full border border-red-400/40 bg-red-500 px-3 py-1 font-mono text-[8px] font-bold text-white shadow-[0_0_12px_rgba(239,68,68,.3)]">
          LOW
        </span>
      </header>

      <div className="space-y-3 p-3">
        <div className="relative h-[105px] overflow-hidden rounded-lg border border-emerald-400/20 bg-[#031114] p-2">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(rgba(16,185,129,.25) 1px,transparent 1px),linear-gradient(90deg,rgba(16,185,129,.25) 1px,transparent 1px)",
              backgroundSize: "32px 24px",
            }}
          />

          <svg
            viewBox="0 0 320 100"
            preserveAspectRatio="none"
            className="relative size-full"
          >
            <defs>
              <linearGradient id="threat-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity=".35" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon
              points={`0,100 ${graphValues.map((v, i) => `${(i / (graphValues.length - 1)) * 320},${100 - v}`).join(" ")} 320,100`}
              fill="url(#threat-fill)"
            />
            <polyline
              points={graphValues
                .map(
                  (v, i) =>
                    `${(i / (graphValues.length - 1)) * 320},${100 - v}`,
                )
                .join(" ")}
              fill="none"
              stroke="#10e6b0"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            {graphValues.map((v, i) => (
              <circle
                key={i}
                cx={(i / (graphValues.length - 1)) * 320}
                cy={100 - v}
                r="1.8"
                fill="#34d399"
              />
            ))}
          </svg>

          <motion.div
            animate={{ scale: [0.8, 1.25, 0.8], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="absolute left-[60%] top-[23%] size-3 rounded-full border border-red-400 bg-red-500/30 shadow-[0_0_14px_#ef4444]"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[8px] font-bold text-slate-300">
            THREAT LEVEL
          </span>
          <div className="flex flex-1 gap-1">
            {Array.from({ length: 10 }).map((_, index) => (
              <span
                key={index}
                className={`h-2 flex-1 rounded-sm ${
                  index < 2 ? "bg-emerald-400" : "bg-slate-700/70"
                }`}
              />
            ))}
          </div>
          <strong className="font-['Rajdhani'] text-lg text-white">24%</strong>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {threatCategories.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex min-w-0 flex-col items-center gap-1 rounded-lg border border-emerald-400/15 bg-[#091d20] p-2"
              >
                <Icon size={20} className={item.color} />
                <span className="font-mono text-[7px] text-slate-400">
                  {item.label}
                </span>
                <strong className="font-['Rajdhani'] text-base text-slate-100">
                  {item.value}
                </strong>
              </div>
            );
          })}
        </div>

        <p className="flex items-center gap-1.5 font-mono text-[7px] text-slate-500">
          <AlertTriangle size={10} className="text-amber-400" />
          SAMPLE THREAT METRICS · NOT A LIVE ASSESSMENT
        </p>
      </div>
    </section>
  );
}
