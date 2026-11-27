import { motion } from "motion/react";
import {
  Activity,
  BarChart3,
  FileText,
  Map,
  Radio,
  ScanFace,
  Search,
} from "lucide-react";

const tools = [
  { label: "Map View", icon: Map, event: "map" },
  { label: "Signal Scan", icon: Radio, event: "signal" },
  { label: "OSINT Search", icon: Search, event: "osint" },
  { label: "Face Match", icon: ScanFace, event: "face" },
  { label: "Data Analysis", icon: BarChart3, event: "analysis" },
  { label: "Report Builder", icon: FileText, event: "report" },
];

export function IntelTools() {
  const launchTool = (event: string) => {
    window.dispatchEvent(
      new CustomEvent("intel-tool-launch", { detail: { tool: event } }),
    );
  };

  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-emerald-400/35 bg-[#061417]/95 shadow-[0_12px_35px_rgba(0,0,0,.35)]">
      <header className="flex items-center gap-2 border-b border-emerald-400/20 px-3 py-3">
        <Activity size={17} className="text-emerald-400" />
        <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-slate-100">
          INTEL TOOLS
        </h2>
      </header>

      <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-3">
        {tools.map((tool, index) => {
          const Icon = tool.icon;

          return (
            <motion.button
              key={tool.event}
              type="button"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              onClick={() => launchTool(tool.event)}
              className="flex min-h-[72px] min-w-0 flex-col items-center justify-center gap-2 rounded-lg border border-emerald-400/20 bg-[#091d20] p-2 text-center transition hover:border-emerald-400/50 hover:bg-emerald-400/[0.06]"
            >
              <Icon size={23} className="text-emerald-400" />
              <span className="font-['Rajdhani'] text-[10px] font-semibold text-slate-200">
                {tool.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
