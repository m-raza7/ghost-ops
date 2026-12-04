import { useMemo } from "react";

import {
  Sun,
  Moon,
  Thermometer,
  ScanEye,
  Binoculars,
  Crosshair,
  Check,
  Radio,
  Eye,
  Activity,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import type {
  DroneCameraMode,
  DroneCameraModesProps,
} from "../../types/drone.types";

import { DRONE_CAMERA_MODES } from "../../config/droneModes";

// =====================================================
// CAMERA ICON CONFIGURATION
// =====================================================

const CAMERA_ICONS: Record<DroneCameraMode, LucideIcon> = {
  daylight: Sun,
  night: Moon,
  thermal: Thermometer,
  infrared: ScanEye,
  recon: Binoculars,
  track: Crosshair,
};

// =====================================================
// CAMERA MODE COLOR CONFIGURATION
// =====================================================

const CAMERA_COLORS: Record<
  DroneCameraMode,
  {
    text: string;
    border: string;
    background: string;
    glow: string;
    indicator: string;
  }
> = {
  daylight: {
    text: "text-emerald-400",
    border: "border-emerald-400/80",
    background: "bg-emerald-400/10",
    glow: "shadow-[0_0_15px_rgba(52,211,153,0.12)]",
    indicator: "bg-emerald-400",
  },

  night: {
    text: "text-green-400",
    border: "border-green-400/80",
    background: "bg-green-400/10",
    glow: "shadow-[0_0_15px_rgba(34,197,94,0.12)]",
    indicator: "bg-green-400",
  },

  thermal: {
    text: "text-fuchsia-400",
    border: "border-fuchsia-400/80",
    background: "bg-fuchsia-400/10",
    glow: "shadow-[0_0_15px_rgba(217,70,239,0.12)]",
    indicator: "bg-fuchsia-400",
  },

  infrared: {
    text: "text-orange-400",
    border: "border-orange-400/80",
    background: "bg-orange-400/10",
    glow: "shadow-[0_0_15px_rgba(249,115,22,0.12)]",
    indicator: "bg-orange-400",
  },

  recon: {
    text: "text-sky-400",
    border: "border-sky-400/80",
    background: "bg-sky-400/10",
    glow: "shadow-[0_0_15px_rgba(56,189,248,0.12)]",
    indicator: "bg-sky-400",
  },

  track: {
    text: "text-red-400",
    border: "border-red-400/80",
    background: "bg-red-400/10",
    glow: "shadow-[0_0_15px_rgba(239,68,68,0.12)]",
    indicator: "bg-red-400",
  },
};

// =====================================================
// CAMERA MODE DETAILS
// =====================================================

const CAMERA_DETAILS: Record<
  DroneCameraMode,
  {
    title: string;
    description: string;
    status: string;
  }
> = {
  daylight: {
    title: "DAYLIGHT OPTICS",
    description: "Standard daytime satellite camera visualization.",
    status: "OPTICAL ACTIVE",
  },

  night: {
    title: "NIGHT VISION",
    description: "Green monochrome surveillance visualization.",
    status: "NIGHT OPTICS ACTIVE",
  },

  thermal: {
    title: "THERMAL IMAGING",
    description: "False-color infrared heat visualization.",
    status: "THERMAL MODE ACTIVE",
  },

  infrared: {
    title: "INFRARED SCAN",
    description: "Infrared-style enhanced surveillance visualization.",
    status: "IR SCANNING ACTIVE",
  },

  recon: {
    title: "RECONNAISSANCE",
    description: "High-contrast surveillance and scanning overlay.",
    status: "RECON ACTIVE",
  },

  track: {
    title: "TARGET TRACKING",
    description: "Target acquisition and tracking reticle overlay.",
    status: "TRACKING ACTIVE",
  },
};

// =====================================================
// DRONE CAMERA MODES COMPONENT
// =====================================================

export function DroneCameraModes({
  activeMode,
  onChange,
}: DroneCameraModesProps) {
  const shouldReduceMotion = useReducedMotion();

  // ---------------------------------------------------
  // SELECTED CAMERA MODE
  // ---------------------------------------------------

  const selectedMode = useMemo(
    () =>
      DRONE_CAMERA_MODES.find((mode) => mode.id === activeMode) ??
      DRONE_CAMERA_MODES.find((mode) => mode.id === "daylight"),
    [activeMode],
  );

  const currentMode = selectedMode?.id ?? "daylight";

  const selectedColors = CAMERA_COLORS[currentMode];

  const selectedDetails = CAMERA_DETAILS[currentMode];

  const transitionDuration = shouldReduceMotion ? 0 : 0.3;

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <section className="relative w-full min-w-0 overflow-hidden rounded-xl border border-emerald-500/20 bg-[#06140f]/95 p-3">
      {/* =========================================
          PANEL HEADER
      ========================================= */}

      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <motion.span
            className="h-3.5 w-[3px] shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]"
            animate={
              shouldReduceMotion
                ? {}
                : {
                    opacity: [0.5, 1, 0.5],
                    scaleY: [0.85, 1.15, 0.85],
                  }
            }
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <h3 className="truncate text-[11px] font-bold tracking-[0.8px] text-emerald-50">
            CAMERA VIEW SYSTEM
          </h3>
        </div>

        <span className="shrink-0 rounded border border-emerald-500/20 bg-emerald-500/5 px-1.5 py-1 text-[8px] font-semibold tracking-wider text-emerald-500/70">
          {DRONE_CAMERA_MODES.length} MODES
        </span>
      </div>

      {/* =========================================
          CAMERA MODE GRID
      ========================================= */}

      <div className="grid grid-cols-3 gap-2">
        {DRONE_CAMERA_MODES.map((mode, index) => {
          const Icon = CAMERA_ICONS[mode.id];

          const isActive = currentMode === mode.id;

          const colors = CAMERA_COLORS[mode.id];

          return (
            <motion.button
              key={mode.id}
              type="button"
              onClick={() => onChange(mode.id)}
              aria-pressed={isActive}
              aria-label={`Select ${mode.label} camera mode`}
              title={mode.description}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: transitionDuration,
                delay: shouldReduceMotion ? 0 : index * 0.04,
              }}
              whileHover={
                shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              className={`
                group relative flex min-h-[76px] min-w-0
                flex-col items-center justify-center gap-2
                overflow-hidden rounded-xl border p-2
                transition-colors duration-200
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-emerald-400
                ${
                  isActive
                    ? `${colors.border} ${colors.background} ${colors.glow}`
                    : "border-emerald-500/15 bg-[#091c15] hover:border-emerald-400/50 hover:bg-emerald-500/5"
                }
              `}
            >
              {/* ACTIVE TOP LINE */}

              <AnimatePresence>
                {isActive && (
                  <motion.span
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    exit={{ scaleX: 0, opacity: 0 }}
                    transition={{ duration: transitionDuration }}
                    className={`absolute left-2 right-2 top-0 h-[2px] origin-center rounded-full ${colors.indicator}`}
                  />
                )}
              </AnimatePresence>

              {/* ACTIVE CHECK */}

              <AnimatePresence>
                {isActive && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: transitionDuration }}
                    className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-400 text-[#04130d]"
                  >
                    <Check size={10} strokeWidth={3} />
                  </motion.span>
                )}
              </AnimatePresence>

              {/* CAMERA ICON */}

              <motion.div
                animate={
                  isActive && !shouldReduceMotion
                    ? { scale: [1, 1.08, 1] }
                    : { scale: 1 }
                }
                transition={{
                  duration: 1.5,
                  repeat: isActive && !shouldReduceMotion ? Infinity : 0,
                  ease: "easeInOut",
                }}
                className={`
                  flex h-8 w-8 items-center justify-center
                  rounded-lg transition-colors duration-300
                  ${
                    isActive
                      ? `${colors.text} ${colors.glow}`
                      : "text-emerald-100/65 group-hover:text-emerald-300"
                  }
                `}
              >
                <Icon size={21} strokeWidth={1.7} />
              </motion.div>

              {/* CAMERA LABEL */}

              <span
                className={`
                  w-full truncate text-center text-[9px]
                  font-semibold tracking-wide
                  ${isActive ? colors.text : "text-emerald-100/75"}
                `}
              >
                {mode.label}
              </span>

              {/* ACTIVE INDICATOR */}

              <AnimatePresence>
                {isActive && (
                  <motion.span
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: transitionDuration }}
                    className="text-[7px] font-bold tracking-[1px] text-emerald-400"
                  >
                    ACTIVE
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>

      {/* =========================================
          SELECTED MODE INFORMATION
      ========================================= */}

      <div
        className={`mt-3 overflow-hidden rounded-lg border p-2.5 ${selectedColors.border} ${selectedColors.background}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentMode}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -5 }}
            transition={{ duration: transitionDuration }}
          >
            {/* MODE TITLE */}

            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <motion.span
                  className={`h-2 w-2 shrink-0 rounded-full ${selectedColors.indicator}`}
                  animate={shouldReduceMotion ? {} : { opacity: [0.4, 1, 0.4] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                <span
                  className={`truncate text-[10px] font-black tracking-wider ${selectedColors.text}`}
                >
                  {selectedDetails.title}
                </span>
              </div>

              <span className="shrink-0 text-[8px] font-bold text-emerald-400">
                ACTIVE
              </span>
            </div>

            {/* MODE DESCRIPTION */}

            <p className="mt-2 text-[9px] leading-relaxed text-emerald-100/50">
              {selectedDetails.description}
            </p>

            {/* MODE STATUS */}

            <div className="mt-3 flex items-center justify-between border-t border-emerald-500/15 pt-2">
              <div className="flex items-center gap-1.5">
                <Eye size={12} className={selectedColors.text} />

                <span className="text-[8px] font-bold tracking-wider text-emerald-100/45">
                  CAMERA STATUS
                </span>
              </div>

              <span
                className={`text-[8px] font-bold tracking-wider ${selectedColors.text}`}
              >
                {selectedDetails.status}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* =========================================
          SYSTEM FOOTER
      ========================================= */}

      <div className="mt-3 flex items-center gap-2 border-t border-emerald-500/15 pt-2.5">
        <span className="relative flex h-2 w-2 shrink-0">
          <motion.span
            className={`absolute inline-flex h-full w-full rounded-full opacity-40 ${selectedColors.indicator}`}
            animate={
              shouldReduceMotion
                ? {}
                : { scale: [1, 1.8, 1], opacity: [0.4, 0, 0.4] }
            }
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />

          <span
            className={`relative inline-flex h-2 w-2 rounded-full ${selectedColors.indicator}`}
          />
        </span>

        <Radio size={12} className="shrink-0 text-emerald-500/70" />

        <span className="text-[9px] tracking-wide text-emerald-100/50">
          SYSTEM:
        </span>

        <span className="truncate text-[9px] font-bold text-emerald-300">
          {selectedMode?.label ?? "Daylight"}
        </span>

        <span className="ml-auto flex shrink-0 items-center gap-1 text-[8px] font-bold tracking-wider text-emerald-500">
          <Activity size={10} />
          READY
        </span>
      </div>
    </section>
  );
}

export default DroneCameraModes;
