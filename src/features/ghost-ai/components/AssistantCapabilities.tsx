import {
  Activity,
  AppWindow,
  BrainCircuit,
  Check,
  Database,
  Mic,
  Volume2,
} from "lucide-react";

import { motion } from "motion/react";

const capabilities = [
  { label: "Voice Recognition (Vosk)", status: "READY", icon: Mic },
  { label: "Command Processing", status: "READY", icon: BrainCircuit },
  { label: "Application Control", status: "LOCAL", icon: AppWindow },
  { label: "Local Search & Files", status: "READY", icon: Database },
  { label: "Text-to-Speech", status: "READY", icon: Volume2 },
  { label: "Offline Operation", status: "ENABLED", icon: Activity },
];

export function AssistantCapabilities() {
  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-emerald-400/30 bg-[#061417]/95 shadow-[0_12px_35px_rgba(0,0,0,.3)]">
      <header className="flex items-center gap-2 border-b border-emerald-400/15 px-3 py-3">
        <BrainCircuit size={17} className="text-emerald-400" />
        <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-slate-100">
          AI CAPABILITIES
        </h2>
      </header>

      <div className="space-y-1 p-3">
        {capabilities.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.06 }}
              className="flex items-center gap-2 border-b border-white/[0.045] py-1.5 last:border-0"
            >
              <Icon size={12} className="shrink-0 text-emerald-400" />

              <span className="min-w-0 flex-1 truncate text-[10px] text-slate-300">
                {item.label}
              </span>

              <span className="flex shrink-0 items-center gap-1 rounded border border-emerald-400/20 bg-emerald-400/[0.07] px-1.5 py-1 font-mono text-[7px] font-bold text-emerald-300">
                <Check size={9} />
                {item.status}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="border-t border-white/[0.06] px-3 py-2">
        <p className="font-mono text-[8px] tracking-wider text-slate-500">
          CAPABILITY DISPLAY · CONNECTED STATUS REQUIRES BACKEND
        </p>
      </div>
    </section>
  );
}
