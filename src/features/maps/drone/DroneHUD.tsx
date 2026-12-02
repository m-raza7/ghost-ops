import { motion, AnimatePresence } from "motion/react";

import {
  Activity,
  Aperture,
  Crosshair,
  Radio,
  Scan,
  Signal,
  Target,
  Camera,
  Satellite,
  Waves,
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
      <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-emerald-400/60" />

      <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-emerald-400/60" />

      <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-emerald-400/60" />

      <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-emerald-400/60" />
    </>
  );
}

// =====================================================
// RADAR SWEEP
// =====================================================

function RadarSweep() {
  return (
    <motion.div
      className="
        absolute inset-[3px]
        overflow-hidden rounded-full
      "
      animate={{
        rotate: 360,
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <div
        className="
          absolute right-1/2 top-1/2
          h-1/2 w-1/2
          origin-bottom-right
          bg-gradient-to-tr
          from-transparent
          via-emerald-400/10
          to-emerald-400/45
        "
        style={{
          clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
        }}
      />
    </motion.div>
  );
}

// =====================================================
// CENTER CAMERA RETICLE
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
        initial={{
          scale: 0.65,
          opacity: 0,
        }}
        animate={{
          scale: 1,
          opacity: 1,
        }}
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
        {/* RADAR BACKGROUND */}

        <div
          className="
            absolute inset-[-22px]
            rounded-full
            border border-emerald-400/[0.08]
          "
        />

        <div
          className="
            absolute inset-[-11px]
            rounded-full
            border border-dashed
            border-emerald-400/15
          "
        />

        {/* RADAR SCAN */}

        <RadarSweep />

        {/* OUTER ROTATING RING */}

        <motion.div
          animate={{
            rotate: 360,
          }}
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
          animate={{
            rotate: -360,
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
            absolute inset-[24px]
            rounded-full
            border border-emerald-400/35
          "
        />

        {/* CENTER CIRCLE */}

        <div
          className="
            absolute inset-[32px]
            rounded-full
            border border-emerald-400/55
          "
        />

        {/* CROSSHAIR */}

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

        {/* TARGET MARKERS */}

        <span className="absolute -top-[9px] left-1/2 h-[9px] w-px -translate-x-1/2 bg-emerald-400" />

        <span className="absolute -bottom-[9px] left-1/2 h-[9px] w-px -translate-x-1/2 bg-emerald-400" />

        <span className="absolute -left-[9px] top-1/2 h-px w-[9px] -translate-y-1/2 bg-emerald-400" />

        <span className="absolute -right-[9px] top-1/2 h-px w-[9px] -translate-y-1/2 bg-emerald-400" />

        {/* CENTER LABEL */}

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
          CAMERA CENTER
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
          OPTICAL SCAN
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
          flex h-[110px] w-[30px]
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

        {Array.from({ length: 9 }).map((_, index) => (
          <span
            key={index}
            className="
              absolute left-1/2
              h-px w-[9px]
              -translate-x-1/2
              bg-emerald-400/60
            "
            style={{
              top: `${10 + index * 10}%`,
            }}
          />
        ))}

        {/* MOVING OPTICS MARKER */}

        <motion.div
          animate={{
            top: ["15%", "80%", "15%"],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute left-1/2
            h-[8px] w-[15px]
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

      <motion.span
        animate={{
          opacity: [0.3, 1, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="font-mono text-[6px] text-emerald-400"
      >
        SCANNING
      </motion.span>
    </div>
  );
}

// =====================================================
// SIGNAL WAVEFORM
// =====================================================

function SignalWaveform() {
  const bars = [8, 14, 20, 12, 25, 16, 30, 18, 12, 24, 16, 29, 13, 20, 9];

  return (
    <div className="flex h-7 items-center gap-[3px]">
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
            opacity: [0.45, 1, 0.65],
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
// SYSTEM MODULES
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
      {systemModules.map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.div
            key={item.label}
            initial={{
              opacity: 0,
              y: 8,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: index * 0.1,
            }}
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
          </motion.div>
        );
      })}

      {/* CAMERA STATE */}

      <div className="flex min-w-[100px] items-center gap-2 px-2 py-1.5">
        <motion.span
          animate={{
            opacity: isFlying ? [1, 0.3, 1] : 1,
            scale: isFlying ? [1, 1.25, 1] : 1,
          }}
          transition={{
            duration: 1,
            repeat: isFlying ? Infinity : 0,
          }}
          className={`
            h-1.5 w-1.5 rounded-full
            ${
              isFlying
                ? "bg-amber-400"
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
// CAMERA TRACKING INDICATOR
// =====================================================

function CameraTracking() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 15,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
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

      <div className="ml-1 h-1 w-1 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
    </motion.div>
  );
}

// =====================================================
// FLIGHT STATUS
// =====================================================

function FlightStatus({ isFlying }: { isFlying: boolean }) {
  return (
    <AnimatePresence mode="wait">
      {isFlying && (
        <motion.div
          key="flying"
          initial={{
            opacity: 0,
            y: -12,
            scale: 0.95,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: -12,
          }}
          className="
            absolute left-1/2 top-[70px]
            -translate-x-1/2
            flex items-center gap-2
            rounded-md
            border border-amber-400/25
            bg-[#080d09]/90
            px-3 py-1.5
            backdrop-blur-xl
          "
        >
          <Aperture size={10} className="text-amber-400" />

          <span className="font-mono text-[7px] tracking-widest text-amber-300">
            CAMERA IN MOTION
          </span>

          <motion.span
            animate={{
              opacity: [1, 0.2, 1],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
            }}
            className="h-1.5 w-1.5 rounded-full bg-amber-400"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// =====================================================
// TOP SYSTEM STATUS
// =====================================================

function TopSystemStatus() {
  return (
    <div
      className="
        pointer-events-none
        absolute left-1/2 top-4
        hidden -translate-x-1/2
        items-center gap-4
        rounded-lg
        border border-emerald-400/15
        bg-[#030b09]/75
        px-3 py-2
        backdrop-blur-xl
        md:flex
      "
    >
      <div className="flex items-center gap-2">
        <Satellite size={12} className="text-emerald-400" />

        <span className="font-mono text-[7px] tracking-widest text-emerald-300">
          UAV SYSTEM
        </span>
      </div>

      <div className="h-4 w-px bg-white/10" />

      <div className="flex items-center gap-2">
        <Waves size={12} className="text-emerald-400" />

        <span className="font-mono text-[7px] tracking-widest text-white/55">
          SIGNAL ACTIVE
        </span>
      </div>

      <SignalWaveform />
    </div>
  );
}

// =====================================================
// DRONE HUD
// =====================================================

export function DroneHUD({ isFlying, onFullscreen }: DroneHUDProps) {
  // Fullscreen action is handled by DroneView's
  // top-right status panel. Preserve prop compatibility.
  void onFullscreen;

  return (
    <div
      className="
        pointer-events-none
        absolute inset-0
        z-10 overflow-hidden
      "
    >
      {/* ============================================
          CORNER FRAME
      ============================================ */}

      <CornerBrackets />

      {/* ============================================
          TOP SYSTEM STATUS
      ============================================ */}

      <TopSystemStatus />

      {/* ============================================
          CENTRAL CAMERA RETICLE
      ============================================ */}

      <TargetingReticle />

      {/* ============================================
          LEFT OPTICS SCANNER
      ============================================ */}

      <OpticsIndicator />

      {/* ============================================
          BOTTOM SYSTEM MODULES
      ============================================ */}

      <SystemModules isFlying={isFlying} />

      {/* ============================================
          CAMERA TRACKING
      ============================================ */}

      <CameraTracking />

      {/* ============================================
          FLIGHT STATUS
      ============================================ */}

      <FlightStatus isFlying={isFlying} />

      {/* ============================================
          BOTTOM LEFT RECORDING STATUS
      ============================================ */}

      <div
        className="
          pointer-events-none
          absolute bottom-[88px] left-4
          hidden items-center gap-2
          sm:flex
        "
      >
        <motion.span
          animate={{
            opacity: [1, 0.3, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          className="
            h-1.5 w-1.5 rounded-full
            bg-red-400
            shadow-[0_0_8px_#f87171]
          "
        />

        <Camera size={10} className="text-white/50" />

        <span className="font-mono text-[6px] tracking-widest text-white/50">
          SIMULATION FEED
        </span>
      </div>
    </div>
  );
}
