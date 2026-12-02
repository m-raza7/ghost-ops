import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Activity,
  AlertTriangle,
  Crosshair,
  Laptop,
  Mountain,
  Radio,
  ShieldAlert,
} from "lucide-react";

const threatCategories = [
  {
    label: "TERROR",
    value: "12%",
    icon: Crosshair,
    color: "text-red-400",
    bar: "bg-red-400",
  },
  {
    label: "CYBER",
    value: "28%",
    icon: Laptop,
    color: "text-cyan-400",
    bar: "bg-cyan-400",
  },
  {
    label: "BORDER",
    value: "08%",
    icon: Mountain,
    color: "text-emerald-400",
    bar: "bg-emerald-400",
  },
];

const graphValues = [
  30, 38, 32, 45, 55, 42, 31, 38, 50, 61, 48, 37, 43, 52, 44, 35,
];

const threatLevel = 24;

export function ThreatAnalysisPanel() {
  const [clock, setClock] = useState("--:--:--");
  const [scanPosition, setScanPosition] = useState(0);

  const graphPoints = useMemo(
    () =>
      graphValues
        .map(
          (value, index) =>
            `${(index / (graphValues.length - 1)) * 320},${100 - value}`,
        )
        .join(" "),
    [],
  );

  const graphArea = `0,100 ${graphPoints} 320,100`;

  useEffect(() => {
    const updateClock = () => {
      setClock(
        new Date().toLocaleTimeString("en-GB", {
          hour12: false,
        }),
      );
    };

    updateClock();

    const interval = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setScanPosition((previous) => (previous + 1) % 100);
    }, 80);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="group relative min-w-0 overflow-hidden rounded-xl border border-emerald-400/30 bg-[#061417]/95 shadow-[0_12px_35px_rgba(0,0,0,.35)]"
    >
      {/* AMBIENT GLOW */}
      <div className="pointer-events-none absolute -right-20 -top-24 size-48 rounded-full bg-emerald-400/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

      {/* HEADER */}
      <header className="relative flex items-center gap-2 border-b border-emerald-400/20 px-3 py-3">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="grid size-8 place-items-center rounded-lg border border-emerald-400/25 bg-emerald-400/10"
        >
          <Activity size={17} className="text-emerald-400" />
        </motion.div>

        <div>
          <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-slate-100">
            THREAT ANALYSIS
          </h2>
          <p className="font-mono text-[7px] tracking-widest text-slate-500">
            GHOST INTELLIGENCE SYSTEM
          </p>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden text-right sm:block">
            <p className="font-mono text-[7px] text-slate-500">SYSTEM TIME</p>
            <p className="font-mono text-[9px] text-emerald-300">{clock}</p>
          </div>

          <span className="flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[8px] font-bold text-emerald-300">
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="size-1.5 rounded-full bg-emerald-400"
            />
            LOW
          </span>
        </div>
      </header>

      <div className="relative space-y-3 p-3">
        {/* GRAPH */}
        <div className="relative h-[125px] overflow-hidden rounded-lg border border-emerald-400/20 bg-[#031114] p-2">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(rgba(16,185,129,.25) 1px,transparent 1px),linear-gradient(90deg,rgba(16,185,129,.25) 1px,transparent 1px)",
              backgroundSize: "32px 24px",
            }}
          />

          <div className="absolute left-2 top-2 z-10 flex items-center gap-1.5">
            <Radio size={10} className="text-emerald-400" />
            <span className="font-mono text-[7px] tracking-widest text-emerald-300">
              SIGNAL MONITOR
            </span>
          </div>

          <span className="absolute right-2 top-2 z-10 font-mono text-[7px] text-slate-500">
            SAMPLE DATA
          </span>

          <svg
            viewBox="0 0 320 100"
            preserveAspectRatio="none"
            className="relative mt-4 size-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="threat-fill-animated"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#10b981" stopOpacity=".35" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>

            <motion.polygon
              points={graphArea}
              fill="url(#threat-fill-animated)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5 }}
            />

            <motion.polyline
              points={graphPoints}
              fill="none"
              stroke="#10e6b0"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
            />

            {graphValues.map((value, index) => (
              <motion.circle
                key={index}
                cx={(index / (graphValues.length - 1)) * 320}
                cy={100 - value}
                r="1.8"
                fill="#34d399"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.3 + index * 0.05 }}
              />
            ))}
          </svg>

          {/* GRAPH SCAN */}
          <motion.div
            className="pointer-events-none absolute bottom-0 top-0 z-10 w-px bg-emerald-300 shadow-[0_0_10px_#10b981]"
            animate={{ left: ["0%", "100%"] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* GRAPH SIGNAL POINT */}
          <motion.div
            className="absolute left-[60%] top-[42%] size-3 rounded-full border border-red-400 bg-red-500/30 shadow-[0_0_14px_#ef4444]"
            animate={{
              scale: [0.8, 1.3, 0.8],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        </div>

        {/* THREAT LEVEL */}
        <div className="rounded-lg border border-emerald-400/15 bg-[#091d20]/70 p-2.5">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[8px] font-bold tracking-widest text-slate-300">
              THREAT LEVEL
            </span>

            <div className="flex items-center gap-1">
              <ShieldAlert size={11} className="text-emerald-400" />
              <motion.strong
                className="font-['Rajdhani'] text-lg text-emerald-300"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {threatLevel}%
              </motion.strong>
            </div>
          </div>

          <div className="flex gap-1">
            {Array.from({ length: 10 }).map((_, index) => (
              <motion.span
                key={index}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.3,
                }}
                className={`h-2 flex-1 origin-left rounded-sm ${
                  index < 2
                    ? "bg-emerald-400 shadow-[0_0_7px_rgba(52,211,153,.4)]"
                    : "bg-slate-700/70"
                }`}
              />
            ))}
          </div>

          <div className="mt-2 flex justify-between font-mono text-[7px] text-slate-500">
            <span>MINIMAL</span>
            <span>MODERATE</span>
            <span>CRITICAL</span>
          </div>
        </div>

        {/* CATEGORY CARDS */}
        <div className="grid grid-cols-3 gap-2">
          {threatCategories.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + index * 0.12 }}
                whileHover={{
                  y: -4,
                  scale: 1.035,
                  borderColor: "rgba(52,211,153,.55)",
                }}
                className="relative flex min-w-0 flex-col items-center gap-1 overflow-hidden rounded-lg border border-emerald-400/15 bg-[#091d20] p-2"
              >
                <motion.div
                  animate={{ y: [0, -2, 0] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                >
                  <Icon size={20} className={item.color} />
                </motion.div>

                <span className="font-mono text-[7px] text-slate-400">
                  {item.label}
                </span>

                <strong className="font-['Rajdhani'] text-base text-slate-100">
                  {item.value}
                </strong>

                <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-slate-800">
                  <motion.div
                    className={`h-full rounded-full ${item.bar}`}
                    initial={{ width: 0 }}
                    animate={{ width: item.value }}
                    transition={{
                      duration: 1.1,
                      delay: 0.4 + index * 0.15,
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* FOOTER */}
        <div className="flex items-center justify-between gap-2 border-t border-emerald-400/10 pt-2">
          <p className="flex items-center gap-1.5 font-mono text-[7px] text-slate-500">
            <AlertTriangle size={10} className="shrink-0 text-amber-400" />
            SAMPLE METRICS · NOT LIVE
          </p>

          <AnimatePresence mode="wait">
            <motion.span
              key={scanPosition > 50 ? "scanning" : "monitoring"}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="font-mono text-[7px] tracking-wider text-emerald-400"
            >
              {scanPosition > 50 ? "SCANNING..." : "MONITORING"}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
