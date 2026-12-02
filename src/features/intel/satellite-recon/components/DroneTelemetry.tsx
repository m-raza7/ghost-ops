import { useEffect, useState } from "react";
import { motion } from "motion/react";

import {
  Activity,
  Battery,
  BatteryCharging,
  Compass,
  Gauge,
  Navigation,
  Plane,
  Radio,
  Signal,
  Timer,
  Wind,
  Zap,
} from "lucide-react";

// =========================================================
// TYPES
// =========================================================

interface DroneTelemetryProps {
  altitude?: number;
  speed?: number;
  heading?: number;
  battery?: number;
  signalStrength?: number;
  flightTime?: string;
  temperature?: number;
  isConnected?: boolean;
  isFlying?: boolean;
}

interface TelemetryCardProps {
  label: string;
  value: string;
  unit?: string;
  icon: React.ReactNode;
  progress?: number;
  color?: "emerald" | "amber" | "red" | "cyan";
}

// =========================================================
// COLOR CONFIGURATION
// =========================================================

const colors = {
  emerald: {
    text: "text-emerald-400",
    bar: "bg-emerald-400",
    border: "border-emerald-400/20",
  },
  amber: {
    text: "text-amber-400",
    bar: "bg-amber-400",
    border: "border-amber-400/20",
  },
  red: {
    text: "text-red-400",
    bar: "bg-red-400",
    border: "border-red-400/20",
  },
  cyan: {
    text: "text-cyan-400",
    bar: "bg-cyan-400",
    border: "border-cyan-400/20",
  },
};

// =========================================================
// TELEMETRY CARD
// =========================================================

function TelemetryCard({
  label,
  value,
  unit,
  icon,
  progress,
  color = "emerald",
}: TelemetryCardProps) {
  const style = colors[color];

  return (
    <div
      className={`min-w-0 rounded-lg border ${style.border} bg-[#061719] p-3 transition duration-300 hover:bg-emerald-400/[0.04]`}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="truncate font-mono text-[8px] font-bold tracking-widest text-slate-500">
          {label}
        </span>

        <span className={style.text}>{icon}</span>
      </div>

      <div className="flex items-baseline gap-1">
        <motion.span
          key={value}
          initial={{ opacity: 0.5, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-mono text-xl font-bold tracking-tight text-white"
        >
          {value}
        </motion.span>

        {unit && (
          <span className="font-mono text-[8px] text-slate-500">{unit}</span>
        )}
      </div>

      {progress !== undefined && (
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${Math.min(100, Math.max(0, progress))}%`,
            }}
            transition={{ duration: 0.7 }}
            className={`h-full rounded-full ${style.bar}`}
          />
        </div>
      )}
    </div>
  );
}

// =========================================================
// BATTERY STATUS
// =========================================================

function BatteryStatus({ battery }: { battery: number }) {
  const color = battery <= 20 ? "red" : battery <= 40 ? "amber" : "emerald";

  const style = colors[color];

  return (
    <div className="rounded-lg border border-emerald-400/20 bg-[#061719] p-3">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BatteryCharging size={15} className={style.text} />

          <span className="font-mono text-[8px] font-bold tracking-widest text-slate-400">
            POWER SYSTEM
          </span>
        </div>

        <span className={`font-mono text-[10px] font-bold ${style.text}`}>
          {battery}%
        </span>
      </div>

      <div className="relative h-2 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          animate={{
            width: `${Math.min(100, Math.max(0, battery))}%`,
          }}
          transition={{ duration: 0.8 }}
          className={`h-full rounded-full ${style.bar}`}
        />
      </div>

      <div className="mt-2 flex items-center justify-between">
        <span className="font-mono text-[7px] text-slate-500">
          BATTERY CAPACITY
        </span>

        <span className="font-mono text-[7px] text-slate-500">
          {battery <= 20
            ? "LOW POWER"
            : battery <= 40
              ? "POWER WARNING"
              : "NORMAL"}
        </span>
      </div>
    </div>
  );
}

// =========================================================
// HEADING COMPASS
// =========================================================

function HeadingCompass({ heading }: { heading: number }) {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

  const normalizedHeading = ((heading % 360) + 360) % 360;

  const directionIndex = Math.round(normalizedHeading / 45) % 8;

  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-emerald-400/20 bg-[#061719] p-3">
      <div className="mb-3 flex w-full items-center justify-between">
        <div className="flex items-center gap-2">
          <Compass size={14} className="text-emerald-400" />

          <span className="font-mono text-[8px] font-bold tracking-widest text-slate-400">
            HEADING
          </span>
        </div>

        <span className="font-mono text-[8px] text-slate-500">MAGNETIC</span>
      </div>

      <div className="relative grid size-28 place-items-center rounded-full border border-emerald-400/20 bg-emerald-400/[0.025]">
        {/* Compass rings */}
        <div className="absolute inset-2 rounded-full border border-emerald-400/10" />

        <div className="absolute inset-5 rounded-full border border-emerald-400/10" />

        {/* Direction labels */}
        {directions.map((direction, index) => {
          const angle = index * 45 - 90;

          return (
            <span
              key={direction}
              className={`absolute font-mono text-[7px] ${
                directionIndex === index
                  ? "font-bold text-emerald-300"
                  : "text-slate-600"
              }`}
              style={{
                left: "50%",
                top: "50%",
                transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-45px) rotate(${-angle}deg)`,
              }}
            >
              {direction}
            </span>
          );
        })}

        {/* Rotating pointer */}
        <motion.div
          animate={{ rotate: normalizedHeading }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="relative h-16 w-1">
            <div className="absolute left-1/2 top-0 -translate-x-1/2 border-x-[5px] border-b-[13px] border-x-transparent border-b-emerald-400" />

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 border-x-[5px] border-t-[13px] border-x-transparent border-t-red-400/80" />
          </div>
        </motion.div>

        <div className="z-10 grid size-5 place-items-center rounded-full border border-emerald-300/40 bg-[#061719]">
          <div className="size-1.5 rounded-full bg-emerald-400" />
        </div>
      </div>

      <div className="mt-3 text-center">
        <p className="font-mono text-xl font-bold text-white">
          {normalizedHeading.toString().padStart(3, "0")}°
        </p>

        <p className="font-mono text-[8px] tracking-widest text-emerald-400">
          {directions[directionIndex]}
        </p>
      </div>
    </div>
  );
}

// =========================================================
// SIGNAL STATUS
// =========================================================

function SignalStatus({ signalStrength }: { signalStrength: number }) {
  const signalColor =
    signalStrength < 30
      ? "text-red-400"
      : signalStrength < 60
        ? "text-amber-400"
        : "text-emerald-400";

  return (
    <div className="flex items-center justify-between rounded-lg border border-emerald-400/20 bg-[#061719] p-3">
      <div className="flex items-center gap-2">
        <Radio size={15} className={signalColor} />

        <div>
          <p className="font-mono text-[8px] font-bold tracking-widest text-slate-400">
            COMMUNICATION LINK
          </p>

          <p className="mt-1 font-mono text-[7px] text-slate-600">
            TELEMETRY SIGNAL
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex h-6 items-end gap-0.5">
          {[25, 40, 55, 75, 100].map((level, index) => (
            <motion.div
              key={index}
              animate={{
                opacity: signalStrength >= level ? 1 : 0.2,
              }}
              className={`w-1.5 rounded-t-sm ${signalColor.replace(
                "text-",
                "bg-",
              )}`}
              style={{
                height: `${(index + 1) * 4}px`,
              }}
            />
          ))}
        </div>

        <span className={`font-mono text-[10px] font-bold ${signalColor}`}>
          {signalStrength}%
        </span>
      </div>
    </div>
  );
}

// =========================================================
// MAIN COMPONENT
// =========================================================

export function DroneTelemetry({
  altitude = 2500,
  speed = 72,
  heading = 132,
  battery = 87,
  signalStrength = 94,
  flightTime = "18:42",
  temperature = 24,
  isConnected = true,
  isFlying = true,
}: DroneTelemetryProps) {
  // Keep displayed readings synchronized with the props.
  const [lastUpdate, setLastUpdate] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    setLastUpdate(new Date().toLocaleTimeString());
  }, [altitude, speed, heading, battery, signalStrength]);

  const flightStatus = isFlying ? "AIRBORNE" : "STANDBY";

  return (
    <section className="w-full min-w-0 overflow-hidden rounded-xl border border-emerald-400/25 bg-[#061417]/95 shadow-[0_12px_35px_rgba(0,0,0,.3)]">
      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-400/20 px-3 py-3">
        <div className="flex items-center gap-2">
          <Activity size={16} className="text-emerald-400" />

          <div>
            <h3 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-white">
              FLIGHT TELEMETRY
            </h3>

            <p className="font-mono text-[7px] tracking-widest text-slate-500">
              GHOST UAV SYSTEM
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 font-mono text-[7px] text-emerald-300">
            {flightStatus}
          </span>

          <span
            className={`flex items-center gap-1.5 font-mono text-[8px] ${
              isConnected ? "text-emerald-400" : "text-red-400"
            }`}
          >
            <span
              className={`size-1.5 rounded-full ${
                isConnected
                  ? "bg-emerald-400 shadow-[0_0_8px_#34d399]"
                  : "bg-red-400"
              }`}
            />

            {isConnected ? "CONNECTED" : "OFFLINE"}
          </span>
        </div>
      </header>

      {/* ================================================= */}
      {/* TELEMETRY GRID */}
      {/* ================================================= */}

      <div className="space-y-3 p-3">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <TelemetryCard
            label="ALTITUDE"
            value={altitude.toLocaleString()}
            unit="m"
            icon={<Navigation size={15} />}
            color="emerald"
            progress={(altitude / 5000) * 100}
          />

          <TelemetryCard
            label="GROUND SPEED"
            value={speed.toString()}
            unit="km/h"
            icon={<Gauge size={15} />}
            color="cyan"
            progress={(speed / 120) * 100}
          />

          <TelemetryCard
            label="BATTERY"
            value={`${battery}`}
            unit="%"
            icon={<Battery size={15} />}
            color={battery <= 20 ? "red" : battery <= 40 ? "amber" : "emerald"}
            progress={battery}
          />

          <TelemetryCard
            label="TEMPERATURE"
            value={temperature.toString()}
            unit="°C"
            icon={<Wind size={15} />}
            color="amber"
          />
        </div>

        {/* ================================================= */}
        {/* COMPASS AND BATTERY */}
        {/* ================================================= */}

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <HeadingCompass heading={heading} />

          <div className="flex flex-col gap-2">
            <BatteryStatus battery={battery} />

            <SignalStatus signalStrength={signalStrength} />

            {/* FLIGHT TIME */}
            <div className="flex flex-1 items-center justify-between rounded-lg border border-emerald-400/20 bg-[#061719] p-3">
              <div className="flex items-center gap-2">
                <Timer size={15} className="text-cyan-400" />

                <div>
                  <p className="font-mono text-[8px] font-bold tracking-widest text-slate-400">
                    FLIGHT DURATION
                  </p>

                  <p className="mt-1 font-mono text-[7px] text-slate-600">
                    SESSION TIME
                  </p>
                </div>
              </div>

              <span className="font-mono text-lg font-bold text-white">
                {flightTime}
              </span>
            </div>
          </div>
        </div>

        {/* ================================================= */}
        {/* SYSTEM STATUS */}
        {/* ================================================= */}

        <div className="rounded-lg border border-emerald-400/15 bg-[#031114] p-3">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[8px] font-bold tracking-widest text-slate-400">
              SYSTEM DIAGNOSTICS
            </span>

            <span className="font-mono text-[7px] text-slate-600">
              LAST UPDATE: {lastUpdate}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              {
                label: "FLIGHT CONTROL",
                status: isConnected ? "ONLINE" : "OFFLINE",
                active: isConnected,
              },
              {
                label: "CAMERA",
                status: "READY",
                active: true,
              },
              {
                label: "GPS",
                status: isConnected ? "LOCKED" : "NO SIGNAL",
                active: isConnected,
              },
              {
                label: "POWER",
                status: battery > 20 ? "NORMAL" : "LOW",
                active: battery > 20,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 rounded border border-white/5 bg-white/[0.02] px-2 py-2"
              >
                <span
                  className={`size-1.5 shrink-0 rounded-full ${
                    item.active ? "bg-emerald-400" : "bg-red-400"
                  }`}
                />

                <div className="min-w-0">
                  <p className="truncate font-mono text-[7px] text-slate-500">
                    {item.label}
                  </p>

                  <p
                    className={`mt-0.5 font-mono text-[8px] font-bold ${
                      item.active ? "text-emerald-300" : "text-red-400"
                    }`}
                  >
                    {item.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================================================= */}
        {/* FOOTER */}
        {/* ================================================= */}

        <div className="flex items-center justify-between gap-2 border-t border-emerald-400/10 pt-2">
          <div className="flex items-center gap-1.5">
            <Zap size={11} className="text-emerald-400" />

            <span className="font-mono text-[7px] tracking-widest text-slate-500">
              UAV TELEMETRY
            </span>
          </div>

          <span className="font-mono text-[7px] text-amber-400">
            SIMULATED READINGS
          </span>
        </div>
      </div>
    </section>
  );
}

export default DroneTelemetry;
