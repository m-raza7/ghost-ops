import { useCallback, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { AnimatePresence, motion } from "motion/react";

import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  AudioLines,
  Crosshair,
  Gauge,
  Home,
  Minus,
  Navigation,
  Plus,
  Radio,
  RotateCcw,
  RotateCw,
  Signal,
  SlidersHorizontal,
  Target,
  Zap,
} from "lucide-react";

import { droneAudio } from "../services/droneAudioService";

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
  description?: string;
  onClick: () => void;
  accent?: "green" | "cyan" | "orange";
  disabled?: boolean;
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  right?: ReactNode;
}

// =====================================================
// ALTITUDE PRESETS
// =====================================================

const altitudePresets = [
  { label: "LOW", value: 500 },
  { label: "CRUISE", value: 1800 },
  { label: "HIGH", value: 4000 },
];

// =====================================================
// SECTION HEADER
// =====================================================

function SectionHeader({
  title,
  subtitle,
  icon: Icon,
  right,
}: SectionHeaderProps) {
  return (
    <div className="mb-3 flex items-center justify-between gap-2">
      <div className="flex min-w-0 items-center gap-2">
        {Icon && <Icon size={12} className="shrink-0 text-emerald-400" />}

        <div className="min-w-0">
          <p className="text-[9px] font-black tracking-[0.15em] text-emerald-50/90">
            {title}
          </p>

          {subtitle && (
            <p className="mt-1 text-[7px] tracking-wider text-slate-500">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {right}
    </div>
  );
}

// =====================================================
// CONTROL BUTTON
// =====================================================

function ControlButton({
  icon: Icon,
  label,
  description,
  onClick,
  accent = "green",
  disabled = false,
}: ControlButtonProps) {
  const styles = {
    green: {
      base: "border-emerald-400/15 text-emerald-200",
      hover:
        "hover:border-emerald-400/50 hover:bg-emerald-400/10 hover:text-emerald-300",
      icon: "text-emerald-400",
    },
    cyan: {
      base: "border-cyan-400/15 text-cyan-200",
      hover:
        "hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300",
      icon: "text-cyan-400",
    },
    orange: {
      base: "border-orange-400/20 text-orange-200",
      hover:
        "hover:border-orange-400/50 hover:bg-orange-400/10 hover:text-orange-300",
      icon: "text-orange-400",
    },
  };

  const style = styles[accent];

  return (
    <motion.button
      type="button"
      whileHover={!disabled ? { y: -2, scale: 1.02 } : undefined}
      whileTap={!disabled ? { scale: 0.95 } : undefined}
      transition={{ duration: 0.16 }}
      onClick={onClick}
      disabled={disabled}
      title={description ?? label}
      aria-label={label}
      className={`
        group relative flex min-h-[52px] min-w-0 flex-1
        flex-col items-center justify-center gap-1.5
        overflow-hidden rounded-lg border
        bg-white/[0.025] px-1.5 py-2
        transition-colors duration-200
        disabled:cursor-not-allowed disabled:opacity-35
        ${style.base} ${style.hover}
      `}
    >
      <Icon
        size={15}
        className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${style.icon}`}
      />

      <span className="text-[8px] font-black tracking-wider">{label}</span>
    </motion.button>
  );
}

// =====================================================
// ALTITUDE GAUGE
// =====================================================

function AltitudeGauge({ altitude }: { altitude: number }) {
  const safeAltitude = Math.max(0, Math.min(5000, altitude));
  const percentage = (safeAltitude / 5000) * 100;

  const level =
    safeAltitude < 1000
      ? "LOW ALTITUDE"
      : safeAltitude < 2500
        ? "CRUISE ALTITUDE"
        : "HIGH ALTITUDE";

  return (
    <div className="rounded-lg border border-emerald-400/10 bg-black/20 p-3">
      <div className="flex items-end justify-between gap-2">
        <div>
          <p className="text-[7px] tracking-[0.16em] text-slate-500">
            CURRENT ALTITUDE
          </p>

          <div className="mt-1 flex items-baseline gap-1.5">
            <motion.span
              key={Math.round(altitude)}
              initial={{ opacity: 0.5, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-mono text-[23px] font-bold tracking-tight text-emerald-300"
            >
              {Math.round(altitude).toLocaleString("en-IN")}
            </motion.span>

            <span className="text-[8px] font-bold text-emerald-400/60">M</span>
          </div>
        </div>

        <div className="text-right">
          <Gauge size={17} className="ml-auto text-emerald-400/70" />

          <p className="mt-2 text-[7px] font-bold tracking-wider text-emerald-300">
            {level}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex justify-between text-[7px] text-slate-600">
          <span>GROUND LEVEL</span>
          <span>5,000 M</span>
        </div>

        <div className="relative h-[5px] overflow-hidden rounded-full bg-white/[0.07]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.5)]"
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
        </div>

        <div className="mt-2 flex justify-between text-[7px] text-slate-600">
          <span>0 M</span>
          <span>1,000 M</span>
          <span>2,500 M</span>
          <span>5,000 M</span>
        </div>
      </div>
    </div>
  );
}

// =====================================================
// MAIN DRONE CONTROLS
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

  // ===================================================
  // AUDIO FEEDBACK
  // ===================================================

  const playFeedback = useCallback((type: "radio" | "beep" = "beep") => {
    void droneAudio.playEffect(type).catch((error) => {
      console.warn("[GHOST AUDIO] FEEDBACK UNAVAILABLE:", error);
    });
  }, []);

  // ===================================================
  // CAMERA ACTIONS
  // ===================================================

  const handleLaunch = () => {
    playFeedback("radio");
    onLaunch();
  };

  const handleReturn = () => {
    playFeedback("radio");
    onReturn();
  };

  const handleAltitude = (value: number) => {
    playFeedback("beep");
    onAltitude(value);
  };

  const handleRotate = (direction: number) => {
    playFeedback("beep");
    onRotate(direction);
  };

  const handleTilt = (direction: number) => {
    playFeedback("beep");
    onTilt(direction);
  };

  const handleZoom = (direction: number) => {
    playFeedback("beep");
    onZoom(direction);
  };

  const isPresetActive = (value: number) =>
    Math.abs(displayedAltitude - value) < 50;

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <motion.aside
      initial={{
        opacity: 0,
        x: 24,
        filter: "blur(5px)",
      }}
      animate={{
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
      }}
      exit={{
        opacity: 0,
        x: 24,
        filter: "blur(5px)",
      }}
      transition={{
        duration: 0.35,
        ease: "easeOut",
      }}
      className="
        ghost-flight-panel relative w-full
        overflow-hidden rounded-xl
        border border-emerald-400/20
        bg-[#050d0c]/95 text-white
        shadow-[0_20px_60px_rgba(0,0,0,0.55)]
        backdrop-blur-2xl
      "
    >
      {/* ==========================================
          HEADER
      ========================================== */}

      <div className="relative overflow-hidden border-b border-emerald-400/15 bg-gradient-to-br from-emerald-400/[0.09] to-transparent px-3.5 py-3.5">
        <div className="pointer-events-none absolute -right-8 -top-12 h-28 w-28 rounded-full border border-emerald-400/10" />

        <div className="relative flex items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-400/25 bg-emerald-400/10">
                <Navigation size={14} className="text-emerald-400" />
              </div>

              <div>
                <h3 className="text-[10px] font-black tracking-[0.17em] text-emerald-50">
                  FLIGHT CONTROL
                </h3>

                <p className="mt-1 text-[7px] tracking-[0.14em] text-emerald-300/45">
                  GHOST / UAV-01
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 rounded-md border border-emerald-400/20 bg-emerald-400/[0.07] px-2 py-1.5">
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-emerald-400"
              animate={{ opacity: [1, 0.35, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />

            <span className="text-[7px] font-bold tracking-widest text-emerald-300">
              ONLINE
            </span>
          </div>
        </div>

        {/* STATUS STRIP */}
        <div className="relative mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-md border border-white/[0.06] bg-black/20 px-2.5 py-2">
            <div className="flex items-center gap-1.5 text-slate-500">
              <Activity size={10} />
              <span className="text-[7px] tracking-widest">CAMERA</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={isFlying ? "moving" : "ready"}
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                className={`mt-1.5 text-[8px] font-bold tracking-wider ${
                  isFlying ? "text-cyan-300" : "text-emerald-400"
                }`}
              >
                {isFlying ? "MOVING" : "READY"}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="rounded-md border border-white/[0.06] bg-black/20 px-2.5 py-2">
            <div className="flex items-center gap-1.5 text-slate-500">
              <Signal size={10} />
              <span className="text-[7px] tracking-widest">MODE</span>
            </div>

            <p className="mt-1.5 text-[8px] font-bold tracking-wider text-emerald-300">
              SIMULATION
            </p>
          </div>
        </div>
      </div>

      {/* ==========================================
          CONTROL BODY
      ========================================== */}

      <div className="space-y-4 p-3.5">
        {/* LAUNCH CAMERA */}
        <section>
          <motion.button
            type="button"
            whileHover={!isFlying ? { scale: 1.015 } : undefined}
            whileTap={!isFlying ? { scale: 0.97 } : undefined}
            onClick={handleLaunch}
            disabled={isFlying}
            className="
              group relative flex min-h-[56px] w-full
              items-center justify-center gap-3
              overflow-hidden rounded-lg
              border border-emerald-300/30
              bg-gradient-to-r from-emerald-500 to-emerald-400
              px-3 py-3 text-[#03100b]
              shadow-[0_5px_25px_rgba(16,185,129,0.14)]
              transition-all
              hover:shadow-[0_5px_30px_rgba(16,185,129,0.25)]
              disabled:cursor-not-allowed disabled:opacity-50
            "
          >
            <motion.span
              aria-hidden="true"
              className="absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-white/25"
              animate={{ x: ["0%", "500%"] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                repeatDelay: 1,
                ease: "linear",
              }}
            />

            <Zap size={16} className="relative z-10" />

            <div className="relative z-10 text-left">
              <span className="block text-[10px] font-black tracking-[0.16em]">
                {isFlying ? "CAMERA IN MOTION" : "LAUNCH CAMERA"}
              </span>

              <span className="mt-1 block text-[7px] font-bold tracking-wider text-[#063d2a]/65">
                {isFlying
                  ? "MOVEMENT IN PROGRESS"
                  : "INITIALIZE CAMERA MOVEMENT"}
              </span>
            </div>

            <Activity size={15} className="relative z-10 ml-auto opacity-70" />
          </motion.button>
        </section>

        {/* ALTITUDE */}
        <section>
          <SectionHeader
            title="ALTITUDE MANAGEMENT"
            subtitle="CAMERA HEIGHT CONTROL"
            icon={Gauge}
            right={
              <span className="text-[7px] font-bold tracking-wider text-emerald-400/70">
                METERS
              </span>
            }
          />

          <AltitudeGauge altitude={altitude} />

          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            {altitudePresets.map((preset) => {
              const active = isPresetActive(preset.value);

              return (
                <motion.button
                  key={preset.value}
                  type="button"
                  whileHover={!isFlying ? { y: -2 } : undefined}
                  whileTap={!isFlying ? { scale: 0.96 } : undefined}
                  onClick={() => handleAltitude(preset.value)}
                  disabled={isFlying}
                  aria-pressed={active}
                  className={`
                    relative flex min-h-[52px] flex-col
                    items-center justify-center gap-1
                    overflow-hidden rounded-lg border
                    px-1 py-2 transition-colors
                    disabled:cursor-not-allowed disabled:opacity-35
                    ${
                      active
                        ? "border-emerald-400/45 bg-emerald-400/[0.11] text-emerald-300"
                        : "border-white/[0.08] bg-white/[0.025] text-slate-400 hover:border-emerald-400/30 hover:text-emerald-200"
                    }
                  `}
                >
                  {active && (
                    <motion.span
                      layoutId="ghost-altitude-active"
                      className="absolute inset-x-0 top-0 h-[2px] bg-emerald-400 shadow-[0_0_10px_#10b981]"
                    />
                  )}

                  <span className="text-[8px] font-black tracking-wider">
                    {preset.label}
                  </span>

                  <span className="font-mono text-[8px] opacity-60">
                    {preset.value.toLocaleString("en-IN")} M
                  </span>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* CAMERA ROTATION */}
        <section className="border-t border-white/[0.06] pt-3">
          <SectionHeader
            title="CAMERA ROTATION"
            subtitle="HORIZONTAL MOVEMENT"
            icon={RotateCw}
          />

          <div className="flex gap-2">
            <ControlButton
              icon={RotateCcw}
              label="LEFT"
              description="Rotate camera left"
              onClick={() => handleRotate(-1)}
              disabled={isFlying}
            />

            <ControlButton
              icon={RotateCw}
              label="RIGHT"
              description="Rotate camera right"
              onClick={() => handleRotate(1)}
              disabled={isFlying}
            />
          </div>
        </section>

        {/* CAMERA TILT */}
        <section>
          <SectionHeader
            title="CAMERA TILT"
            subtitle="VERTICAL VIEW ANGLE"
            icon={SlidersHorizontal}
          />

          <div className="flex gap-2">
            <ControlButton
              icon={ArrowUp}
              label="UP"
              description="Tilt camera upward"
              onClick={() => handleTilt(-1)}
              accent="cyan"
              disabled={isFlying}
            />

            <ControlButton
              icon={ArrowDown}
              label="DOWN"
              description="Tilt camera downward"
              onClick={() => handleTilt(1)}
              accent="cyan"
              disabled={isFlying}
            />
          </div>
        </section>

        {/* CAMERA ZOOM */}
        <section>
          <SectionHeader
            title="OPTICAL ZOOM"
            subtitle="CAMERA MAGNIFICATION"
            icon={Crosshair}
          />

          <div className="flex gap-2">
            <ControlButton
              icon={Plus}
              label="ZOOM IN"
              description="Increase camera zoom"
              onClick={() => handleZoom(1)}
              accent="cyan"
              disabled={isFlying}
            />

            <ControlButton
              icon={Minus}
              label="ZOOM OUT"
              description="Decrease camera zoom"
              onClick={() => handleZoom(-1)}
              accent="cyan"
              disabled={isFlying}
            />
          </div>
        </section>

        {/* RETURN */}
        <section className="border-t border-white/[0.07] pt-3">
          <motion.button
            type="button"
            whileHover={!isFlying ? { scale: 1.015 } : undefined}
            whileTap={!isFlying ? { scale: 0.97 } : undefined}
            onClick={handleReturn}
            disabled={isFlying}
            className="
              flex min-h-[43px] w-full items-center
              justify-center gap-2 rounded-lg
              border border-orange-400/25
              bg-orange-400/[0.045]
              px-2 py-2
              text-[9px] font-black tracking-[0.15em]
              text-orange-300 transition-colors
              hover:border-orange-400/50
              hover:bg-orange-400/[0.12]
              disabled:cursor-not-allowed disabled:opacity-35
            "
          >
            <Home size={13} />
            RESET CAMERA
            <ArrowRight size={12} className="ml-1 opacity-60" />
          </motion.button>
        </section>

        {/* FOOTER */}
        <div className="flex items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5">
          <div className="flex items-center gap-1.5">
            <Target size={10} className="text-emerald-400/60" />
            <span className="text-[7px] tracking-wider text-slate-500">
              GHOST AERIAL
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <AudioLines size={10} className="text-emerald-400/60" />
            <span className="text-[7px] tracking-wider text-emerald-400/60">
              CONTROL SYSTEM
            </span>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}
