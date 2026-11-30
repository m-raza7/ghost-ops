import type { LucideIcon } from "lucide-react";

import { motion } from "motion/react";

import {
  ArrowDown,
  ArrowUp,
  Gauge,
  Home,
  Minus,
  Plus,
  Radio,
  RotateCcw,
  RotateCw,
  Zap,
} from "lucide-react";

// =====================================================
// TYPES
// =====================================================

interface DroneControlsProps {
  altitude: number;

  onLaunch: () => void;
  onAltitude: (height: number) => void;
  onRotate: (direction: number) => void;
  onTilt: (direction: number) => void;
  onZoom: (direction: number) => void;
  onReturn: () => void;

  isFlying: boolean;
}

interface ControlButtonProps {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  accent?: "green" | "cyan" | "orange";
  disabled?: boolean;
}

// =====================================================
// ALTITUDE PRESETS
// =====================================================

const altitudePresets = [
  {
    label: "LOW",
    value: 500,
  },
  {
    label: "MID",
    value: 1800,
  },
  {
    label: "HIGH",
    value: 4000,
  },
];

// =====================================================
// SECTION LABEL
// =====================================================

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2.5 text-[8px] font-black tracking-[0.17em] text-emerald-100/45">
      {children}
    </p>
  );
}

// =====================================================
// CONTROL BUTTON
// =====================================================

function ControlButton({
  icon: Icon,
  label,
  onClick,
  accent = "green",
  disabled = false,
}: ControlButtonProps) {
  const accentClasses = {
    green: `
      border-emerald-400/20
      text-emerald-200
      hover:border-emerald-400/50
      hover:bg-emerald-400/10
      hover:text-emerald-300
    `,
    cyan: `
      border-cyan-400/15
      text-cyan-200
      hover:border-cyan-400/40
      hover:bg-cyan-400/10
      hover:text-cyan-300
    `,
    orange: `
      border-orange-400/20
      text-orange-300
      hover:border-orange-400/50
      hover:bg-orange-400/10
    `,
  };

  return (
    <motion.button
      type="button"
      whileHover={!disabled ? { y: -2 } : undefined}
      whileTap={!disabled ? { scale: 0.96 } : undefined}
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      className={`
        flex min-h-[40px] min-w-0 flex-1
        items-center justify-center gap-2
        rounded-lg
        border
        bg-white/[0.025]
        px-2 py-2.5
        text-[9px] font-bold tracking-wider
        transition-colors duration-200
        disabled:cursor-wait disabled:opacity-40
        ${accentClasses[accent]}
      `}
    >
      <Icon size={13} className="shrink-0" />

      <span>{label}</span>
    </motion.button>
  );
}

// =====================================================
// DRONE CONTROLS
// =====================================================

export function DroneControls({
  altitude,
  onLaunch,
  onAltitude,
  onRotate,
  onTilt,
  onZoom,
  onReturn,
  isFlying,
}: DroneControlsProps) {
  const displayedAltitude = Math.round(altitude);

  const isPresetActive = (presetValue: number) =>
    Math.abs(displayedAltitude - presetValue) < 50;

  return (
    <motion.aside
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 24 }}
      transition={{
        duration: 0.35,
        ease: "easeOut",
      }}
      className="
        ghost-flight-panel
        relative w-full
        overflow-hidden
        rounded-xl
        border border-emerald-400/25
        bg-[#06100e]/95
        text-white
        shadow-[0_15px_50px_rgba(0,0,0,0.5)]
        backdrop-blur-2xl
      "
    >
      {/* ============================================
          PANEL HEADER
      ============================================ */}

      <div
        className="
          border-b border-emerald-400/15
          bg-emerald-400/[0.025]
          px-3 py-3
        "
      >
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Radio size={12} className="text-emerald-400" />

              <h3 className="text-[11px] font-black tracking-[0.16em] text-emerald-100">
                FLIGHT CONTROL
              </h3>
            </div>

            <p className="mt-1.5 text-[7px] tracking-[0.17em] text-emerald-100/40">
              GHOST / AERIAL COMMAND SYSTEM
            </p>
          </div>

          <div
            className="
              relative flex h-8 w-8 shrink-0
              items-center justify-center
              rounded-lg
              border border-emerald-400/25
              bg-emerald-400/[0.08]
            "
          >
            <Zap size={15} className="text-emerald-400" />

            <span
              className="
                absolute -right-1 -top-1
                h-2 w-2 rounded-full
                bg-emerald-400
                shadow-[0_0_8px_#10b981]
              "
            />
          </div>
        </div>

        {/* CAMERA STATUS */}

        <div
          className="
            mt-3 flex items-center justify-between
            rounded-md
            border border-white/[0.06]
            bg-black/20
            px-2.5 py-2
          "
        >
          <span className="text-[7px] tracking-widest text-slate-500">
            CAMERA STATUS
          </span>

          <span
            className={`
              flex items-center gap-1.5
              text-[7px] font-bold tracking-widest
              ${isFlying ? "text-cyan-300" : "text-emerald-400"}
            `}
          >
            <span
              className={`
                h-1.5 w-1.5 rounded-full
                ${isFlying ? "animate-pulse bg-cyan-400" : "bg-emerald-400"}
              `}
            />

            {isFlying ? "MOVING" : "READY"}
          </span>
        </div>
      </div>

      {/* ============================================
          CONTROL BODY
      ============================================ */}

      <div className="space-y-4 px-3 py-3">
        {/* ==========================================
            LAUNCH CAMERA
        ========================================== */}

        <section>
          <motion.button
            type="button"
            whileHover={!isFlying ? { scale: 1.015 } : undefined}
            whileTap={!isFlying ? { scale: 0.97 } : undefined}
            onClick={onLaunch}
            disabled={isFlying}
            className="
              group relative
              flex min-h-[58px] w-full
              items-center justify-center gap-3
              overflow-hidden
              rounded-lg
              bg-emerald-400
              px-3 py-3
              text-[#03100b]
              shadow-[0_5px_18px_rgba(16,185,129,0.12)]
              transition-colors
              hover:bg-emerald-300
              disabled:cursor-wait disabled:opacity-50
            "
          >
            <motion.span
              aria-hidden="true"
              className="
                absolute inset-y-0 -left-1/2
                w-1/3 skew-x-[-20deg]
                bg-white/20
              "
              animate={{
                x: ["0%", "500%"],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                repeatDelay: 1,
                ease: "linear",
              }}
            />

            <Zap size={14} className="relative z-10" />

            <span className="relative z-10 text-[11px] font-black tracking-[0.15em]">
              {isFlying ? "CAMERA MOVING" : "LAUNCH CAMERA"}
            </span>
          </motion.button>
        </section>

        {/* ==========================================
            ALTITUDE PRESETS
        ========================================== */}

        <section>
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <SectionLabel>ALTITUDE PRESETS</SectionLabel>

            <span className="font-mono text-[8px] font-bold tracking-wider text-emerald-400">
              {displayedAltitude.toLocaleString("en-IN")} M
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {altitudePresets.map((preset) => {
              const active = isPresetActive(preset.value);

              return (
                <motion.button
                  key={preset.value}
                  type="button"
                  whileHover={!isFlying ? { y: -2 } : undefined}
                  whileTap={!isFlying ? { scale: 0.95 } : undefined}
                  onClick={() => onAltitude(preset.value)}
                  disabled={isFlying}
                  title={`${preset.label} ALTITUDE`}
                  aria-pressed={active}
                  className={`
                    relative flex min-h-[63px]
                    flex-col items-center justify-center
                    overflow-hidden
                    rounded-lg
                    border
                    px-1.5 py-2
                    transition-colors
                    disabled:cursor-wait disabled:opacity-40
                    ${
                      active
                        ? "border-emerald-400/55 bg-emerald-400/[0.10] text-emerald-300"
                        : "border-white/10 bg-white/[0.025] text-emerald-100/55 hover:border-emerald-400/30"
                    }
                  `}
                >
                  {active && (
                    <motion.span
                      layoutId="ghost-altitude-active"
                      className="
                        absolute inset-x-0 top-0
                        h-[2px] bg-emerald-400
                        shadow-[0_0_8px_#10b981]
                      "
                    />
                  )}

                  <Gauge size={12} className="mb-1.5 opacity-70" />

                  <span className="text-[8px] font-black tracking-wider">
                    {preset.label}
                  </span>

                  <span className="mt-1 font-mono text-[7px] opacity-50">
                    {preset.value.toLocaleString("en-IN")} M
                  </span>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* ==========================================
            CAMERA ROTATION
        ========================================== */}

        <section>
          <SectionLabel>CAMERA ROTATION</SectionLabel>

          <div className="flex gap-1.5">
            <ControlButton
              icon={RotateCcw}
              label="LEFT"
              onClick={() => onRotate(-1)}
              disabled={isFlying}
            />

            <ControlButton
              icon={RotateCw}
              label="RIGHT"
              onClick={() => onRotate(1)}
              disabled={isFlying}
            />
          </div>
        </section>

        {/* ==========================================
            CAMERA TILT
        ========================================== */}

        <section>
          <SectionLabel>CAMERA TILT</SectionLabel>

          <div className="flex gap-1.5">
            <ControlButton
              icon={ArrowUp}
              label="UP"
              onClick={() => onTilt(-1)}
              accent="cyan"
              disabled={isFlying}
            />

            <ControlButton
              icon={ArrowDown}
              label="DOWN"
              onClick={() => onTilt(1)}
              accent="cyan"
              disabled={isFlying}
            />
          </div>
        </section>

        {/* ==========================================
            CAMERA ZOOM
        ========================================== */}

        <section>
          <SectionLabel>CAMERA ZOOM</SectionLabel>

          <div className="flex gap-1.5">
            <ControlButton
              icon={Plus}
              label="ZOOM IN"
              onClick={() => onZoom(1)}
              accent="cyan"
              disabled={isFlying}
            />

            <ControlButton
              icon={Minus}
              label="ZOOM OUT"
              onClick={() => onZoom(-1)}
              accent="cyan"
              disabled={isFlying}
            />
          </div>
        </section>

        {/* ==========================================
            RESET CAMERA
        ========================================== */}

        <section className="border-t border-white/[0.07] pt-3">
          <motion.button
            type="button"
            whileHover={!isFlying ? { scale: 1.015 } : undefined}
            whileTap={!isFlying ? { scale: 0.97 } : undefined}
            onClick={onReturn}
            disabled={isFlying}
            className="
              flex min-h-[39px] w-full
              items-center justify-center gap-2
              rounded-lg
              border border-orange-400/25
              bg-orange-400/[0.035]
              px-2 py-2
              text-[9px] font-black tracking-[0.16em]
              text-orange-300
              transition-colors
              hover:border-orange-400/50
              hover:bg-orange-400/[0.10]
              disabled:cursor-wait disabled:opacity-40
            "
          >
            <Home size={12} />
            RESET CAMERA
          </motion.button>
        </section>

        {/* ==========================================
            PANEL FOOTER
        ========================================== */}

        <div
          className="
            flex items-center justify-between
            gap-2
            border-t border-white/[0.06]
            pt-2
          "
        >
          <span className="truncate text-[6px] tracking-widest text-slate-600">
            GHOST AERIAL SYSTEM
          </span>

          <span className="shrink-0 text-[6px] tracking-widest text-emerald-500/60">
            SIMULATION MODE
          </span>
        </div>
      </div>
    </motion.aside>
  );
}
