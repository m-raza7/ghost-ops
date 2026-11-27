import { useEffect, useState } from "react";

import { Cpu, Gauge, HardDrive, Zap } from "lucide-react";

import { motion } from "motion/react";

function ResourceGauge({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: number;
  icon: typeof Cpu;
}) {
  const circumference = 2 * Math.PI * 27;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-1">
      <div className="relative size-[76px]">
        <svg viewBox="0 0 64 64" className="size-full -rotate-90">
          <circle
            cx="32"
            cy="32"
            r="27"
            fill="none"
            stroke="rgba(148,163,184,.13)"
            strokeWidth="4"
          />
          <motion.circle
            cx="32"
            cy="32"
            r="27"
            fill="none"
            stroke="#10b981"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.8 }}
            style={{
              filter: "drop-shadow(0 0 4px rgba(16,185,129,.6))",
            }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-['Rajdhani'] text-xl font-bold text-white">
            {value}%
          </span>
          <Icon size={11} className="text-emerald-400" />
        </div>
      </div>

      <span className="font-mono text-[8px] tracking-widest text-slate-400">
        {label}
      </span>
    </div>
  );
}

export function AssistantRuntimePanel() {
  const [metrics, setMetrics] = useState({
    cpu: 24,
    ram: 48,
    ai: 100,
  });

  const [graph, setGraph] = useState<number[]>(
    Array.from({ length: 32 }, (_, index) => 12 + ((index * 13) % 24)),
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setGraph((previous) => [
        ...previous.slice(1),
        8 + Math.floor(Math.random() * 30),
      ]);
    }, 700);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-emerald-400/30 bg-[#061417]/95 shadow-[0_12px_35px_rgba(0,0,0,.3)]">
      <header className="flex items-center gap-2 border-b border-emerald-400/15 px-3 py-3">
        <Gauge size={17} className="text-emerald-400" />
        <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-slate-100">
          SYSTEM RESOURCES
        </h2>
      </header>

      <div className="p-3">
        <div className="flex items-center justify-between gap-2">
          <ResourceGauge label="CPU" value={metrics.cpu} icon={Cpu} />
          <ResourceGauge label="RAM" value={metrics.ram} icon={HardDrive} />
          <ResourceGauge label="AI" value={metrics.ai} icon={Zap} />
        </div>

        <div className="mt-4 flex h-12 items-end gap-[3px] overflow-hidden border-y border-emerald-400/10 py-1">
          {graph.map((height, index) => (
            <motion.span
              key={index}
              layout
              className="min-w-[2px] flex-1 rounded-t-sm bg-emerald-400/70"
              animate={{ height: `${height}%` }}
              transition={{ duration: 0.35 }}
            />
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[8px] text-slate-400">
            Model: Ghost-Lite (Local)
          </span>
          <span className="font-mono text-[8px] text-slate-400">
            Runtime: UI DEMO
          </span>
        </div>
      </div>
    </section>
  );
}
