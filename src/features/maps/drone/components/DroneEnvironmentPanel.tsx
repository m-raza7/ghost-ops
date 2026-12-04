import { useMemo } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Check,
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  Moon,
  RotateCcw,
  Snowflake,
  Sun,
  Trees,
  Wind,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";

import type {
  DroneEnvironment,
  DroneEnvironmentPanelProps,
} from "../../types/drone.types";

import {
  DRONE_ENVIRONMENTS,
  DRONE_ENVIRONMENT_COLORS,
} from "../../config/droneEnvironments";

// =====================================================
// ENVIRONMENT ICONS
// =====================================================

const ENVIRONMENT_ICONS: Record<DroneEnvironment, LucideIcon> = {
  clear: Sun,
  fog: CloudFog,
  rain: CloudRain,
  snow: Snowflake,
  desert: Wind,
  forest: Trees,
  night: Moon,
  storm: CloudLightning,
};

const ENVIRONMENT_DESCRIPTIONS: Record<DroneEnvironment, string> = {
  clear: "Clear visibility and normal conditions",
  fog: "Reduced visibility with dense fog",
  rain: "Rainfall and wet atmospheric conditions",
  snow: "Snowfall with cold weather conditions",
  desert: "Dry conditions with dust and heat haze",
  forest: "Forest atmosphere with drifting leaves",
  night: "Low-light nighttime environment",
  storm: "Heavy rainfall and storm conditions",
};

// =====================================================
// COLOR HELPER
// =====================================================

function getEnvironmentColor(environment: DroneEnvironment): string {
  const colors = DRONE_ENVIRONMENT_COLORS[environment];

  // The config returns a DroneEnvironmentColors object.
  // Extract its primary CSS color instead of using the object.
  return colors.primary;
}

// =====================================================
// ENVIRONMENT CARD
// =====================================================

interface EnvironmentCardProps {
  environment: DroneEnvironment;
  label: string;
  active: boolean;
  onClick: () => void;
}

function EnvironmentCard({
  environment,
  label,
  active,
  onClick,
}: EnvironmentCardProps) {
  const Icon = ENVIRONMENT_ICONS[environment];
  const color = getEnvironmentColor(environment);
  const description = ENVIRONMENT_DESCRIPTIONS[environment];

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.025 }}
      whileTap={{ scale: 0.97 }}
      aria-pressed={active}
      title={description}
      className={`
        relative flex min-w-0 items-center gap-2 rounded-lg border p-2
        text-left transition-colors duration-200
        ${
          active
            ? "border-emerald-400/50 bg-emerald-500/10 shadow-[0_0_15px_rgba(16,185,129,0.08)]"
            : "border-emerald-500/10 bg-[#091a13] hover:border-emerald-500/30 hover:bg-emerald-500/[0.05]"
        }
      `}
    >
      <div
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border"
        style={{
          color,
          borderColor: `${color}45`,
          backgroundColor: `${color}12`,
        }}
      >
        <Icon size={15} />
      </div>

      <div className="min-w-0 flex-1">
        <p
          className={`truncate text-[9px] font-bold tracking-wide ${
            active ? "text-emerald-300" : "text-emerald-100/65"
          }`}
        >
          {label}
        </p>

        <p className="mt-0.5 text-[7px] text-emerald-100/35">
          {active ? "ACTIVE MODE" : "SELECT MODE"}
        </p>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-[#06140f]"
          >
            <Check size={10} strokeWidth={3} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

// =====================================================
// ENVIRONMENT PANEL
// =====================================================

export function DroneEnvironmentPanel({
  activeEnvironment,
  intensity = 50,
  onChange,
  onIntensityChange,
}: DroneEnvironmentPanelProps) {
  const reducedMotion = useReducedMotion();

  const safeIntensity = Math.max(
    0,
    Math.min(100, Number.isFinite(intensity) ? intensity : 50),
  );

  const selectedEnvironment = useMemo(
    () => DRONE_ENVIRONMENTS.find((item) => item.id === activeEnvironment),
    [activeEnvironment],
  );

  const activeColor = getEnvironmentColor(activeEnvironment);

  const handleReset = () => {
    onChange("clear");
    onIntensityChange?.(0);
  };

  return (
    <div className="space-y-4">
      {/* CURRENT ENVIRONMENT */}

      <div className="rounded-xl border border-emerald-500/20 bg-[#091c15] p-3">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cloud size={13} className="text-emerald-400" />

            <span className="text-[8px] font-bold tracking-[1px] text-emerald-100/50">
              CURRENT ENVIRONMENT
            </span>
          </div>

          <span className="flex items-center gap-1 text-[7px] font-bold text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            LIVE
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeEnvironment}
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="flex items-center gap-3"
          >
            <div
              className="flex h-11 w-11 items-center justify-center rounded-xl border"
              style={{
                color: activeColor,
                borderColor: `${activeColor}55`,
                backgroundColor: `${activeColor}15`,
              }}
            >
              {(() => {
                const Icon = ENVIRONMENT_ICONS[activeEnvironment];
                return <Icon size={22} />;
              })()}
            </div>

            <div className="min-w-0">
              <h3 className="text-sm font-black tracking-wide text-emerald-200">
                {selectedEnvironment?.label ?? activeEnvironment.toUpperCase()}
              </h3>

              <p className="mt-1 text-[8px] leading-relaxed text-emerald-100/45">
                {ENVIRONMENT_DESCRIPTIONS[activeEnvironment]}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ENVIRONMENT SELECTION */}

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[8px] font-bold tracking-[1px] text-emerald-100/50">
            SELECT ENVIRONMENT
          </span>

          <span className="text-[8px] text-emerald-500/50">
            {DRONE_ENVIRONMENTS.length} MODES
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {DRONE_ENVIRONMENTS.map((item) => (
            <EnvironmentCard
              key={item.id}
              environment={item.id}
              label={item.label}
              active={activeEnvironment === item.id}
              onClick={() => onChange(item.id)}
            />
          ))}
        </div>
      </div>

      {/* ENVIRONMENT INTENSITY */}

      <div className="rounded-xl border border-emerald-500/15 bg-[#091a13] p-3">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={12} className="text-emerald-400" />

            <span className="text-[8px] font-bold tracking-[1px] text-emerald-100/55">
              EFFECT INTENSITY
            </span>
          </div>

          <span className="font-mono text-xs font-black text-emerald-300">
            {safeIntensity}%
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={safeIntensity}
          onChange={(event) => onIntensityChange?.(Number(event.target.value))}
          aria-label="Environment effect intensity"
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-emerald-950 accent-emerald-400"
          style={{
            background: `linear-gradient(to right, #34d399 ${safeIntensity}%, #123126 ${safeIntensity}%)`,
          }}
        />

        <div className="mt-2 flex justify-between text-[7px] font-semibold tracking-wider text-emerald-100/35">
          <span>LOW</span>
          <span>MEDIUM</span>
          <span>MAXIMUM</span>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-emerald-500/10 pt-2">
          <span className="text-[8px] text-emerald-100/40">
            Visual effect strength
          </span>

          <span className="text-[8px] font-bold text-emerald-300">
            {safeIntensity === 0
              ? "DISABLED"
              : safeIntensity < 35
                ? "LOW"
                : safeIntensity < 70
                  ? "MODERATE"
                  : "HIGH"}
          </span>
        </div>
      </div>

      {/* RESET ENVIRONMENT */}

      <motion.button
        type="button"
        whileHover={reducedMotion ? undefined : { scale: 1.015 }}
        whileTap={reducedMotion ? undefined : { scale: 0.98 }}
        onClick={handleReset}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-500/15 bg-emerald-500/[0.04] px-3 py-2.5 text-[8px] font-bold tracking-[1px] text-emerald-300/70 transition-colors hover:border-emerald-400/35 hover:bg-emerald-500/10 hover:text-emerald-200"
      >
        <RotateCcw size={12} />
        RESET ENVIRONMENT
      </motion.button>

      {/* SYSTEM STATUS */}

      <div className="flex items-center justify-between px-1">
        <span className="text-[7px] tracking-wider text-emerald-100/30">
          GHOST ATMOSPHERE SYSTEM
        </span>

        <span className="flex items-center gap-1 text-[7px] font-bold text-emerald-400/70">
          <span className="h-1 w-1 rounded-full bg-emerald-400" />
          READY
        </span>
      </div>
    </div>
  );
}

export default DroneEnvironmentPanel;
