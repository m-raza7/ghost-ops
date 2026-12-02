import { useState } from "react";
import { motion } from "motion/react";

import {
  Activity,
  Antenna,
  ArrowDown,
  ArrowUp,
  Crosshair,
  Eye,
  Layers,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  Radio,
  RotateCcw,
  Satellite,
  Scan,
  Signal,
  Target,
  Waves,
  type LucideIcon,
} from "lucide-react";

import { useIntelFullscreen } from "../hooks/useIntelFullscreen";

// ======================================================
// TYPES
// ======================================================

type LayerKey = "GRID" | "TARGETS" | "TERRAIN" | "SCAN";

interface SatelliteLayer {
  id: LayerKey;
  label: string;
  description: string;
}

// ======================================================
// CONFIGURATION
// ======================================================

const SATELLITE_IMAGE =
  "https://images.unsplash.com/photo-1511497584788-876760111969?w=1800&q=90";

const layers: SatelliteLayer[] = [
  {
    id: "GRID",
    label: "Coordinate Grid",
    description: "Display coordinate grid",
  },
  {
    id: "TARGETS",
    label: "Target Markers",
    description: "Display illustrative markers",
  },
  {
    id: "TERRAIN",
    label: "Terrain Analysis",
    description: "Display terrain overlay",
  },
  {
    id: "SCAN",
    label: "Scan Animation",
    description: "Animate image scan",
  },
];

// ======================================================
// SMALL COMPONENTS
// ======================================================

function PanelHeading({
  icon: Icon,
  title,
  status,
}: {
  icon: LucideIcon;
  title: string;
  status?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-emerald-400/15 px-3 py-3">
      <div className="flex items-center gap-2">
        <Icon size={14} className="text-emerald-400" />

        <h3 className="font-mono text-[9px] font-bold tracking-[1.5px] text-slate-200">
          {title}
        </h3>
      </div>

      {status && (
        <span className="font-mono text-[7px] text-emerald-400">{status}</span>
      )}
    </div>
  );
}

function Metric({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
}) {
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-md border border-white/5 bg-white/[0.025] p-2">
      <div className="grid size-7 shrink-0 place-items-center rounded bg-emerald-400/10">
        <Icon size={13} className="text-emerald-400" />
      </div>

      <div className="min-w-0">
        <p className="font-mono text-[7px] tracking-wider text-slate-500">
          {label}
        </p>

        <p className="truncate font-mono text-[10px] font-bold text-slate-200">
          {value}
        </p>
      </div>
    </div>
  );
}

// ======================================================
// SATELLITE VIEWPORT
// ======================================================

function SatelliteViewport({
  zoom,
  enabledLayers,
  onZoomIn,
  onZoomOut,
  onReset,
}: {
  zoom: number;
  enabledLayers: LayerKey[];
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
}) {
  const hasLayer = (layer: LayerKey) => enabledLayers.includes(layer);

  return (
    <div className="relative h-[300px] overflow-hidden rounded-lg border border-emerald-400/25 bg-[#02090c] sm:h-[420px] lg:h-[500px]">
      {/* IMAGE */}
      <motion.div
        animate={{ scale: zoom }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src={SATELLITE_IMAGE}
          alt="Illustrative terrain image for satellite view"
          className="size-full object-cover grayscale brightness-[0.65] contrast-125"
        />

        <div className="absolute inset-0 bg-[#06201b]/35 mix-blend-multiply" />

        {/* TERRAIN LAYER */}
        {hasLayer("TERRAIN") && (
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/15 via-transparent to-amber-500/10" />
        )}

        {/* GRID LAYER */}
        {hasLayer("GRID") && (
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(rgba(52,211,153,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,.35) 1px, transparent 1px)",
              backgroundSize: "50px 50px",
            }}
          />
        )}

        {/* TARGET MARKERS */}
        {hasLayer("TARGETS") && (
          <>
            <div className="absolute left-[25%] top-[28%]">
              <div className="relative grid size-12 place-items-center rounded-full border border-emerald-400/80">
                <div className="size-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />

                <div className="absolute -top-5 left-0 whitespace-nowrap font-mono text-[7px] text-emerald-300">
                  AREA-01
                </div>

                <div className="absolute -left-2 top-1/2 h-px w-16 bg-emerald-400/60" />
                <div className="absolute left-1/2 -top-2 h-16 w-px bg-emerald-400/60" />
              </div>
            </div>

            <div className="absolute left-[67%] top-[62%]">
              <div className="relative grid size-10 place-items-center rounded-full border border-amber-400/80">
                <Target size={14} className="text-amber-400" />

                <div className="absolute -top-5 left-0 whitespace-nowrap font-mono text-[7px] text-amber-300">
                  AREA-02
                </div>
              </div>
            </div>
          </>
        )}
      </motion.div>

      {/* SCAN ANIMATION */}
      {hasLayer("SCAN") && (
        <motion.div
          animate={{ y: ["0%", "500px"] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "linear",
          }}
          className="pointer-events-none absolute left-0 right-0 top-0 z-10 h-px bg-emerald-300 shadow-[0_0_15px_#34d399]"
        />
      )}

      {/* VIEWPORT CORNERS */}
      <div className="pointer-events-none absolute inset-3">
        <div className="absolute left-0 top-0 size-5 border-l border-t border-emerald-300" />
        <div className="absolute right-0 top-0 size-5 border-r border-t border-emerald-300" />
        <div className="absolute bottom-0 left-0 size-5 border-b border-l border-emerald-300" />
        <div className="absolute bottom-0 right-0 size-5 border-b border-r border-emerald-300" />
      </div>

      {/* CENTER CROSSHAIR */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="grid size-24 place-items-center rounded-full border border-emerald-300/35 border-dashed"
        >
          <Crosshair size={24} className="text-emerald-300" />
        </motion.div>
      </div>

      {/* TOP LEFT */}
      <div className="absolute left-3 top-3 flex items-center gap-2 rounded border border-emerald-400/25 bg-[#031114]/90 px-2 py-1.5">
        <Satellite size={12} className="text-emerald-400" />

        <span className="font-mono text-[8px] font-bold text-white">
          SAT-RECON-01
        </span>

        <span className="rounded bg-emerald-400/10 px-1.5 py-0.5 font-mono text-[7px] text-emerald-300">
          DEMO
        </span>
      </div>

      {/* TOP RIGHT */}
      <div className="absolute right-3 top-3 rounded border border-emerald-400/25 bg-[#031114]/90 px-2 py-1.5 font-mono text-[7px] leading-relaxed text-emerald-200">
        19.9975° N
        <br />
        73.7898° E
        <br />
        SECTOR D-5
      </div>

      {/* ZOOM CONTROLS */}
      <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col gap-1">
        <button
          type="button"
          onClick={onZoomIn}
          aria-label="Zoom in"
          className="grid size-8 place-items-center rounded border border-emerald-400/30 bg-[#031114]/90 text-emerald-300 hover:bg-emerald-400/15"
        >
          <Plus size={14} />
        </button>

        <button
          type="button"
          onClick={onZoomOut}
          aria-label="Zoom out"
          className="grid size-8 place-items-center rounded border border-emerald-400/30 bg-[#031114]/90 text-emerald-300 hover:bg-emerald-400/15"
        >
          <Minus size={14} />
        </button>

        <button
          type="button"
          onClick={onReset}
          aria-label="Reset zoom"
          className="grid size-8 place-items-center rounded border border-emerald-400/30 bg-[#031114]/90 text-emerald-300 hover:bg-emerald-400/15"
        >
          <RotateCcw size={12} />
        </button>
      </div>

      {/* BOTTOM STATUS */}
      <div className="absolute bottom-3 left-3 flex flex-wrap items-center gap-2">
        <span className="rounded border border-emerald-400/25 bg-[#031114]/90 px-2 py-1 font-mono text-[7px] text-emerald-300">
          ZOOM {zoom.toFixed(1)}X
        </span>

        <span className="rounded border border-emerald-400/25 bg-[#031114]/90 px-2 py-1 font-mono text-[7px] text-emerald-300">
          GRID {hasLayer("GRID") ? "ON" : "OFF"}
        </span>
      </div>

      <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded border border-emerald-400/25 bg-[#031114]/90 px-2 py-1">
        <Signal size={10} className="text-emerald-400" />

        <span className="font-mono text-[7px] text-emerald-300">
          SIMULATED IMAGERY
        </span>
      </div>
    </div>
  );
}

// ======================================================
// LAYER PANEL
// ======================================================

function LayerPanel({
  enabledLayers,
  onToggle,
}: {
  enabledLayers: LayerKey[];
  onToggle: (layer: LayerKey) => void;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-emerald-400/20 bg-[#071417]">
      <PanelHeading
        icon={Layers}
        title="IMAGERY LAYERS"
        status={`${enabledLayers.length} ACTIVE`}
      />

      <div className="space-y-1 p-2">
        {layers.map((layer) => {
          const active = enabledLayers.includes(layer.id);

          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => onToggle(layer.id)}
              aria-pressed={active}
              className={`flex w-full items-center justify-between gap-3 rounded-md border px-3 py-2 text-left transition ${
                active
                  ? "border-emerald-400/25 bg-emerald-400/[0.07]"
                  : "border-transparent bg-white/[0.02] hover:bg-white/[0.05]"
              }`}
            >
              <div className="min-w-0">
                <p
                  className={`font-mono text-[8px] font-bold ${
                    active ? "text-emerald-300" : "text-slate-400"
                  }`}
                >
                  {layer.label}
                </p>

                <p className="mt-1 font-mono text-[7px] text-slate-600">
                  {layer.description}
                </p>
              </div>

              <span
                className={`relative h-4 w-7 shrink-0 rounded-full transition ${
                  active ? "bg-emerald-500/60" : "bg-slate-700"
                }`}
              >
                <span
                  className={`absolute top-0.5 size-3 rounded-full bg-white transition-all ${
                    active ? "left-3.5" : "left-0.5"
                  }`}
                />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ======================================================
// SATELLITE STATUS PANEL
// ======================================================

function SatelliteStatus() {
  return (
    <div className="overflow-hidden rounded-lg border border-emerald-400/20 bg-[#071417]">
      <PanelHeading
        icon={Antenna}
        title="SATELLITE TELEMETRY"
        status="DEMO DATA"
      />

      <div className="grid grid-cols-2 gap-2 p-2">
        <Metric label="SATELLITE ID" value="SAT-01" icon={Satellite} />

        <Metric label="ORBIT STATUS" value="SIMULATED" icon={Activity} />

        <Metric label="SIGNAL LEVEL" value="94%" icon={Signal} />

        <Metric label="IMAGE QUALITY" value="HIGH" icon={Eye} />

        <Metric label="SCAN STATUS" value="ACTIVE" icon={Scan} />

        <Metric label="DATA CHANNEL" value="LOCAL DEMO" icon={Radio} />
      </div>
    </div>
  );
}

// ======================================================
// MAIN SATELLITE VIEW
// ======================================================

export function SatelliteView() {
  const [zoom, setZoom] = useState(1);

  const [enabledLayers, setEnabledLayers] = useState<LayerKey[]>([
    "GRID",
    "TARGETS",
    "SCAN",
  ]);

  const { containerRef, isFullscreen, toggleFullscreen } = useIntelFullscreen();

  const toggleLayer = (layer: LayerKey) => {
    setEnabledLayers((current) =>
      current.includes(layer)
        ? current.filter((item) => item !== layer)
        : [...current, layer],
    );
  };

  return (
    <section
      ref={containerRef}
      className={`min-w-0 space-y-3 bg-[#050b0d] ${
        isFullscreen ? "min-h-screen w-full overflow-y-auto p-3 sm:p-5" : ""
      }`}
    >
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-400/20 bg-[#071417] px-3 py-3">
        <div className="flex items-center gap-2">
          <Satellite size={18} className="text-emerald-400" />

          <div>
            <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-white">
              SATELLITE IMAGERY
            </h2>

            <p className="font-mono text-[7px] tracking-widest text-slate-500">
              GHOST INTELLIGENCE / IMAGING SYSTEM
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded border border-emerald-400/20 bg-emerald-400/[0.06] px-2 py-1 font-mono text-[7px] text-emerald-300">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            LOCAL SIMULATION
          </span>

          {/* RESET VIEW */}
          <button
            type="button"
            onClick={() => setZoom(1)}
            aria-label="Reset satellite view"
            title="Reset view"
            className="grid size-8 place-items-center rounded border border-emerald-400/20 text-emerald-300 transition hover:bg-emerald-400/10"
          >
            <RotateCcw size={13} />
          </button>

          {/* FULLSCREEN */}
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            title={isFullscreen ? "Exit fullscreen (Esc)" : "Enter fullscreen"}
            className="grid size-8 place-items-center rounded border border-emerald-400/30 bg-emerald-400/[0.06] text-emerald-300 transition hover:bg-emerald-400/15"
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="grid min-w-0 grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1fr)_290px]">
        {/* LEFT: IMAGE */}
        <div className="min-w-0 space-y-3">
          <div className="overflow-hidden rounded-lg border border-emerald-400/20 bg-[#071417] p-2">
            <div className="mb-2 flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <Scan size={12} className="text-emerald-400" />

                <span className="font-mono text-[8px] font-bold tracking-widest text-slate-300">
                  SATELLITE VIEWPORT
                </span>
              </div>

              <span className="font-mono text-[7px] text-slate-500">
                ILLUSTRATIVE IMAGE
              </span>
            </div>

            <SatelliteViewport
              zoom={zoom}
              enabledLayers={enabledLayers}
              onZoomIn={() => setZoom((value) => Math.min(2, value + 0.1))}
              onZoomOut={() => setZoom((value) => Math.max(1, value - 0.1))}
              onReset={() => setZoom(1)}
            />

            {/* IMAGE FOOTER */}
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <Metric label="IMAGE MODE" value="VISUAL" icon={Eye} />

              <Metric label="COORDINATES" value="19.9975 N" icon={Crosshair} />

              <Metric label="IMAGE SOURCE" value="DEMO" icon={Layers} />

              <Metric label="ACQUISITION" value="SIMULATED" icon={Waves} />
            </div>
          </div>

          {/* ACQUISITION INFORMATION */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-emerald-400/20 bg-[#071417] p-3">
              <div className="mb-2 flex items-center gap-2">
                <ArrowDown size={13} className="text-emerald-400" />

                <span className="font-mono text-[8px] font-bold tracking-widest text-slate-300">
                  IMAGE ACQUISITION
                </span>
              </div>

              <p className="font-mono text-[8px] leading-relaxed text-slate-500">
                This panel displays an illustrative terrain image. No satellite
                acquisition or live imagery connection is active.
              </p>
            </div>

            <div className="rounded-lg border border-emerald-400/20 bg-[#071417] p-3">
              <div className="mb-2 flex items-center gap-2">
                <ArrowUp size={13} className="text-emerald-400" />

                <span className="font-mono text-[8px] font-bold tracking-widest text-slate-300">
                  IMAGE PROCESSING
                </span>
              </div>

              <p className="font-mono text-[8px] leading-relaxed text-slate-500">
                Grid, marker and scan effects are local visual overlays. They do
                not represent detected real-world objects.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT: CONTROLS */}
        <aside className="min-w-0 space-y-3">
          <LayerPanel enabledLayers={enabledLayers} onToggle={toggleLayer} />

          <SatelliteStatus />

          {/* SIGNAL PANEL */}
          <div className="overflow-hidden rounded-lg border border-emerald-400/20 bg-[#071417]">
            <PanelHeading
              icon={Radio}
              title="SIGNAL MONITOR"
              status="SIMULATED"
            />

            <div className="space-y-3 p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[8px] text-slate-500">
                  SIGNAL STRENGTH
                </span>

                <span className="font-mono text-[10px] font-bold text-emerald-300">
                  94%
                </span>
              </div>

              <div className="flex h-7 items-end gap-1">
                {Array.from({ length: 22 }).map((_, index) => (
                  <motion.div
                    key={index}
                    animate={{
                      height: [
                        `${25 + ((index * 17) % 65)}%`,
                        `${35 + ((index * 13) % 60)}%`,
                      ],
                    }}
                    transition={{
                      duration: 1.2 + (index % 4) * 0.3,
                      repeat: Infinity,
                      repeatType: "reverse",
                    }}
                    className="flex-1 rounded-t-sm bg-emerald-400/70"
                  />
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-2">
                <span className="font-mono text-[7px] text-slate-500">
                  CHANNEL
                </span>

                <span className="font-mono text-[8px] text-emerald-300">
                  LOCAL DISPLAY
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* FOOTER */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-400/15 bg-[#031114] px-3 py-2">
        <div className="flex items-center gap-2">
          <Activity size={11} className="text-emerald-400" />

          <span className="font-mono text-[7px] tracking-widest text-slate-500">
            GHOST SATELLITE RECON MODULE
          </span>
        </div>

        <span className="font-mono text-[7px] text-slate-500">
          SIMULATION ENVIRONMENT
        </span>
      </div>
    </section>
  );
}

export default SatelliteView;
