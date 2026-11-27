import { motion } from "motion/react";
import {
  Activity,
  Clock3,
  Database,
  RadioTower,
  ShieldCheck,
  Zap,
} from "lucide-react";

import { GlobalSituationPanel } from "./components/GlobalSituationPanel";
import { ThreatAnalysisPanel } from "./components/ThreatAnalysisPanel";
import { LiveIntelFeed } from "./components/LiveIntelFeed";
import { SatelliteReconPanel } from "./components/SatelliteReconPanel";
import { IntelReportsPanel } from "./components/IntelReportsPanel";
import { TargetWatchlist } from "./components/TargetWatchlist";
import { IntelTools } from "./components/IntelTools";

export function IntelCenterPage() {
  return (
    <main className="relative isolate min-h-full overflow-hidden bg-[#061014] text-slate-100">
      {/* TACTICAL BACKGROUND */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(180deg, rgba(2,12,15,.95) 0%, rgba(3,16,19,.88) 45%, rgba(2,10,13,.7) 100%),
            url("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1800&q=85")
          `,
          backgroundSize: "cover",
          backgroundPosition: "center bottom",
          backgroundAttachment: "fixed",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(52,211,153,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(52,211,153,.35) 1px,transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1900px] flex-col gap-3 p-3 sm:gap-4 sm:p-4 xl:p-5">
        {/* INTEL HEADER */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative min-h-[130px] overflow-hidden rounded-xl border border-emerald-400/35 bg-[#07191b]/95 shadow-[0_15px_45px_rgba(0,0,0,.4)] sm:min-h-[145px]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_45%,rgba(16,185,129,.16),transparent_45%)]" />

          <div
            className="absolute inset-y-0 right-0 hidden w-[48%] bg-cover bg-center opacity-55 lg:block"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1000&q=85')",
              maskImage: "linear-gradient(to left, black, transparent)",
            }}
          />

          <div className="absolute left-0 top-0 h-full w-[3px] bg-emerald-400 shadow-[0_0_18px_#10b981]" />

          <div className="relative p-4 sm:px-6 sm:py-4">
            <div className="mb-1 flex items-center gap-2">
              <ShieldCheck size={13} className="text-emerald-400" />
              <span className="font-mono text-[8px] font-bold tracking-[2px] text-emerald-400">
                TACTICAL INTELLIGENCE CENTER
              </span>
              <span className="h-px w-7 bg-emerald-400/30" />
              <span className="font-mono text-[7px] text-slate-500">
                GHOST INTEL v2.8
              </span>
            </div>

            <h1 className="font-['Rajdhani'] text-4xl font-bold leading-none tracking-[2px] text-white sm:text-5xl">
              INTEL <span className="text-emerald-400">CENTER</span>
            </h1>

            <p className="mt-2 max-w-2xl text-[10px] text-slate-300 sm:text-xs">
              Real-time intelligence, threat analysis, reconnaissance data, and
              mission reports.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.08] pt-2">
              <HeaderMeta label="INTEL LEVEL" value="OPERATIONAL" />
              <HeaderMeta label="SOURCES" value="12 ACTIVE" green />
              <HeaderMeta label="THREAT INDEX" value="LOW" green />
              <HeaderMeta label="LAST SYNC" value="12:19:32" />
            </div>
          </div>
        </motion.section>

        {/* GLOBAL SITUATION + THREAT ANALYSIS */}
        <div className="grid min-w-0 grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1.45fr)_minmax(310px,1fr)]">
          <GlobalSituationPanel />
          <ThreatAnalysisPanel />
        </div>

        {/* LIVE FEED + SATELLITE RECON */}
        <div className="grid min-w-0 grid-cols-1 gap-3 xl:grid-cols-[minmax(0,.92fr)_minmax(0,1.08fr)]">
          <LiveIntelFeed />
          <SatelliteReconPanel />
        </div>

        {/* REPORTS + WATCHLIST + TOOLS */}
        <div className="grid min-w-0 grid-cols-1 items-start gap-3 lg:grid-cols-2 2xl:grid-cols-3">
          <IntelReportsPanel />
          <TargetWatchlist />
          <IntelTools />
        </div>

        {/* FOOTER STATUS */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-2">
          <span className="flex items-center gap-1.5 font-mono text-[8px] tracking-wider text-slate-500">
            <RadioTower size={11} className="text-emerald-400" />
            INTEL CENTER · LOCAL INTERFACE
          </span>

          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1.5 font-mono text-[8px] text-slate-500">
              <Database size={10} />
              DEMO DATA
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[8px] text-slate-500">
              <Activity size={10} />
              INTERFACE READY
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[8px] text-slate-500">
              <Clock3 size={10} />
              LOCAL SESSION
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}

function HeaderMeta({
  label,
  value,
  green = false,
}: {
  label: string;
  value: string;
  green?: boolean;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="font-mono text-[7px] text-slate-500">{label}:</span>
      <span
        className={`font-mono text-[7px] font-bold ${
          green ? "text-emerald-400" : "text-slate-300"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
