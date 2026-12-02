import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import {
  Eye,
  Thermometer,
  Radio,
  Scan,
  Layers,
  Crosshair,
  Activity,
  SlidersHorizontal,
  RotateCcw,
  Signal,
  Target,
  Aperture,
  Waves,
  ShieldCheck,
  ChevronDown,
  Power,
} from "lucide-react";

// =========================================================
// TYPES
// =========================================================

export type ReconMode = "VISUAL" | "THERMAL" | "SIGINT";

interface ReconControlsProps {
  activeMode?: ReconMode;
  onModeChange?: (mode: ReconMode) => void;
  onOverlayChange?: (enabled: boolean) => void;
  onScanChange?: (enabled: boolean) => void;
}

// =========================================================
// MODE CONFIGURATION
// =========================================================

const modes = [
  {
    id: "VISUAL" as const,
    label: "VISUAL",
    description: "Optical sensor",
    icon: Eye,
    frequency: "VISIBLE",
    resolution: "4K",
  },
  {
    id: "THERMAL" as const,
    label: "THERMAL",
    description: "Thermal imaging",
    icon: Thermometer,
    frequency: "INFRARED",
    resolution: "HD",
  },
  {
    id: "SIGINT" as const,
    label: "SIGINT",
    description: "Signal intelligence",
    icon: Radio,
    frequency: "RF",
    resolution: "ANALYSIS",
  },
];

// =========================================================
// SMALL STATUS COMPONENT
// =========================================================

function ControlStatus({ label, active }: { label: string; active: boolean }) {
  return (
    <div className="flex items-center gap-1.5">
      <span
        className={`size-1.5 rounded-full ${
          active ? "bg-emerald-400 shadow-[0_0_7px_#34d399]" : "bg-slate-600"
        }`}
      />

      <span className="font-mono text-[7px] font-bold tracking-wider text-slate-400">
        {label}
      </span>
    </div>
  );
}

// =========================================================
// MODE BUTTON
// =========================================================

function ModeButton({
  mode,
  active,
  onClick,
}: {
  mode: (typeof modes)[number];
  active: boolean;
  onClick: () => void;
}) {
  const Icon = mode.icon;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`group flex min-w-0 flex-1 flex-col items-center justify-center gap-2 rounded-lg border p-3 transition-all duration-200 ${
        active
          ? "border-emerald-400/60 bg-emerald-400/[0.12] text-emerald-300 shadow-[0_0_18px_rgba(52,211,153,.08)]"
          : "border-white/[0.08] bg-[#061719] text-slate-500 hover:border-emerald-400/30 hover:text-emerald-300"
      }`}
    >
      <Icon
        size={19}
        className={`transition-transform duration-200 ${
          active ? "scale-110" : "group-hover:scale-110"
        }`}
      />

      <span className="font-mono text-[8px] font-bold tracking-widest">
        {mode.label}
      </span>

      <span className="text-center font-mono text-[6px] text-slate-500">
        {mode.frequency}
      </span>

      {active && (
        <motion.span
          layoutId="recon-active-indicator"
          className="h-0.5 w-8 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]"
        />
      )}
    </button>
  );
}

// =========================================================
// SLIDER CONTROL
// =========================================================

function SliderControl({
  label,
  value,
  min = 0,
  max = 100,
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[8px] font-bold tracking-wider text-slate-400">
          {label}
        </span>

        <span className="font-mono text-[9px] font-bold text-emerald-300">
          {value}%
        </span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="recon-slider h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-emerald-400"
        aria-label={label}
      />
    </div>
  );
}

// =========================================================
// MAIN COMPONENT
// =========================================================

export function ReconControls({
  activeMode: controlledMode,
  onModeChange,
  onOverlayChange,
  onScanChange,
}: ReconControlsProps) {
  const [internalMode, setInternalMode] = useState<ReconMode>("VISUAL");

  const [overlayEnabled, setOverlayEnabled] = useState(true);

  const [scanEnabled, setScanEnabled] = useState(true);

  const [advancedOpen, setAdvancedOpen] = useState(false);

  const [brightness, setBrightness] = useState(75);

  const [contrast, setContrast] = useState(85);

  const [sensitivity, setSensitivity] = useState(65);

  const activeMode = controlledMode ?? internalMode;

  const selectedMode = modes.find((mode) => mode.id === activeMode) ?? modes[0];

  const changeMode = (mode: ReconMode) => {
    setInternalMode(mode);
    onModeChange?.(mode);
  };

  const toggleOverlay = () => {
    const next = !overlayEnabled;

    setOverlayEnabled(next);
    onOverlayChange?.(next);
  };

  const toggleScan = () => {
    const next = !scanEnabled;

    setScanEnabled(next);
    onScanChange?.(next);
  };

  const resetSettings = () => {
    setBrightness(75);
    setContrast(85);
    setSensitivity(65);
  };

  return (
    <section className="w-full min-w-0 overflow-hidden rounded-xl border border-emerald-400/25 bg-[#061417]/95 shadow-[0_12px_35px_rgba(0,0,0,.3)]">
      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-400/20 px-3 py-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={15} className="text-emerald-400" />

          <div>
            <h3 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-white">
              RECON CONTROLS
            </h3>

            <p className="font-mono text-[7px] tracking-widest text-slate-500">
              SENSOR CONFIGURATION
            </p>
          </div>
        </div>

        <ControlStatus label="SIMULATION" active />
      </header>

      <div className="space-y-4 p-3">
        {/* ================================================= */}
        {/* SENSOR MODES */}
        {/* ================================================= */}

        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[8px] font-bold tracking-widest text-slate-400">
              SENSOR MODE
            </span>

            <span className="font-mono text-[7px] text-emerald-400">
              {selectedMode.frequency}
            </span>
          </div>

          <div className="flex gap-2">
            {modes.map((mode) => (
              <ModeButton
                key={mode.id}
                mode={mode}
                active={activeMode === mode.id}
                onClick={() => changeMode(mode.id)}
              />
            ))}
          </div>
        </div>

        {/* ================================================= */}
        {/* SELECTED SENSOR DETAILS */}
        {/* ================================================= */}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeMode}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="rounded-lg border border-emerald-400/15 bg-[#031114] p-3"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <selectedMode.icon size={14} className="text-emerald-400" />

                <span className="font-mono text-[9px] font-bold tracking-wider text-white">
                  {selectedMode.label} SENSOR
                </span>
              </div>

              <span className="rounded border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 font-mono text-[7px] text-emerald-300">
                ACTIVE
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <p className="font-mono text-[7px] text-slate-500">
                  SENSOR TYPE
                </p>

                <p className="mt-1 font-mono text-[9px] font-bold text-slate-200">
                  {selectedMode.frequency}
                </p>
              </div>

              <div>
                <p className="font-mono text-[7px] text-slate-500">
                  OUTPUT PROFILE
                </p>

                <p className="mt-1 font-mono text-[9px] font-bold text-slate-200">
                  {selectedMode.resolution}
                </p>
              </div>
            </div>

            <p className="mt-3 border-t border-white/5 pt-2 font-mono text-[8px] leading-relaxed text-slate-500">
              {selectedMode.description} · Illustrative sensor interface.
            </p>
          </motion.div>
        </AnimatePresence>

        {/* ================================================= */}
        {/* OVERLAY AND SCAN */}
        {/* ================================================= */}

        <div>
          <div className="mb-2 flex items-center gap-2">
            <Layers size={13} className="text-emerald-400" />

            <span className="font-mono text-[8px] font-bold tracking-widest text-slate-400">
              DISPLAY CONFIGURATION
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              aria-pressed={overlayEnabled}
              onClick={toggleOverlay}
              className={`flex items-center justify-between gap-2 rounded-lg border p-3 transition ${
                overlayEnabled
                  ? "border-emerald-400/35 bg-emerald-400/[0.08]"
                  : "border-white/10 bg-[#061719]"
              }`}
            >
              <div className="flex items-center gap-2">
                <Layers
                  size={14}
                  className={
                    overlayEnabled ? "text-emerald-400" : "text-slate-500"
                  }
                />

                <span className="font-mono text-[8px] font-bold text-slate-300">
                  OVERLAY
                </span>
              </div>

              <Power
                size={13}
                className={
                  overlayEnabled ? "text-emerald-400" : "text-slate-600"
                }
              />
            </button>

            <button
              type="button"
              aria-pressed={scanEnabled}
              onClick={toggleScan}
              className={`flex items-center justify-between gap-2 rounded-lg border p-3 transition ${
                scanEnabled
                  ? "border-emerald-400/35 bg-emerald-400/[0.08]"
                  : "border-white/10 bg-[#061719]"
              }`}
            >
              <div className="flex items-center gap-2">
                <Scan
                  size={14}
                  className={
                    scanEnabled ? "text-emerald-400" : "text-slate-500"
                  }
                />

                <span className="font-mono text-[8px] font-bold text-slate-300">
                  SCAN
                </span>
              </div>

              <Power
                size={13}
                className={scanEnabled ? "text-emerald-400" : "text-slate-600"}
              />
            </button>
          </div>
        </div>

        {/* ================================================= */}
        {/* ADVANCED IMAGE SETTINGS */}
        {/* ================================================= */}

        <div className="overflow-hidden rounded-lg border border-emerald-400/15 bg-[#031114]">
          <button
            type="button"
            aria-expanded={advancedOpen}
            onClick={() => setAdvancedOpen((value) => !value)}
            className="flex w-full items-center justify-between gap-2 p-3"
          >
            <div className="flex items-center gap-2">
              <Aperture size={14} className="text-emerald-400" />

              <span className="font-mono text-[8px] font-bold tracking-widest text-slate-300">
                ADVANCED SETTINGS
              </span>
            </div>

            <motion.span
              animate={{
                rotate: advancedOpen ? 180 : 0,
              }}
            >
              <ChevronDown size={14} className="text-slate-500" />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {advancedOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="space-y-4 border-t border-white/5 p-3">
                  <SliderControl
                    label="BRIGHTNESS"
                    value={brightness}
                    onChange={setBrightness}
                  />

                  <SliderControl
                    label="CONTRAST"
                    value={contrast}
                    onChange={setContrast}
                  />

                  <SliderControl
                    label="SENSOR SENSITIVITY"
                    value={sensitivity}
                    onChange={setSensitivity}
                  />

                  <button
                    type="button"
                    onClick={resetSettings}
                    className="flex w-full items-center justify-center gap-2 rounded-md border border-white/10 py-2 font-mono text-[8px] font-bold text-slate-400 transition hover:border-emerald-400/30 hover:text-emerald-300"
                  >
                    <RotateCcw size={11} />
                    RESET SETTINGS
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ================================================= */}
        {/* SENSOR DIAGNOSTICS */}
        {/* ================================================= */}

        <div className="rounded-lg border border-emerald-400/15 bg-[#031114] p-3">
          <div className="mb-3 flex items-center gap-2">
            <Activity size={13} className="text-emerald-400" />

            <span className="font-mono text-[8px] font-bold tracking-widest text-slate-400">
              SENSOR DIAGNOSTICS
            </span>
          </div>

          <div className="grid grid-cols-2 gap-y-3">
            <ControlStatus label="SENSOR LINK" active />

            <ControlStatus label="DATA INPUT" active />

            <ControlStatus label="DISPLAY ENGINE" active />

            <ControlStatus label="ANALYSIS ENGINE" active />
          </div>
        </div>
      </div>

      {/* ================================================= */}
      {/* FOOTER */}
      {/* ================================================= */}

      <footer className="flex items-center justify-between gap-2 border-t border-emerald-400/15 bg-[#031114]/60 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <Crosshair size={11} className="text-emerald-400" />

          <span className="font-mono text-[7px] tracking-widest text-slate-500">
            RECON CONFIGURATION
          </span>
        </div>

        <span className="font-mono text-[7px] text-emerald-400">
          LOCAL DEMO
        </span>
      </footer>
    </section>
  );
}

export default ReconControls;
