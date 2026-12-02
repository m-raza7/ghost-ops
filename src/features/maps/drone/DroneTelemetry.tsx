import { useEffect, useState } from "react";

import { AnimatePresence, motion } from "motion/react";

import {
  Activity,
  Compass,
  Gauge,
  Radio,
  Signal,
  Navigation,
  Satellite,
  Clock3,
  Waves,
} from "lucide-react";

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

function formatDuration(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  return [hours, minutes, remainingSeconds]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");
}

// =====================================================
// ANIMATED NUMBER
// =====================================================

function AnimatedValue({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={value}
        initial={{
          opacity: 0,
          y: 5,
          filter: "blur(3px)",
        }}
        animate={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
        }}
        exit={{
          opacity: 0,
          y: -5,
        }}
        transition={{
          duration: 0.2,
        }}
        className={className}
      >
        {value}
      </motion.span>
    </AnimatePresence>
  );
}

// =====================================================
// CIRCULAR GAUGE
// =====================================================

function CircularGauge({
  progress,
  color = "#34d399",
}: {
  progress: number;
  color?: string;
}) {
  const safeProgress = Math.max(0, Math.min(100, progress));

  const circumference = 2 * Math.PI * 15;

  return (
    <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0">
      <circle
        cx="18"
        cy="18"
        r="15"
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="2.5"
      />

      <motion.circle
        cx="18"
        cy="18"
        r="15"
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{
          strokeDashoffset: circumference,
        }}
        animate={{
          strokeDashoffset:
            circumference - (safeProgress / 100) * circumference,
        }}
        transition={{
          duration: 0.6,
          ease: "easeOut",
        }}
        transform="rotate(-90 18 18)"
        style={{
          filter: `drop-shadow(0 0 3px ${color})`,
        }}
      />
    </svg>
  );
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
  const hexColor = color.includes("cyan")
    ? "#67e8f9"
    : color.includes("amber")
      ? "#fbbf24"
      : "#34d399";

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 14,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.45,
        delay,
        ease: "easeOut",
      }}
      whileHover={{
        y: -3,
        borderColor: "rgba(52,211,153,0.45)",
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

      {/* HEADER */}

      <div className="flex items-center justify-between gap-1.5">
        <p className="truncate text-[7px] font-bold tracking-[0.16em] text-emerald-100/50 sm:text-[8px]">
          {label}
        </p>

        <Icon size={12} className={`shrink-0 ${color}`} />
      </div>

      {/* VALUE AND GAUGE */}

      <div className="mt-2 flex items-center justify-between gap-1">
        <AnimatedValue
          value={value}
          className={`
            min-w-0 truncate
            font-mono
            text-[11px]
            font-bold
            tracking-[0.08em]
            sm:text-xs
            ${color}
          `}
        />

        <CircularGauge progress={progress} color={hexColor} />
      </div>

      {/* DETAIL */}

      <p className="mt-1 truncate text-[6px] tracking-[0.12em] text-emerald-100/35 sm:text-[7px]">
        {detail}
      </p>

      {/* PROGRESS BAR */}

      <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          animate={{
            width: `${Math.max(0, Math.min(100, progress))}%`,
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
          className="h-full rounded-full bg-emerald-400/80 shadow-[0_0_8px_rgba(52,211,153,0.4)]"
        />
      </div>
    </motion.div>
  );
}

// =====================================================
// SIGNAL WAVEFORM
// =====================================================

function SignalWaveform() {
  const bars = [7, 13, 18, 10, 24, 15, 26, 12, 19, 9, 23, 14, 20, 11, 7];

  return (
    <div className="flex h-6 items-center gap-[3px]">
      {bars.map((height, index) => (
        <motion.span
          key={index}
          className="
            w-[2px] rounded-full
            bg-emerald-400
            shadow-[0_0_5px_rgba(52,211,153,0.5)]
          "
          animate={{
            height: [height * 0.35, height, height * 0.55],
            opacity: [0.4, 1, 0.6],
          }}
          transition={{
            duration: 0.6 + (index % 4) * 0.15,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
            delay: index * 0.035,
          }}
        />
      ))}
    </div>
  );
}

// =====================================================
// DIRECTION COMPASS
// =====================================================

function DirectionCompass({ heading }: { heading: number }) {
  const normalizedHeading = ((heading % 360) + 360) % 360;

  const direction = getDirection(normalizedHeading);

  return (
    <div
      className="
        flex items-center justify-between
        gap-3 rounded-lg
        border border-emerald-400/15
        bg-[#04100d]/95
        px-3 py-2
      "
    >
      <div className="flex min-w-0 items-center gap-2">
        <Compass size={13} className="shrink-0 text-emerald-400" />

        <div>
          <p className="text-[7px] tracking-widest text-emerald-100/40">
            CAMERA DIRECTION
          </p>

          <p className="mt-1 font-mono text-[9px] font-bold text-emerald-300">
            {direction} / {Math.round(normalizedHeading)}°
          </p>
        </div>
      </div>

      {/* COMPASS DIAL */}

      <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400/20">
        <motion.div
          animate={{
            rotate: -normalizedHeading,
          }}
          transition={{
            duration: 0.5,
            ease: "easeOut",
          }}
          className="absolute inset-0"
        >
          <span className="absolute left-1/2 top-0 -translate-x-1/2 text-[6px] font-bold text-emerald-400">
            N
          </span>

          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[5px] text-white/30">
            S
          </span>

          <span className="absolute left-0 top-1/2 -translate-y-1/2 text-[5px] text-white/30">
            W
          </span>

          <span className="absolute right-0 top-1/2 -translate-y-1/2 text-[5px] text-white/30">
            E
          </span>
        </motion.div>

        <Navigation size={15} className="relative z-10 text-emerald-300" />
      </div>
    </div>
  );
}

// =====================================================
// FLIGHT DURATION
// =====================================================

function FlightDuration({ isFlying }: { isFlying: boolean }) {
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!isFlying) return;

    const interval = window.setInterval(() => {
      setDuration((previous) => previous + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isFlying]);

  return (
    <div
      className="
      flex items-center justify-between
      rounded-lg border border-emerald-400/15
      bg-[#04100d]/95 px-3 py-2
    "
    >
      <div className="flex items-center gap-2">
        <Clock3 size={12} className="text-emerald-400" />

        <span className="text-[7px] tracking-widest text-emerald-100/45">
          SESSION DURATION
        </span>
      </div>

      <span className="font-mono text-[9px] font-bold tracking-wider text-emerald-300">
        {formatDuration(duration)}
      </span>
    </div>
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

  const safePitch = Math.max(0, Math.min(85, Math.abs(pitch)));

  // These are visual indicators, not real sensor readings.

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
          TELEMETRY HEADER
      ============================================ */}

      <div className="flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <Activity size={12} className="text-emerald-400" />

          <span className="text-[8px] font-black tracking-[0.18em] text-emerald-300">
            LIVE TELEMETRY
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <motion.span
            animate={{
              opacity: [1, 0.3, 1],
            }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
            }}
            className="h-1.5 w-1.5 rounded-full bg-emerald-400"
          />

          <span className="text-[7px] tracking-widest text-emerald-400/70">
            LOCAL SIMULATION
          </span>
        </div>
      </div>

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
          CAMERA DIRECTION
      ============================================ */}

      <DirectionCompass heading={normalizedHeading} />

      {/* ============================================
          GHOST SYSTEM STATUS
      ============================================ */}

      <div
        className="
          flex min-h-[30px]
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
                : {
                    opacity: 1,
                    scale: 1,
                  }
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
              initial={{
                opacity: 0,
                y: 3,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -3,
              }}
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
          SIGNAL AND FLIGHT DURATION
      ============================================ */}

      <div className="grid grid-cols-2 gap-1.5">
        {/* SIGNAL */}

        <div
          className="
          flex items-center justify-between
          gap-2 rounded-lg
          border border-emerald-400/10
          bg-[#04100d]/90
          px-2.5 py-2
        "
        >
          <div className="flex items-center gap-2">
            <Waves size={11} className="text-emerald-400" />

            <span className="text-[7px] tracking-widest text-emerald-100/45">
              SIGNAL
            </span>
          </div>

          <SignalWaveform />
        </div>

        {/* DURATION */}

        <FlightDuration isFlying={isFlying} />
      </div>

      {/* ============================================
          FOOTER
      ============================================ */}

      <div
        className="
        flex items-center justify-between
        px-1 pt-0.5
      "
      >
        <span className="text-[6px] tracking-widest text-white/25">
          GHOST AERIAL MONITORING SYSTEM
        </span>

        <div className="flex items-center gap-1">
          <Satellite size={9} className="text-emerald-400/60" />

          <span className="text-[6px] tracking-widest text-emerald-400/50">
            LOCAL ENGINE
          </span>
        </div>
      </div>
    </div>
  );
}
