import { AnimatePresence, motion } from "motion/react";

import { Activity, Compass, Gauge, Radio, Signal } from "lucide-react";

// =====================================================
// TYPES
// =====================================================

interface DroneTelemetryProps {
  altitude: number;
  heading: number;
  pitch: number;
  isFlying: boolean;
}

// =====================================================
// HELPERS
// =====================================================

function getDirection(heading: number): string {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

  const normalized = ((heading % 360) + 360) % 360;

  return directions[Math.round(normalized / 45) % 8];
}

// =====================================================
// TELEMETRY CARD
// =====================================================

interface TelemetryCardProps {
  label: string;
  value: string;
  detail: string;
  icon: typeof Gauge;
  color: string;
  progress: number;
  delay: number;
}

function TelemetryCard({
  label,
  value,
  detail,
  icon: Icon,
  color,
  progress,
  delay,
}: TelemetryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay,
        ease: "easeOut",
      }}
      className="
        relative min-w-0
        overflow-hidden
        rounded-[9px]
        border border-emerald-400/20
        bg-[#06100e]/95
        px-2.5 py-2
        shadow-[0_5px_20px_rgba(0,0,0,0.25)]
        backdrop-blur-xl
        sm:px-3 sm:py-2.5
      "
    >
      {/* CORNER DETAILS */}

      <span className="absolute left-0 top-0 h-2 w-2 border-l border-t border-emerald-400/45" />

      <span className="absolute bottom-0 right-0 h-2 w-2 border-b border-r border-emerald-400/45" />

      {/* CARD HEADER */}

      <div className="flex items-center justify-between gap-1.5">
        <p className="truncate text-[7px] font-bold tracking-[0.16em] text-emerald-100/50 sm:text-[8px]">
          {label}
        </p>

        <Icon size={12} className={`shrink-0 ${color}`} />
      </div>

      {/* TELEMETRY VALUE */}

      <AnimatePresence mode="wait">
        <motion.p
          key={value}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className={`
            mt-3 truncate
            font-mono
            text-[11px]
            font-bold
            tracking-[0.08em]
            sm:text-xs
            ${color}
          `}
        >
          {value}
        </motion.p>
      </AnimatePresence>

      {/* DETAIL */}

      <p className="mt-1 truncate text-[6px] tracking-[0.12em] text-emerald-100/35 sm:text-[7px]">
        {detail}
      </p>

      {/* PROGRESS INDICATOR */}

      <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{
            duration: 0.8,
            delay: delay + 0.2,
            ease: "easeOut",
          }}
          className="h-full rounded-full bg-emerald-400/80 shadow-[0_0_8px_rgba(52,211,153,0.4)]"
        />
      </div>
    </motion.div>
  );
}

// =====================================================
// MAIN TELEMETRY
// =====================================================

export function DroneTelemetry({
  altitude,
  heading,
  pitch,
  isFlying,
}: DroneTelemetryProps) {
  const normalizedHeading = ((heading % 360) + 360) % 360;

  const direction = getDirection(normalizedHeading);

  const safeAltitude = Math.max(0, Math.min(10000, altitude));

  const safePitch = Math.max(0, Math.min(85, pitch));

  // These are visual indicator percentages, not real sensor readings.
  const telemetry = [
    {
      label: "ALTITUDE",
      value: `${Math.round(altitude).toLocaleString("en-IN")} M`,
      detail: "CAMERA HEIGHT",
      icon: Gauge,
      color: "text-emerald-300",
      progress: (safeAltitude / 10000) * 100,
    },
    {
      label: "HEADING",
      value: `${Math.round(normalizedHeading)}°`,
      detail: `DIRECTION ${direction}`,
      icon: Compass,
      color: "text-cyan-300",
      progress: (normalizedHeading / 360) * 100,
    },
    {
      label: "CAMERA PITCH",
      value: `${Math.round(pitch)}°`,
      detail: "VIEW ANGLE",
      icon: Activity,
      color: "text-emerald-300",
      progress: (safePitch / 85) * 100,
    },
    {
      label: "CONNECTION",
      value: "SIMULATED",
      detail: "LOCAL CAMERA",
      icon: Signal,
      color: "text-amber-300",
      progress: 85,
    },
  ];

  return (
    <div className="w-full space-y-2">
      {/* ============================================
          FOUR TELEMETRY CARDS
      ============================================ */}

      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 sm:gap-2">
        {telemetry.map((item, index) => (
          <TelemetryCard
            key={item.label}
            label={item.label}
            value={item.value}
            detail={item.detail}
            icon={item.icon}
            color={item.color}
            progress={item.progress}
            delay={index * 0.08}
          />
        ))}
      </div>

      {/* ============================================
          GHOST TELEMETRY STATUS BAR
      ============================================ */}

      <div
        className="
          flex min-h-[27px]
          items-center justify-between
          gap-2
          rounded-lg
          border border-emerald-400/15
          bg-[#04100d]/95
          px-2.5 py-1.5
          backdrop-blur-xl
        "
      >
        <div className="flex min-w-0 items-center gap-2">
          <Radio size={11} className="shrink-0 text-emerald-400" />

          <span className="truncate text-[7px] font-bold tracking-[0.14em] text-emerald-300/80 sm:text-[8px]">
            GHOST / CAMERA TELEMETRY
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <motion.span
            animate={
              isFlying
                ? {
                    opacity: [1, 0.3, 1],
                    scale: [1, 1.3, 1],
                  }
                : { opacity: 1, scale: 1 }
            }
            transition={{
              duration: 1.2,
              repeat: isFlying ? Infinity : 0,
            }}
            className={`
              h-1.5 w-1.5 rounded-full
              ${
                isFlying
                  ? "bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
                  : "bg-emerald-400 shadow-[0_0_8px_#10b981]"
              }
            `}
          />

          <AnimatePresence mode="wait">
            <motion.span
              key={isFlying ? "moving" : "standby"}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              className={`
                text-[7px] font-bold tracking-wider sm:text-[8px]
                ${isFlying ? "text-cyan-300" : "text-emerald-300"}
              `}
            >
              {isFlying ? "CAMERA MOVING" : "CAMERA STANDBY"}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* ============================================
          CAMERA DIRECTION STRIP
      ============================================ */}

      <div
        className="
          flex items-center justify-between
          gap-2
          rounded-lg
          border border-emerald-400/10
          bg-[#04100d]/85
          px-2.5 py-1.5
          backdrop-blur-xl
        "
      >
        <div className="flex min-w-0 items-center gap-2">
          <Compass size={11} className="shrink-0 text-emerald-400" />

          <span className="truncate text-[7px] tracking-widest text-emerald-100/40">
            CAMERA DIRECTION
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <motion.div
            animate={{ rotate: normalizedHeading }}
            transition={{ duration: 0.35 }}
          >
            <Signal size={11} className="text-emerald-400" />
          </motion.div>

          <span className="font-mono text-[8px] font-bold tracking-wider text-emerald-300">
            {direction} / {Math.round(normalizedHeading)}°
          </span>
        </div>
      </div>
    </div>
  );
}
