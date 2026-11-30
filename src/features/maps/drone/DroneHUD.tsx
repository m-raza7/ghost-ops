import { motion } from "motion/react";

import {
  Activity,
  Aperture,
  Crosshair,
  Radio,
  Scan,
  Signal,
  Target,
} from "lucide-react";

// =====================================================
// TYPES
// =====================================================

interface DroneHUDProps {
  isFlying: boolean;
  onFullscreen: () => void;
}

// =====================================================
// SYSTEM MODULES
// =====================================================

const systemModules = [
  {
    icon: Radio,
    label: "FEED",
    value: "SIMULATED",
  },
  {
    icon: Scan,
    label: "OPTICS",
    value: "3D AERIAL",
  },
  {
    icon: Activity,
    label: "ENGINE",
    value: "MAPLIBRE",
  },
  {
    icon: Signal,
    label: "LINK",
    value: "LOCAL SIM",
  },
];

// =====================================================
// CORNER DECORATION
// =====================================================

function CornerBrackets() {
  return (
    <>
      <span className="absolute left-0 top-0 h-2 w-2 border-l border-t border-emerald-400/50" />
      <span className="absolute right-0 top-0 h-2 w-2 border-r border-t border-emerald-400/50" />
      <span className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-emerald-400/50" />
      <span className="absolute bottom-0 right-0 h-2 w-2 border-b border-r border-emerald-400/50" />
    </>
  );
}

// =====================================================
// CENTER TARGETING SYSTEM
// =====================================================

function TargetingReticle() {
  return (
    <div
      className="
        pointer-events-none
        absolute inset-0
        flex items-center justify-center
      "
    >
      <motion.div
        initial={{ scale: 0.65, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          duration: 0.9,
          ease: "easeOut",
        }}
        className="
          relative
          h-[104px] w-[104px]
          sm:h-[124px] sm:w-[124px]
          lg:h-[116px] lg:w-[116px]
        "
      >
        {/* OUTER DOTTED RING */}

        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
            absolute inset-0
            rounded-full
            border border-dashed
            border-emerald-400/45
          "
        />

        {/* SECOND RING */}

        <div
          className="
            absolute inset-[9px]
            rounded-full
            border border-emerald-400/20
          "
        />

        {/* INNER ROTATING RING */}

        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
            absolute inset-[24px]
            rounded-full
            border border-emerald-400/25
          "
        />

        {/* CENTER TARGET CIRCLE */}

        <div
          className="
            absolute inset-[32px]
            rounded-full
            border border-emerald-400/55
          "
        />

        {/* CENTER CROSSHAIR */}

        <Crosshair
          size={27}
          strokeWidth={0.8}
          className="
            absolute left-1/2 top-1/2
            -translate-x-1/2 -translate-y-1/2
            text-emerald-300/90
          "
        />

        {/* CENTER PULSE */}

        <motion.span
          animate={{
            scale: [0.75, 1.35, 0.75],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute left-1/2 top-1/2
            h-2 w-2
            -translate-x-1/2 -translate-y-1/2
            rounded-full
            bg-emerald-300
            shadow-[0_0_12px_#34d399]
          "
        />

        {/* TOP MARKER */}

        <span className="absolute -top-[9px] left-1/2 h-[9px] w-px -translate-x-1/2 bg-emerald-400" />

        {/* BOTTOM MARKER */}

        <span className="absolute -bottom-[9px] left-1/2 h-[9px] w-px -translate-x-1/2 bg-emerald-400" />

        {/* LEFT MARKER */}

        <span className="absolute -left-[9px] top-1/2 h-px w-[9px] -translate-y-1/2 bg-emerald-400" />

        {/* RIGHT MARKER */}

        <span className="absolute -right-[9px] top-1/2 h-px w-[9px] -translate-y-1/2 bg-emerald-400" />

        {/* TARGET LABEL */}

        <span
          className="
            absolute -top-[19px] left-1/2
            -translate-x-1/2
            whitespace-nowrap
            font-mono text-[6px]
            font-bold tracking-widest
            text-emerald-400
          "
        >
          CENTER
        </span>

        <span
          className="
            absolute -bottom-[23px] left-1/2
            -translate-x-1/2
            whitespace-nowrap
            font-mono text-[6px]
            font-bold tracking-widest
            text-emerald-400/80
          "
        >
          TARGETING
        </span>
      </motion.div>
    </div>
  );
}

// =====================================================
// LEFT OPTICS INDICATOR
// =====================================================

function OpticsIndicator() {
  return (
    <div
      className="
        pointer-events-none
        absolute left-4 top-1/2
        hidden -translate-y-1/2
        flex-col items-center gap-3
        sm:flex
        lg:left-5
      "
    >
      <div
        className="
          relative
          flex h-[90px] w-[26px]
          items-center justify-center
          overflow-hidden
          rounded-md
          border border-emerald-400/20
          bg-[#030b09]/75
          backdrop-blur-md
        "
      >
        {/* VERTICAL TRACK */}

        <div className="absolute inset-y-3 left-1/2 w-px -translate-x-1/2 bg-emerald-400/30" />

        {/* TICK MARKS */}

        {Array.from({ length: 7 }).map((_, index) => (
          <span
            key={index}
            className="
              absolute left-1/2
              h-px w-[7px]
              -translate-x-1/2
              bg-emerald-400/60
            "
            style={{
              top: `${13 + index * 12}%`,
            }}
          />
        ))}

        {/* MOVING OPTICS MARKER */}

        <motion.div
          animate={{
            top: ["22%", "72%", "22%"],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute left-1/2
            h-[7px] w-[13px]
            -translate-x-1/2
            rounded-sm
            bg-emerald-400
            shadow-[0_0_10px_#10b981]
          "
        />
      </div>

      <span className="font-mono text-[6px] tracking-widest text-emerald-400/70">
        OPTICS
      </span>
    </div>
  );
}

// =====================================================
// BOTTOM SYSTEM MODULES
// =====================================================

function SystemModules({ isFlying }: { isFlying: boolean }) {
  return (
    <div
      className="
        pointer-events-none
        absolute bottom-[44px] left-3
        hidden
        max-w-[calc(100%-24px)]
        items-center
        gap-[3px]
        overflow-hidden
        rounded-lg
        border border-emerald-400/15
        bg-[#030b09]/90
        px-1 py-1
        backdrop-blur-xl
        sm:flex
        lg:left-4
      "
    >
      {systemModules.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="
              relative flex min-w-[72px]
              items-center gap-2
              border-r border-emerald-400/15
              px-2 py-1.5
              last:border-r-0
            "
          >
            <Icon size={11} className="shrink-0 text-emerald-400" />

            <div>
              <p className="text-[6px] tracking-widest text-white/40">
                {item.label}
              </p>

              <p className="mt-1 text-[7px] font-bold tracking-wide text-emerald-300">
                {item.value}
              </p>
            </div>
          </div>
        );
      })}

      {/* CAMERA STATE */}

      <div className="flex min-w-[100px] items-center gap-2 px-2 py-1.5">
        <span
          className={`
            h-1.5 w-1.5 rounded-full
            ${
              isFlying
                ? "animate-pulse bg-amber-400"
                : "bg-emerald-400 shadow-[0_0_8px_#10b981]"
            }
          `}
        />

        <div>
          <p className="text-[6px] tracking-widest text-white/40">
            CAMERA STATE
          </p>

          <p className="mt-1 text-[7px] font-bold tracking-wide text-emerald-300">
            {isFlying ? "IN MOTION" : "STANDBY"}
          </p>
        </div>
      </div>
    </div>
  );
}

// =====================================================
// DRONE HUD
// =====================================================

export function DroneHUD({ isFlying, onFullscreen }: DroneHUDProps) {
  // Fullscreen control is handled by DroneView's top-right
  // status panel. Keep this prop for component compatibility.
  void onFullscreen;

  return (
    <div
      className="
        pointer-events-none
        absolute inset-0
        z-10 overflow-hidden
      "
    >
      {/* CENTRAL TARGETING RETICLE */}

      <TargetingReticle />

      {/* LEFT OPTICS */}

      <OpticsIndicator />

      {/* BOTTOM SYSTEM STRIP */}

      <SystemModules isFlying={isFlying} />

      {/* BOTTOM-RIGHT CAMERA TRACKING */}

      <div
        className="
          pointer-events-none
          absolute bottom-[45px] right-4
          hidden items-center gap-2
          rounded-md
          border border-emerald-400/15
          bg-[#030b09]/80
          px-2 py-1.5
          backdrop-blur-md
          lg:flex
        "
      >
        <Target size={11} className="text-emerald-400" />

        <span className="font-mono text-[6px] tracking-widest text-emerald-300/70">
          CAMERA TRACKING
        </span>
      </div>

      {/* FLYING INDICATOR */}

      {isFlying && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="
            absolute left-1/2 top-[70px]
            -translate-x-1/2
            flex items-center gap-2
            rounded-md
            border border-amber-400/25
            bg-[#080d09]/90
            px-3 py-1.5
          "
        >
          <Aperture size={10} className="text-amber-400" />

          <span className="font-mono text-[7px] tracking-widest text-amber-300">
            CAMERA IN MOTION
          </span>
        </motion.div>
      )}
    </div>
  );
}
