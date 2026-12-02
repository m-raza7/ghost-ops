import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import {
  Activity,
  AlertTriangle,
  Building2,
  Car,
  ChevronDown,
  ChevronUp,
  Crosshair,
  Eye,
  Fingerprint,
  ShieldAlert,
  Target,
  Users,
  Radar,
  Clock3,
} from "lucide-react";

// =========================================================
// TYPES
// =========================================================

type ThreatLevel = "HIGH" | "MEDIUM" | "LOW";

interface ReconTarget {
  id: string;
  name: string;
  category: string;
  threat: ThreatLevel;
  confidence: number;
  location: string;
  lastDetected: string;
  description: string;
}

// =========================================================
// DEMO RECON DATA
// =========================================================

const targets: ReconTarget[] = [
  {
    id: "TGT-7841",
    name: "Target Alpha",
    category: "STRUCTURE",
    threat: "HIGH",
    confidence: 94,
    location: "Sector D-5",
    lastDetected: "12:17:42",
    description:
      "Illustrative structure detection. Requires analyst verification.",
  },
  {
    id: "TGT-6630",
    name: "Target Bravo",
    category: "VEHICLE",
    threat: "MEDIUM",
    confidence: 82,
    location: "Sector D-5",
    lastDetected: "12:09:18",
    description:
      "Illustrative vehicle detection. Classification is unverified.",
  },
  {
    id: "TGT-2294",
    name: "Target Charlie",
    category: "PERSONNEL",
    threat: "LOW",
    confidence: 67,
    location: "Sector D-6",
    lastDetected: "11:58:03",
    description: "Illustrative personnel indicator. Requires manual review.",
  },
];

// =========================================================
// CONFIGURATION
// =========================================================

const threatStyles: Record<ThreatLevel, string> = {
  HIGH: "border-red-400/30 bg-red-400/10 text-red-400",
  MEDIUM: "border-amber-400/30 bg-amber-400/10 text-amber-400",
  LOW: "border-emerald-400/30 bg-emerald-400/10 text-emerald-400",
};

const categoryIcons = {
  STRUCTURE: Building2,
  VEHICLE: Car,
  PERSONNEL: Users,
};

// =========================================================
// REUSABLE STAT CARD
// =========================================================

function ReconStat({
  label,
  value,
  icon,
  color,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="min-w-0 rounded-lg border border-emerald-400/15 bg-[#061719] p-2.5 transition hover:border-emerald-400/35">
      <div className={`mb-2 ${color}`}>{icon}</div>

      <p className="font-mono text-lg font-bold text-slate-100">{value}</p>

      <p className="mt-1 truncate font-mono text-[8px] tracking-wider text-slate-500">
        {label}
      </p>
    </div>
  );
}

// =========================================================
// THREAT BADGE
// =========================================================

function ThreatBadge({ threat }: { threat: ThreatLevel }) {
  return (
    <span
      className={`inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[7px] font-bold tracking-wider ${threatStyles[threat]}`}
    >
      {threat}
    </span>
  );
}

// =========================================================
// CONFIDENCE BAR
// =========================================================

function ConfidenceBar({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="h-full rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,.45)]"
        />
      </div>

      <span className="w-8 text-right font-mono text-[8px] text-emerald-300">
        {value}%
      </span>
    </div>
  );
}

// =========================================================
// MAIN COMPONENT
// =========================================================

export function ReconAnalysis() {
  const [expandedTarget, setExpandedTarget] = useState<string | null>(
    "TGT-7841",
  );

  const [selectedFilter, setSelectedFilter] = useState<"ALL" | ThreatLevel>(
    "ALL",
  );

  const filteredTargets = targets.filter((target) => {
    return selectedFilter === "ALL" || target.threat === selectedFilter;
  });

  return (
    <section className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-emerald-400/25 bg-[#061417]/95">
      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <header className="flex items-center justify-between gap-2 border-b border-emerald-400/20 px-3 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <Activity size={15} className="shrink-0 text-emerald-400" />

          <h3 className="truncate font-['Rajdhani'] text-sm font-bold tracking-widest text-white">
            RECON ANALYSIS
          </h3>
        </div>

        <span className="flex shrink-0 items-center gap-1 rounded border border-emerald-400/25 bg-emerald-400/10 px-2 py-1 font-mono text-[7px] font-bold text-emerald-300">
          <span className="size-1.5 rounded-full bg-emerald-400" />
          DEMO DATA
        </span>
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto p-3">
        {/* ================================================= */}
        {/* OVERVIEW */}
        {/* ================================================= */}

        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[8px] font-bold tracking-widest text-slate-400">
              DETECTION OVERVIEW
            </span>

            <span className="font-mono text-[7px] text-slate-600">
              SECTOR D-5
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <ReconStat
              label="STRUCTURES"
              value="04"
              icon={<Building2 size={15} />}
              color="text-emerald-400"
            />

            <ReconStat
              label="VEHICLES"
              value="02"
              icon={<Car size={15} />}
              color="text-cyan-400"
            />

            <ReconStat
              label="PERSONNEL"
              value="--"
              icon={<Users size={15} />}
              color="text-amber-400"
            />
          </div>
        </div>

        {/* ================================================= */}
        {/* THREAT OVERVIEW */}
        {/* ================================================= */}

        <div className="rounded-lg border border-emerald-400/15 bg-[#031114] p-3">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldAlert size={14} className="text-amber-400" />

              <span className="font-mono text-[9px] font-bold tracking-wider text-slate-200">
                THREAT ASSESSMENT
              </span>
            </div>

            <ThreatBadge threat="MEDIUM" />
          </div>

          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="font-mono text-2xl font-bold text-white">42%</p>

              <p className="mt-1 font-mono text-[7px] tracking-wider text-slate-500">
                ILLUSTRATIVE INDEX
              </p>
            </div>

            <div className="flex h-10 flex-1 items-end justify-end gap-1">
              {[25, 40, 35, 65, 48, 72, 42, 58, 35, 50].map((height, index) => (
                <motion.div
                  key={index}
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.04,
                  }}
                  className="w-full max-w-3 rounded-t-sm bg-emerald-400/70"
                />
              ))}
            </div>
          </div>

          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "42%" }}
              transition={{ duration: 0.8 }}
              className="h-full rounded-full bg-amber-400"
            />
          </div>

          <p className="mt-2 flex items-center gap-1 font-mono text-[7px] text-slate-500">
            <AlertTriangle size={10} className="text-amber-400" />
            DEMONSTRATION ASSESSMENT — NOT A VERIFIED THREAT
          </p>
        </div>

        {/* ================================================= */}
        {/* TARGET FILTERS */}
        {/* ================================================= */}

        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Target size={13} className="text-emerald-400" />

              <span className="font-mono text-[9px] font-bold tracking-wider text-slate-200">
                TARGET WATCHLIST
              </span>
            </div>

            <span className="font-mono text-[7px] text-slate-500">
              {filteredTargets.length} RECORDS
            </span>
          </div>

          <div className="mb-2 flex flex-wrap gap-1">
            {(["ALL", "HIGH", "MEDIUM", "LOW"] as const).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                className={`rounded border px-2 py-1 font-mono text-[7px] font-bold transition ${
                  selectedFilter === filter
                    ? "border-emerald-400/50 bg-emerald-400/15 text-emerald-300"
                    : "border-white/10 text-slate-500 hover:border-emerald-400/30"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* TARGET LIST */}
          <div className="space-y-2">
            <AnimatePresence mode="popLayout">
              {filteredTargets.map((target) => {
                const Icon =
                  categoryIcons[target.category as keyof typeof categoryIcons];

                const isExpanded = expandedTarget === target.id;

                return (
                  <motion.div
                    layout
                    key={target.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden rounded-lg border border-emerald-400/15 bg-[#031114] transition hover:border-emerald-400/35"
                  >
                    {/* TARGET HEADER */}
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedTarget(isExpanded ? null : target.id)
                      }
                      aria-expanded={isExpanded}
                      className="flex w-full items-center gap-2 p-2.5 text-left"
                    >
                      <div className="grid size-8 shrink-0 place-items-center rounded-md border border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
                        <Icon size={15} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate font-mono text-[9px] font-bold text-slate-200">
                          {target.id}
                        </p>

                        <p className="mt-0.5 truncate font-mono text-[7px] text-slate-500">
                          {target.name} · {target.category}
                        </p>
                      </div>

                      <ThreatBadge threat={target.threat} />

                      {isExpanded ? (
                        <ChevronUp
                          size={13}
                          className="shrink-0 text-slate-500"
                        />
                      ) : (
                        <ChevronDown
                          size={13}
                          className="shrink-0 text-slate-500"
                        />
                      )}
                    </button>

                    {/* EXPANDED TARGET DETAILS */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-3 border-t border-emerald-400/10 px-3 py-3">
                            <div>
                              <div className="mb-1 flex items-center justify-between">
                                <span className="font-mono text-[7px] text-slate-500">
                                  DETECTION CONFIDENCE
                                </span>

                                <span className="font-mono text-[8px] font-bold text-emerald-300">
                                  {target.confidence}%
                                </span>
                              </div>

                              <ConfidenceBar value={target.confidence} />
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <p className="font-mono text-[7px] text-slate-500">
                                  LOCATION
                                </p>

                                <p className="mt-1 font-mono text-[8px] text-slate-300">
                                  {target.location}
                                </p>
                              </div>

                              <div>
                                <p className="font-mono text-[7px] text-slate-500">
                                  LAST DETECTED
                                </p>

                                <p className="mt-1 flex items-center gap-1 font-mono text-[8px] text-slate-300">
                                  <Clock3 size={10} />
                                  {target.lastDetected}
                                </p>
                              </div>
                            </div>

                            <p className="text-[9px] leading-relaxed text-slate-400">
                              {target.description}
                            </p>

                            <div className="flex items-center gap-1.5 border-t border-white/5 pt-2 font-mono text-[7px] text-amber-300">
                              <Fingerprint size={11} />
                              ANALYST VERIFICATION REQUIRED
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {filteredTargets.length === 0 && (
              <div className="rounded-lg border border-white/10 bg-[#031114] p-4 text-center">
                <Eye size={20} className="mx-auto mb-2 text-slate-600" />

                <p className="font-mono text-[8px] text-slate-500">
                  NO MATCHING RECORDS
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ================================================= */}
      {/* FOOTER */}
      {/* ================================================= */}

      <footer className="flex items-center justify-between gap-2 border-t border-emerald-400/15 bg-[#031114]/70 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <Radar size={11} className="text-emerald-400" />

          <span className="font-mono text-[7px] tracking-wider text-slate-400">
            RECON MODULE
          </span>
        </div>

        <span className="font-mono text-[7px] text-amber-400">
          SIMULATED DATA
        </span>
      </footer>
    </section>
  );
}

export default ReconAnalysis;
