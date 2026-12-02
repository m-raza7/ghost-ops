import { useState } from "react";
import { motion } from "motion/react";

import {
  Activity,
  Crosshair,
  Eye,
  Layers,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  Radar,
  RotateCcw,
  Scan,
  Signal,
} from "lucide-react";

import { ReconAnalysis } from "./ReconAnalysis";
import { ReconControls, type ReconMode } from "./ReconControls";
import { useIntelFullscreen } from "../hooks/useIntelFullscreen";

// =========================================================
// TYPES
// =========================================================

type ReconImageMode = "VISUAL" | "THERMAL" | "SIGINT";

interface ReconViewportProps {
  mode: ReconImageMode;
  zoom: number;
  overlayEnabled: boolean;
  scanEnabled: boolean;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
}

// =========================================================
// RECON IMAGE CONFIGURATION
// =========================================================

const RECON_IMAGE =
  "https://images.unsplash.com/photo-1511497584788-876760111969?w=1600&q=85";

// =========================================================
// REUSABLE STATUS
// =========================================================

function StatusItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <span className="font-mono text-[7px] tracking-wider text-slate-500">
        {label}
      </span>

      <span className="truncate font-mono text-[9px] font-bold text-emerald-300">
        {value}
      </span>
    </div>
  );
}

// =========================================================
// RECON VIEWPORT
// =========================================================

function ReconViewport({
  mode,
  zoom,
  overlayEnabled,
  scanEnabled,
  isFullscreen,
  onToggleFullscreen,
  onZoomIn,
  onZoomOut,
  onResetZoom,
}: ReconViewportProps) {
  const imageFilter =
    mode === "VISUAL"
      ? "grayscale brightness-[0.75] contrast-125"
      : mode === "THERMAL"
        ? "sepia saturate-[2.5] hue-rotate-[-25deg] contrast-125"
        : "grayscale contrast-150 brightness-75";

  return (
    <div
      className={`relative min-w-0 overflow-hidden rounded-lg border border-emerald-400/25 bg-[#031114] ${
        isFullscreen
          ? "h-[45vh] min-h-[280px] sm:h-[55vh] lg:h-[65vh]"
          : "h-[280px] sm:h-[360px] lg:h-[410px]"
      }`}
    >
      {/* RECON IMAGE */}
      <motion.div
        animate={{ scale: zoom }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0"
      >
        <img
          src={RECON_IMAGE}
          alt="Illustrative reconnaissance terrain imagery"
          className={`size-full object-cover ${imageFilter}`}
        />

        <div className="absolute inset-0 bg-emerald-950/30 mix-blend-multiply" />

        {/* SCAN GRID */}
        {overlayEnabled && (
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(rgba(52,211,153,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,.25) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
        )}

        {/* TARGET MARKER ONE */}
        {overlayEnabled && (
          <div className="absolute left-[25%] top-[30%] size-20 border border-emerald-400/90 sm:size-24">
            <div className="absolute -top-4 left-0 whitespace-nowrap font-mono text-[7px] font-bold text-emerald-300">
              TGT-7841
            </div>

            <div className="absolute -left-px -top-px size-3 border-l-2 border-t-2 border-emerald-300" />

            <div className="absolute -right-px -top-px size-3 border-r-2 border-t-2 border-emerald-300" />

            <div className="absolute -bottom-px -left-px size-3 border-b-2 border-l-2 border-emerald-300" />

            <div className="absolute -bottom-px -right-px size-3 border-b-2 border-r-2 border-emerald-300" />

            <span className="absolute -bottom-4 left-0 whitespace-nowrap font-mono text-[6px] text-emerald-200">
              STRUCTURE
            </span>
          </div>
        )}

        {/* TARGET MARKER TWO */}
        {overlayEnabled && (
          <div className="absolute left-[65%] top-[58%] size-12 border border-amber-400/90">
            <div className="absolute -top-4 left-0 whitespace-nowrap font-mono text-[7px] text-amber-300">
              TGT-6630
            </div>

            <div className="absolute -left-px -top-px size-2 border-l border-t border-amber-300" />

            <div className="absolute -right-px -top-px size-2 border-r border-t border-amber-300" />

            <div className="absolute -bottom-px -left-px size-2 border-b border-l border-amber-300" />

            <div className="absolute -bottom-px -right-px size-2 border-b border-r border-amber-300" />
          </div>
        )}
      </motion.div>

      {/* SCAN LINE */}
      {scanEnabled && (
        <motion.div
          animate={{ y: ["0%", "100%"] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "linear",
          }}
          className="pointer-events-none absolute left-0 right-0 top-0 z-10 h-px bg-emerald-300/80 shadow-[0_0_15px_#34d399]"
        />
      )}

      {/* CENTER CROSSHAIR */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="relative grid size-24 place-items-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0 rounded-full border border-emerald-300/40 border-dashed"
          />

          <div className="absolute inset-[25%] border border-emerald-300/50" />

          <Crosshair
            size={28}
            className="text-emerald-300 drop-shadow-[0_0_8px_#34d399]"
          />
        </div>
      </div>

      {/* VIEWPORT CORNERS */}
      <div className="pointer-events-none absolute inset-3">
        <div className="absolute left-0 top-0 size-5 border-l border-t border-emerald-300" />
        <div className="absolute right-0 top-0 size-5 border-r border-t border-emerald-300" />
        <div className="absolute bottom-0 left-0 size-5 border-b border-l border-emerald-300" />
        <div className="absolute bottom-0 right-0 size-5 border-b border-r border-emerald-300" />
      </div>

      {/* TOP LEFT STATUS */}
      <div className="absolute left-2 top-2 flex flex-wrap items-center gap-2 rounded border border-emerald-400/30 bg-[#031114]/90 px-2 py-1.5">
        <Radar size={12} className="text-emerald-400" />

        <span className="font-mono text-[8px] font-bold tracking-wider text-white">
          RECON-04
        </span>

        <span className="size-1.5 rounded-full bg-emerald-400" />

        <span className="font-mono text-[7px] text-emerald-300">DEMO</span>
      </div>

      {/* TOP RIGHT COORDINATES */}
      <div className="absolute right-2 top-2 rounded border border-emerald-400/25 bg-[#031114]/90 px-2 py-1.5 font-mono text-[7px] leading-relaxed text-emerald-200">
        LAT 19.9975° N
        <br />
        LON 73.7898° E
        <br />
        SECTOR D-5
      </div>

      {/* ZOOM CONTROLS */}
      <div className="absolute right-2 top-1/2 flex -translate-y-1/2 flex-col gap-1">
        <button
          type="button"
          onClick={onZoomIn}
          aria-label="Zoom in"
          className="grid size-8 place-items-center rounded-md border border-emerald-400/30 bg-[#031114]/90 text-white transition hover:bg-emerald-400/20"
        >
          <Plus size={14} />
        </button>

        <button
          type="button"
          onClick={onZoomOut}
          aria-label="Zoom out"
          className="grid size-8 place-items-center rounded-md border border-emerald-400/30 bg-[#031114]/90 text-white transition hover:bg-emerald-400/20"
        >
          <Minus size={14} />
        </button>

        <button
          type="button"
          onClick={onResetZoom}
          aria-label="Reset zoom"
          className="grid size-8 place-items-center rounded-md border border-emerald-400/30 bg-[#031114]/90 text-white transition hover:bg-emerald-400/20"
        >
          <RotateCcw size={13} />
        </button>
      </div>

      {/* BOTTOM LEFT CONTROLS */}
      <div className="absolute bottom-2 left-2 z-20 flex items-center gap-2">
        {/* FULLSCREEN BUTTON */}
        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          title={isFullscreen ? "Exit fullscreen (Esc)" : "Enter fullscreen"}
          className="grid size-9 place-items-center rounded-md border border-emerald-400/30 bg-[#031114]/95 text-emerald-300 shadow-lg transition-all duration-200 hover:border-emerald-400 hover:bg-emerald-400/15 hover:shadow-[0_0_15px_rgba(52,211,153,0.25)]"
        >
          {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
        </button>

        <div className="rounded border border-emerald-400/25 bg-[#031114]/90 px-2 py-1.5 font-mono text-[7px] text-emerald-200">
          SENSOR: {mode}
        </div>

        <div className="rounded border border-emerald-400/25 bg-[#031114]/90 px-2 py-1.5 font-mono text-[7px] text-emerald-200">
          ZOOM: {zoom.toFixed(1)}x
        </div>
      </div>

      {/* BOTTOM RIGHT STATUS */}
      <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded border border-emerald-400/25 bg-[#031114]/90 px-2 py-1.5">
        <Signal size={10} className="text-emerald-400" />

        <span className="font-mono text-[7px] text-emerald-300">
          SIMULATED FEED
        </span>
      </div>
    </div>
  );
}

// =========================================================
// MAIN RECON VIEW
// =========================================================

export function ReconView() {
  const [mode, setMode] = useState<ReconImageMode>("VISUAL");
  const [zoom, setZoom] = useState(1);
  const [overlayEnabled, setOverlayEnabled] = useState(true);
  const [scanEnabled, setScanEnabled] = useState(true);

  // SHARED FULLSCREEN HOOK
  const { containerRef, isFullscreen, toggleFullscreen } = useIntelFullscreen();

  const changeMode = (nextMode: ReconMode) => {
    setMode(nextMode);
  };

  return (
    <section
      ref={containerRef}
      className={`min-w-0 space-y-3 bg-[#050b0d] ${
        isFullscreen ? "min-h-screen w-full overflow-y-auto p-3 sm:p-5" : ""
      }`}
    >
      {/* HEADER */}
      <header className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-400/25 bg-[#061417]/95 px-3 py-3">
        <div className="flex items-center gap-2">
          <Scan size={17} className="text-emerald-400" />

          <div>
            <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-white">
              SATELLITE RECONNAISSANCE
            </h2>

            <p className="font-mono text-[7px] tracking-widest text-slate-500">
              INTELLIGENCE IMAGING SYSTEM
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded border border-emerald-400/25 bg-emerald-400/10 px-2 py-1 font-mono text-[7px] font-bold text-emerald-300">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            LOCAL DEMO
          </span>

          {/* HEADER FULLSCREEN BUTTON */}
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={
              isFullscreen
                ? "Exit reconnaissance fullscreen"
                : "Enter reconnaissance fullscreen"
            }
            title={isFullscreen ? "Exit fullscreen (Esc)" : "Enter fullscreen"}
            className="grid size-8 place-items-center rounded-md border border-emerald-400/25 bg-emerald-400/[0.05] text-emerald-300 transition hover:bg-emerald-400/15"
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>
      </header>

      {/* MAIN RECON CONTENT */}
      <div
        className={`grid min-w-0 grid-cols-1 gap-3 ${
          isFullscreen
            ? "lg:grid-cols-[minmax(0,1fr)_340px]"
            : "lg:grid-cols-[minmax(0,1fr)_320px]"
        }`}
      >
        {/* LEFT SIDE */}
        <div className="min-w-0 space-y-3">
          {/* RECON IMAGE VIEWPORT */}
          <div className="overflow-hidden rounded-xl border border-emerald-400/25 bg-[#061417]/95 p-2">
            <div className="mb-2 flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                <Eye size={13} className="text-emerald-400" />

                <span className="font-mono text-[8px] font-bold tracking-widest text-slate-300">
                  IMAGING VIEWPORT
                </span>
              </div>

              <span className="font-mono text-[7px] text-slate-500">
                SOURCE: ILLUSTRATIVE IMAGE
              </span>
            </div>

            <ReconViewport
              mode={mode}
              zoom={zoom}
              overlayEnabled={overlayEnabled}
              scanEnabled={scanEnabled}
              isFullscreen={isFullscreen}
              onToggleFullscreen={toggleFullscreen}
              onZoomIn={() => setZoom((value) => Math.min(2, value + 0.1))}
              onZoomOut={() => setZoom((value) => Math.max(1, value - 0.1))}
              onResetZoom={() => setZoom(1)}
            />

            {/* VIEWPORT FOOTER */}
            <div className="mt-2 grid grid-cols-3 gap-2 border-t border-white/5 pt-2">
              <StatusItem label="IMAGE MODE" value={mode} />

              <StatusItem
                label="OVERLAY"
                value={overlayEnabled ? "ENABLED" : "DISABLED"}
              />

              <StatusItem
                label="SCAN"
                value={scanEnabled ? "ACTIVE" : "PAUSED"}
              />
            </div>
          </div>

          {/* RECON CONTROLS */}
          <ReconControls
            activeMode={mode}
            onModeChange={changeMode}
            onOverlayChange={setOverlayEnabled}
            onScanChange={setScanEnabled}
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="min-w-0">
          <ReconAnalysis />
        </div>
      </div>

      {/* FOOTER */}
      <footer className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-400/15 bg-[#031114]/80 px-3 py-2">
        <div className="flex items-center gap-2">
          <Activity size={11} className="text-emerald-400" />

          <span className="font-mono text-[7px] tracking-widest text-slate-500">
            GHOST INTELLIGENCE SYSTEM
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Layers size={11} className="text-emerald-400" />

          <span className="font-mono text-[7px] text-slate-500">
            RECON MODULE · SIMULATION
          </span>
        </div>
      </footer>
    </section>
  );
}

export default ReconView;
