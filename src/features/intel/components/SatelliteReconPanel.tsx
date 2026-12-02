import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import {
  RadioTower,
  Crosshair,
  Maximize,
  Minus,
  Plus,
  Scan,
  Plane,
  Satellite,
  Eye,
  Activity,
  Battery,
  Navigation,
  Signal,
  Layers,
  Camera,
  Target,
  RotateCcw,
  Thermometer,
  Radio,
  Radar,
  Map,
  CircleDot,
} from "lucide-react";

// =========================================================
// TYPES
// =========================================================

type ReconMode = "SATELLITE" | "DRONE" | "RECON";

type ReconType = "VISUAL" | "THERMAL" | "SIGINT";

// =========================================================
// CONFIGURATION
// =========================================================

const modes: ReconMode[] = ["SATELLITE", "DRONE", "RECON"];

const reconTypes: ReconType[] = ["VISUAL", "THERMAL", "SIGINT"];

const modeImages = {
  SATELLITE:
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=85",

  DRONE:
    "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&q=85",

  RECON:
    "https://images.unsplash.com/photo-1511497584788-876760111969?w=1600&q=85",
};

// =========================================================
// REUSABLE COMPONENTS
// =========================================================

function StatusIndicator({
  label,
  color = "emerald",
}: {
  label: string;
  color?: "emerald" | "red" | "amber";
}) {
  const colors = {
    emerald: "bg-emerald-400 shadow-[0_0_8px_#34d399]",
    red: "bg-red-400 shadow-[0_0_8px_#f87171]",
    amber: "bg-amber-400 shadow-[0_0_8px_#fbbf24]",
  };

  return (
    <div className="flex items-center gap-1.5">
      <span className={`size-1.5 rounded-full ${colors[color]}`} />
      <span className="font-mono text-[8px] font-bold tracking-wider text-slate-300">
        {label}
      </span>
    </div>
  );
}

function TelemetryItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] py-2 last:border-0">
      <div className="flex items-center gap-2 text-slate-400">
        {icon}
        <span className="font-mono text-[8px] tracking-wider">{label}</span>
      </div>

      <span className="font-mono text-[10px] font-bold text-emerald-300">
        {value}
      </span>
    </div>
  );
}

// =========================================================
// MAIN COMPONENT
// =========================================================

export function SatelliteReconPanel() {
  const [mode, setMode] = useState<ReconMode>("SATELLITE");
  const [zoom, setZoom] = useState(1);
  const [reconType, setReconType] = useState<ReconType>("VISUAL");
  const [layersEnabled, setLayersEnabled] = useState(true);
  const [cameraActive, setCameraActive] = useState(true);

  const handleModeChange = (nextMode: ReconMode) => {
    setMode(nextMode);
    setZoom(1);
  };

  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-emerald-400/35 bg-[#061417]/95 shadow-[0_12px_35px_rgba(0,0,0,.35)]">
      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <header className="flex flex-wrap items-center gap-2 border-b border-emerald-400/20 px-3 py-3">
        <RadioTower size={17} className="shrink-0 text-emerald-400" />

        <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-slate-100">
          SATELLITE & RECON
        </h2>

        <div className="ml-auto flex flex-wrap gap-1">
          {modes.map((item) => {
            const active = mode === item;

            return (
              <button
                key={item}
                type="button"
                onClick={() => handleModeChange(item)}
                className={`rounded-md border px-2 py-1.5 font-mono text-[7px] font-bold tracking-wider transition sm:px-3 ${
                  active
                    ? "border-emerald-400 bg-emerald-400/15 text-emerald-300 shadow-[0_0_12px_rgba(52,211,153,.12)]"
                    : "border-white/10 text-slate-400 hover:border-emerald-400/40 hover:text-emerald-300"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </header>

      {/* ================================================= */}
      {/* MODE CONTENT */}
      {/* ================================================= */}

      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
          className="p-3"
        >
          {/* ================================================= */}
          {/* SATELLITE MODE */}
          {/* ================================================= */}

          {mode === "SATELLITE" && (
            <div className="relative">
              <div className="relative h-[210px] overflow-hidden rounded-lg border border-emerald-400/25 bg-[#061719] sm:h-[230px]">
                <motion.img
                  src={modeImages.SATELLITE}
                  alt="Illustrative satellite terrain view"
                  animate={{ scale: zoom }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 size-full object-cover opacity-70"
                />

                <div className="absolute inset-0 bg-[#062b2c]/40 mix-blend-color" />

                {layersEnabled && (
                  <div
                    className="absolute inset-0 opacity-40"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(45,212,191,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(45,212,191,.2) 1px,transparent 1px)",
                      backgroundSize: "28px 28px",
                    }}
                  />
                )}

                {/* RADAR SCAN */}
                <motion.div
                  animate={{ y: ["-10%", "110%"] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute left-0 right-0 h-px bg-emerald-300/80 shadow-[0_0_12px_#34d399]"
                />

                {/* TARGET SCANNER */}
                <div className="absolute left-1/2 top-1/2 size-24 -translate-x-1/2 -translate-y-1/2 sm:size-28">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 12,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 rounded-full border border-emerald-300/60 border-dashed"
                  />

                  <div className="absolute inset-[22%] border border-emerald-300/80" />

                  <div className="absolute left-1/2 top-0 h-full w-px bg-emerald-300/80" />

                  <div className="absolute left-0 top-1/2 h-px w-full bg-emerald-300/80" />

                  <Crosshair
                    size={27}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-200 drop-shadow-[0_0_8px_#34d399]"
                  />
                </div>

                {/* TOP STATUS */}
                <div className="absolute left-2 top-2 flex items-center gap-2 rounded border border-emerald-400/30 bg-[#031114]/85 px-2 py-1">
                  <Satellite size={11} className="text-emerald-400" />
                  <span className="font-mono text-[8px] font-bold text-emerald-200">
                    SAT-04
                  </span>
                  <StatusIndicator label="DEMO" />
                </div>

                {/* COORDINATES */}
                <div className="absolute right-2 top-2 rounded border border-emerald-400/30 bg-[#031114]/85 px-2 py-1 font-mono text-[7px] leading-relaxed text-emerald-200">
                  LAT 19.1267° N
                  <br />
                  LON 72.8475° E
                  <br />
                  ALT 705 KM
                </div>

                {/* MAP CONTROLS */}
                <div className="absolute right-2 top-1/2 flex -translate-y-1/2 flex-col gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      setZoom((value) => Math.min(1.8, value + 0.1))
                    }
                    aria-label="Zoom in"
                    className="grid size-7 place-items-center rounded-md border border-emerald-400/30 bg-[#031114]/85 text-white hover:bg-emerald-400/20"
                  >
                    <Plus size={14} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setZoom((value) => Math.max(1, value - 0.1))}
                    aria-label="Zoom out"
                    className="grid size-7 place-items-center rounded-md border border-emerald-400/30 bg-[#031114]/85 text-white hover:bg-emerald-400/20"
                  >
                    <Minus size={14} />
                  </button>
                </div>

                {/* BOTTOM CONTROLS */}
                <div className="absolute bottom-2 left-2 flex gap-1">
                  <button
                    type="button"
                    onClick={() => setLayersEnabled((value) => !value)}
                    aria-label="Toggle map layers"
                    className={`grid size-7 place-items-center rounded-md border ${
                      layersEnabled
                        ? "border-emerald-400/60 bg-emerald-400/20 text-emerald-300"
                        : "border-white/20 bg-[#031114]/85 text-slate-400"
                    }`}
                  >
                    <Layers size={13} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    aria-label="Reset satellite zoom"
                    className="grid size-7 place-items-center rounded-md border border-emerald-400/30 bg-[#031114]/85 text-emerald-200"
                  >
                    <RotateCcw size={13} />
                  </button>
                </div>

                <div className="absolute bottom-2 right-2 rounded border border-emerald-400/25 bg-[#031114]/85 px-2 py-1 font-mono text-[7px] text-emerald-200">
                  RES: HIGH | ZOOM: {zoom.toFixed(1)}x
                </div>
              </div>

              <div className="mt-2 grid grid-cols-3 gap-2">
                <TelemetryItem
                  icon={<Satellite size={12} />}
                  label="SATELLITE"
                  value="SAT-04"
                />

                <TelemetryItem
                  icon={<Signal size={12} />}
                  label="SIGNAL"
                  value="STRONG"
                />

                <TelemetryItem
                  icon={<Scan size={12} />}
                  label="IMAGERY"
                  value="DEMO"
                />
              </div>
            </div>
          )}

          {/* ================================================= */}
          {/* DRONE MODE */}
          {/* ================================================= */}

          {mode === "DRONE" && (
            <div className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_116px]">
              {/* DRONE CAMERA */}
              <div className="relative h-[250px] min-w-0 overflow-hidden rounded-lg border border-emerald-400/25 bg-[#061719]">
                <motion.img
                  src={modeImages.DRONE}
                  alt="Illustrative aerial drone camera view"
                  animate={{ scale: zoom }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 size-full object-cover"
                />

                <div className="absolute inset-0 bg-emerald-950/25 mix-blend-multiply" />

                {/* SCAN GRID */}
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(45,212,191,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(45,212,191,.2) 1px,transparent 1px)",
                    backgroundSize: "35px 35px",
                  }}
                />

                {/* DRONE STATUS */}
                <div className="absolute left-2 top-2 flex items-center gap-2 rounded border border-emerald-400/30 bg-[#031114]/90 px-2 py-1">
                  <Plane size={11} className="text-emerald-400" />
                  <span className="font-mono text-[8px] font-bold text-white">
                    ALPHA-DRN-01
                  </span>
                  <StatusIndicator label="SIMULATION" />
                </div>

                {/* TELEMETRY */}
                <div className="absolute left-2 top-12 w-[100px] rounded border border-emerald-400/25 bg-[#031114]/85 p-2">
                  <TelemetryItem
                    icon={<Navigation size={10} />}
                    label="ALT"
                    value="2500 m"
                  />

                  <TelemetryItem
                    icon={<Activity size={10} />}
                    label="SPD"
                    value="72 km/h"
                  />

                  <TelemetryItem
                    icon={<Crosshair size={10} />}
                    label="HDG"
                    value="132°"
                  />

                  <TelemetryItem
                    icon={<Battery size={10} />}
                    label="BATT"
                    value="87%"
                  />
                </div>

                {/* CENTER CAMERA RETICLE */}
                <div className="absolute left-1/2 top-1/2 size-28 -translate-x-1/2 -translate-y-1/2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 15,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 rounded-full border border-emerald-300/50 border-dashed"
                  />

                  <div className="absolute inset-[25%] border border-emerald-300/80" />

                  <Crosshair
                    size={28}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-300"
                  />
                </div>

                {/* CORNER MARKERS */}
                <div className="pointer-events-none absolute inset-3">
                  <div className="absolute left-0 top-0 size-5 border-l-2 border-t-2 border-emerald-400" />
                  <div className="absolute right-0 top-0 size-5 border-r-2 border-t-2 border-emerald-400" />
                  <div className="absolute bottom-0 left-0 size-5 border-b-2 border-l-2 border-emerald-400" />
                  <div className="absolute bottom-0 right-0 size-5 border-b-2 border-r-2 border-emerald-400" />
                </div>

                {/* CAMERA CONTROLS */}
                <div className="absolute bottom-2 left-2 flex gap-1">
                  <button
                    type="button"
                    onClick={() => setCameraActive((value) => !value)}
                    aria-label="Toggle camera status"
                    className={`grid size-8 place-items-center rounded-md border ${
                      cameraActive
                        ? "border-emerald-400/60 bg-emerald-400/20 text-emerald-300"
                        : "border-red-400/50 bg-red-400/20 text-red-300"
                    }`}
                  >
                    <Camera size={14} />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setZoom((value) => Math.min(1.8, value + 0.1))
                    }
                    aria-label="Zoom in"
                    className="grid size-8 place-items-center rounded-md border border-emerald-400/30 bg-[#031114]/90 text-white"
                  >
                    <Plus size={14} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    aria-label="Reset drone camera zoom"
                    className="grid size-8 place-items-center rounded-md border border-emerald-400/30 bg-[#031114]/90 text-white"
                  >
                    <RotateCcw size={13} />
                  </button>
                </div>

                <div className="absolute bottom-2 right-2 rounded border border-emerald-400/25 bg-[#031114]/85 px-2 py-1 font-mono text-[7px] text-emerald-200">
                  CAM: {cameraActive ? "ACTIVE" : "OFFLINE"}
                </div>
              </div>

              {/* DRONE SIDE PANEL */}
              <div className="flex min-w-0 flex-row gap-2 sm:flex-col">
                <div className="relative min-h-[110px] flex-1 overflow-hidden rounded-lg border border-emerald-400/20 bg-[#031114]">
                  <img
                    src={modeImages.RECON}
                    alt="Secondary drone camera preview"
                    className="size-full object-cover opacity-60 grayscale"
                  />

                  <div className="absolute inset-0 bg-emerald-950/30" />

                  <div className="absolute left-2 top-2 rounded bg-[#031114]/85 px-1.5 py-1 font-mono text-[7px] text-emerald-300">
                    AUX CAM
                  </div>

                  <Crosshair
                    size={20}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-300"
                  />
                </div>

                <div className="flex min-h-[110px] flex-1 flex-col items-center justify-center rounded-lg border border-emerald-400/20 bg-[#031114] p-2">
                  <div className="relative grid size-16 place-items-center rounded-full border border-emerald-400/40">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute inset-1 rounded-full border border-dashed border-emerald-400/50"
                    />

                    <Plane size={25} className="text-emerald-300" />
                  </div>

                  <span className="mt-2 font-mono text-[7px] font-bold tracking-widest text-emerald-300">
                    UAV STATUS
                  </span>

                  <StatusIndicator label="SIMULATED" />
                </div>
              </div>
            </div>
          )}

          {/* ================================================= */}
          {/* RECON MODE */}
          {/* ================================================= */}

          {mode === "RECON" && (
            <div className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_145px]">
              {/* RECON CAMERA */}
              <div className="relative h-[250px] min-w-0 overflow-hidden rounded-lg border border-emerald-400/25 bg-[#061719]">
                <motion.img
                  src={modeImages.RECON}
                  alt="Illustrative reconnaissance terrain image"
                  animate={{ scale: zoom }}
                  transition={{ duration: 0.3 }}
                  className={`absolute inset-0 size-full object-cover ${
                    reconType === "VISUAL"
                      ? "grayscale brightness-75 contrast-125"
                      : reconType === "THERMAL"
                        ? "sepia hue-rotate-[-35deg] saturate-200"
                        : "grayscale contrast-150"
                  }`}
                />

                <div className="absolute inset-0 bg-emerald-950/25 mix-blend-multiply" />

                {/* RECON HEADER */}
                <div className="absolute left-2 top-2 flex items-center gap-2 rounded border border-emerald-400/30 bg-[#031114]/90 px-2 py-1">
                  <Scan size={11} className="text-emerald-400" />
                  <span className="font-mono text-[8px] font-bold text-white">
                    SECTOR D-5
                  </span>
                  <StatusIndicator label="DEMO" />
                </div>

                {/* TARGET DETECTION */}
                <div className="absolute left-[30%] top-[30%] size-24 border border-emerald-400/80 shadow-[0_0_12px_rgba(52,211,153,.15)]">
                  <div className="absolute -top-4 left-0 font-mono text-[7px] text-emerald-300">
                    TGT-7841
                  </div>

                  <div className="absolute -left-px -top-px size-3 border-l-2 border-t-2 border-emerald-300" />

                  <div className="absolute -right-px -top-px size-3 border-r-2 border-t-2 border-emerald-300" />

                  <div className="absolute -bottom-px -left-px size-3 border-b-2 border-l-2 border-emerald-300" />

                  <div className="absolute -bottom-px -right-px size-3 border-b-2 border-r-2 border-emerald-300" />
                </div>

                <div className="absolute left-[65%] top-[60%] size-12 border border-amber-400/80">
                  <div className="absolute -top-3 left-0 font-mono text-[6px] text-amber-300">
                    TGT-6630
                  </div>
                </div>

                {/* RECON CROSSHAIR */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="size-28 rounded-full border border-emerald-300/20 border-dashed" />
                </div>

                {/* RECON CONTROLS */}
                <div className="absolute bottom-2 left-2 flex gap-1">
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    aria-label="Reset reconnaissance zoom"
                    className="grid size-8 place-items-center rounded-md border border-emerald-400/30 bg-[#031114]/90 text-emerald-300"
                  >
                    <Maximize size={14} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setLayersEnabled((value) => !value)}
                    aria-label="Toggle reconnaissance overlay"
                    className="grid size-8 place-items-center rounded-md border border-emerald-400/30 bg-[#031114]/90 text-emerald-300"
                  >
                    <Layers size={14} />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setZoom((value) => Math.min(1.8, value + 0.1))
                    }
                    aria-label="Zoom reconnaissance image"
                    className="grid size-8 place-items-center rounded-md border border-emerald-400/30 bg-[#031114]/90 text-emerald-300"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <div className="absolute bottom-2 right-2 rounded border border-emerald-400/25 bg-[#031114]/90 px-2 py-1 font-mono text-[7px] text-emerald-200">
                  {reconType} | {zoom.toFixed(1)}x
                </div>

                {layersEnabled && (
                  <div
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(45,212,191,.25) 1px,transparent 1px),linear-gradient(90deg,rgba(45,212,191,.25) 1px,transparent 1px)",
                      backgroundSize: "25px 25px",
                    }}
                  />
                )}
              </div>

              {/* RECON ANALYSIS PANEL */}
              <div className="flex min-w-0 flex-col gap-2">
                <div className="rounded-lg border border-emerald-400/20 bg-[#031114] p-2">
                  <div className="mb-2 flex items-center gap-1.5">
                    <Activity size={12} className="text-emerald-400" />
                    <span className="font-mono text-[8px] font-bold tracking-wider text-white">
                      RECON ANALYSIS
                    </span>
                  </div>

                  <TelemetryItem
                    icon={<Layers size={11} />}
                    label="STRUCTURES"
                    value="04"
                  />

                  <TelemetryItem
                    icon={<Target size={11} />}
                    label="VEHICLES"
                    value="02"
                  />

                  <TelemetryItem
                    icon={<Eye size={11} />}
                    label="PERSONNEL"
                    value="--"
                  />

                  <TelemetryItem
                    icon={<Activity size={11} />}
                    label="THREAT"
                    value="MEDIUM"
                  />
                </div>

                <div className="rounded-lg border border-emerald-400/20 bg-[#031114] p-2">
                  <div className="mb-2 flex items-center gap-1.5">
                    <Radar size={12} className="text-emerald-400" />
                    <span className="font-mono text-[8px] font-bold tracking-wider text-white">
                      RECON TYPE
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-1">
                    {reconTypes.map((type) => {
                      const active = reconType === type;

                      const Icon =
                        type === "VISUAL"
                          ? Eye
                          : type === "THERMAL"
                            ? Thermometer
                            : Radio;

                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setReconType(type)}
                          className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-md border px-1 py-2 transition ${
                            active
                              ? "border-emerald-400 bg-emerald-400/15 text-emerald-300 shadow-[0_0_12px_rgba(52,211,153,.12)]"
                              : "border-white/10 text-slate-400 hover:border-emerald-400/40"
                          }`}
                        >
                          <Icon size={15} />
                          <span className="font-mono text-[6px] font-bold">
                            {type}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-1 items-center justify-between rounded-lg border border-emerald-400/20 bg-[#031114] px-2 py-2">
                  <div>
                    <span className="font-mono text-[7px] text-slate-500">
                      DETECTION STATUS
                    </span>

                    <div className="mt-1">
                      <StatusIndicator label="SIMULATED" />
                    </div>
                  </div>

                  <CircleDot size={19} className="text-emerald-400" />
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* ================================================= */}
      {/* FOOTER STATUS */}
      {/* ================================================= */}

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-emerald-400/15 bg-[#031114]/60 px-3 py-2">
        <div className="flex items-center gap-2">
          <StatusIndicator label="LOCAL DEMO INTERFACE" />

          <span className="font-mono text-[7px] text-slate-600">|</span>

          <span className="font-mono text-[7px] text-slate-400">
            {mode} SYSTEM
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[7px] text-slate-500">
            GHOST RECON
          </span>

          <Signal size={12} className="text-emerald-400" />
        </div>
      </footer>
    </section>
  );
}
