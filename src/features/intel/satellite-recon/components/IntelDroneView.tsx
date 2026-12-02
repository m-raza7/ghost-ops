import { useState } from "react";
import { motion } from "motion/react";

import {
  Activity,
  Aperture,
  Battery,
  Camera,
  Check,
  CircleDot,
  Crosshair,
  Focus,
  Maximize2,
  Minimize2,
  Minus,
  Moon,
  Plus,
  Radio,
  RotateCcw,
  Sun,
  Target,
  Thermometer,
  Video,
  VideoOff,
  Waves,
  Wind,
  Zap,
} from "lucide-react";

import DroneTelemetry from "./DroneTelemetry";
import { useIntelFullscreen } from "../hooks/useIntelFullscreen";

// ======================================================
// TYPES
// ======================================================

type CameraMode = "DAY" | "NIGHT" | "THERMAL";

interface DroneStatus {
  altitude: number;
  speed: number;
  heading: number;
  battery: number;
  signalStrength: number;
}

// ======================================================
// CONFIGURATION
// ======================================================

const DRONE_IMAGE =
  "https://images.unsplash.com/photo-1511497584788-876760111969?w=1800&q=90";

const cameraModes: {
  id: CameraMode;
  label: string;
  icon: typeof Sun;
}[] = [
  { id: "DAY", label: "DAY VISION", icon: Sun },
  { id: "NIGHT", label: "NIGHT VISION", icon: Moon },
  { id: "THERMAL", label: "THERMAL", icon: Thermometer },
];

// ======================================================
// REUSABLE COMPONENTS
// ======================================================

function DronePanelHeading({
  title,
  icon: Icon,
  status,
}: {
  title: string;
  icon: typeof Activity;
  status?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-emerald-400/15 px-3 py-3">
      <div className="flex items-center gap-2">
        <Icon size={13} className="text-emerald-400" />

        <span className="font-mono text-[9px] font-bold tracking-[1.5px] text-slate-200">
          {title}
        </span>
      </div>

      {status && (
        <span className="font-mono text-[7px] text-emerald-400">{status}</span>
      )}
    </div>
  );
}

function DroneMetric({
  label,
  value,
  unit,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  unit?: string;
  icon: typeof Activity;
}) {
  return (
    <div className="rounded-md border border-white/5 bg-white/[0.025] p-2">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[7px] tracking-wider text-slate-500">
          {label}
        </span>

        <Icon size={12} className="text-emerald-400" />
      </div>

      <div className="flex items-baseline gap-1">
        <span className="font-mono text-sm font-bold text-slate-100">
          {value}
        </span>

        {unit && (
          <span className="font-mono text-[7px] text-slate-500">{unit}</span>
        )}
      </div>
    </div>
  );
}

// ======================================================
// DRONE CAMERA VIEWPORT
// ======================================================

function DroneCameraViewport({
  mode,
  zoom,
  isRecording,
  isTracking,
  onZoomIn,
  onZoomOut,
  onResetZoom,
}: {
  mode: CameraMode;
  zoom: number;
  isRecording: boolean;
  isTracking: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
}) {
  const imageFilter =
    mode === "NIGHT"
      ? "grayscale brightness-[0.45] contrast-150 sepia hue-rotate-[75deg] saturate-[2]"
      : mode === "THERMAL"
        ? "grayscale contrast-150 sepia saturate-[4] hue-rotate-[320deg]"
        : "grayscale brightness-[0.65] contrast-125";

  return (
    <div className="relative h-[300px] overflow-hidden rounded-lg border border-emerald-400/25 bg-[#02090c] sm:h-[410px] lg:h-[470px]">
      {/* CAMERA IMAGE */}
      <motion.div
        animate={{ scale: zoom }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0"
      >
        <img
          src={DRONE_IMAGE}
          alt="Illustrative drone camera terrain view"
          className={`size-full object-cover ${imageFilter}`}
        />

        <div className="absolute inset-0 bg-[#061b15]/35 mix-blend-multiply" />

        {mode === "THERMAL" && (
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 via-transparent to-purple-600/30 mix-blend-screen" />
        )}

        {mode === "NIGHT" && (
          <div className="absolute inset-0 bg-emerald-500/15 mix-blend-screen" />
        )}
      </motion.div>

      {/* CAMERA GRID */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(52,211,153,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,.35) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* SCAN LINE */}
      <motion.div
        animate={{ y: ["0%", "470px"] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "linear",
        }}
        className="pointer-events-none absolute left-0 right-0 top-0 z-10 h-px bg-emerald-300 shadow-[0_0_15px_#34d399]"
      />

      {/* TARGET TRACKING */}
      {isTracking && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute left-[56%] top-[42%] z-20"
        >
          <div className="relative grid size-16 place-items-center border border-emerald-400/80">
            <div className="size-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />

            <div className="absolute -top-5 left-0 whitespace-nowrap bg-[#031114]/90 px-2 py-1 font-mono text-[7px] text-emerald-300">
              TRACKING OBJECT-01
            </div>

            <div className="absolute -left-2 top-1/2 h-px w-20 bg-emerald-400/60" />

            <div className="absolute left-1/2 -top-2 h-20 w-px bg-emerald-400/60" />
          </div>
        </motion.div>
      )}

      {/* CENTER CROSSHAIR */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="grid size-28 place-items-center rounded-full border border-emerald-400/30 border-dashed"
        >
          <Crosshair size={24} className="text-emerald-300" />
        </motion.div>
      </div>

      {/* VIEWPORT CORNERS */}
      <div className="pointer-events-none absolute inset-3">
        <div className="absolute left-0 top-0 size-5 border-l border-t border-emerald-300" />
        <div className="absolute right-0 top-0 size-5 border-r border-t border-emerald-300" />
        <div className="absolute bottom-0 left-0 size-5 border-b border-l border-emerald-300" />
        <div className="absolute bottom-0 right-0 size-5 border-b border-r border-emerald-300" />
      </div>

      {/* TOP LEFT */}
      <div className="absolute left-3 top-3 flex items-center gap-2 rounded border border-emerald-400/25 bg-[#031114]/90 px-2 py-1.5">
        <Aperture size={12} className="text-emerald-400" />

        <span className="font-mono text-[8px] font-bold text-white">
          GHOST UAV-01
        </span>

        <span className="rounded bg-emerald-400/10 px-1.5 py-0.5 font-mono text-[7px] text-emerald-300">
          DEMO
        </span>
      </div>

      {/* TOP RIGHT */}
      <div className="absolute right-3 top-3 flex flex-col items-end gap-1 rounded border border-emerald-400/25 bg-[#031114]/90 px-2 py-1.5">
        <span className="font-mono text-[8px] text-emerald-300">
          19.9975° N
        </span>

        <span className="font-mono text-[8px] text-emerald-300">
          73.7898° E
        </span>

        <span className="font-mono text-[7px] text-slate-500">SECTOR D-5</span>
      </div>

      {/* RECORDING INDICATOR */}
      {isRecording && (
        <div className="absolute left-3 top-16 flex items-center gap-2 rounded border border-red-400/30 bg-black/70 px-2 py-1">
          <motion.span
            animate={{ opacity: [1, 0.25, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="size-2 rounded-full bg-red-500"
          />

          <span className="font-mono text-[8px] text-red-300">REC</span>
        </div>
      )}

      {/* ZOOM */}
      <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col gap-1">
        <button
          type="button"
          onClick={onZoomIn}
          aria-label="Zoom in"
          className="grid size-8 place-items-center rounded border border-emerald-400/30 bg-[#031114]/90 text-emerald-300 hover:bg-emerald-400/15"
        >
          <Plus size={14} />
        </button>

        <button
          type="button"
          onClick={onZoomOut}
          aria-label="Zoom out"
          className="grid size-8 place-items-center rounded border border-emerald-400/30 bg-[#031114]/90 text-emerald-300 hover:bg-emerald-400/15"
        >
          <Minus size={14} />
        </button>

        <button
          type="button"
          onClick={onResetZoom}
          aria-label="Reset zoom"
          className="grid size-8 place-items-center rounded border border-emerald-400/30 bg-[#031114]/90 text-emerald-300 hover:bg-emerald-400/15"
        >
          <RotateCcw size={12} />
        </button>
      </div>

      {/* BOTTOM HUD */}
      <div className="absolute bottom-3 left-3 flex flex-wrap items-center gap-2">
        <span className="rounded border border-emerald-400/25 bg-[#031114]/90 px-2 py-1 font-mono text-[7px] text-emerald-300">
          {mode} CAMERA
        </span>

        <span className="rounded border border-emerald-400/25 bg-[#031114]/90 px-2 py-1 font-mono text-[7px] text-emerald-300">
          {zoom.toFixed(1)}X ZOOM
        </span>
      </div>

      <div className="absolute bottom-3 right-3 rounded border border-emerald-400/25 bg-[#031114]/90 px-2 py-1 font-mono text-[7px] text-emerald-300">
        SIMULATED FEED
      </div>
    </div>
  );
}

// ======================================================
// CAMERA MODE SELECTOR
// ======================================================

function CameraModeSelector({
  mode,
  onChange,
}: {
  mode: CameraMode;
  onChange: (mode: CameraMode) => void;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-emerald-400/20 bg-[#071417]">
      <DronePanelHeading
        title="CAMERA SENSOR"
        icon={Camera}
        status="LOCAL MODE"
      />

      <div className="grid grid-cols-3 gap-1 p-2">
        {cameraModes.map((item) => {
          const Icon = item.icon;
          const active = mode === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              aria-pressed={active}
              className={`flex flex-col items-center justify-center gap-2 rounded-md border px-1 py-3 transition ${
                active
                  ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-300"
                  : "border-white/5 bg-white/[0.02] text-slate-500 hover:bg-white/[0.05]"
              }`}
            >
              <Icon size={16} />

              <span className="text-center font-mono text-[7px] font-bold tracking-wider">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ======================================================
// FLIGHT SYSTEM PANEL
// ======================================================

function FlightSystemPanel({ drone }: { drone: DroneStatus }) {
  return (
    <div className="overflow-hidden rounded-lg border border-emerald-400/20 bg-[#071417]">
      <DronePanelHeading
        title="FLIGHT SYSTEM"
        icon={Activity}
        status="SIMULATED"
      />

      <div className="grid grid-cols-2 gap-2 p-2">
        <DroneMetric
          label="ALTITUDE"
          value={drone.altitude}
          unit="M"
          icon={Waves}
        />

        <DroneMetric
          label="GROUND SPEED"
          value={drone.speed}
          unit="KM/H"
          icon={Wind}
        />

        <DroneMetric
          label="HEADING"
          value={drone.heading}
          unit="DEG"
          icon={Crosshair}
        />

        <DroneMetric
          label="BATTERY"
          value={drone.battery}
          unit="%"
          icon={Battery}
        />
      </div>

      <div className="space-y-3 border-t border-white/5 p-3">
        <div>
          <div className="mb-1 flex items-center justify-between">
            <span className="font-mono text-[7px] text-slate-500">
              BATTERY CAPACITY
            </span>

            <span className="font-mono text-[8px] text-emerald-300">
              {drone.battery}%
            </span>
          </div>

          <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
            <motion.div
              animate={{ width: `${drone.battery}%` }}
              className="h-full rounded-full bg-emerald-400"
            />
          </div>
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between">
            <span className="font-mono text-[7px] text-slate-500">
              SIGNAL STRENGTH
            </span>

            <span className="font-mono text-[8px] text-emerald-300">
              {drone.signalStrength}%
            </span>
          </div>

          <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
            <motion.div
              animate={{ width: `${drone.signalStrength}%` }}
              className="h-full rounded-full bg-emerald-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ======================================================
// DRONE ACTION CONTROLS
// ======================================================

function DroneActionControls({
  isRecording,
  setIsRecording,
  isTracking,
  setIsTracking,
  isConnected,
}: {
  isRecording: boolean;
  setIsRecording: (value: boolean) => void;
  isTracking: boolean;
  setIsTracking: (value: boolean) => void;
  isConnected: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-emerald-400/20 bg-[#071417]">
      <DronePanelHeading
        title="CAMERA OPERATIONS"
        icon={Focus}
        status="CONTROLS"
      />

      <div className="grid grid-cols-2 gap-2 p-2">
        <button
          type="button"
          onClick={() => setIsRecording(!isRecording)}
          className={`flex items-center justify-center gap-2 rounded-md border px-2 py-3 font-mono text-[8px] font-bold transition ${
            isRecording
              ? "border-red-400/30 bg-red-400/10 text-red-300"
              : "border-emerald-400/20 bg-emerald-400/[0.05] text-emerald-300 hover:bg-emerald-400/10"
          }`}
        >
          {isRecording ? <VideoOff size={13} /> : <Video size={13} />}
          {isRecording ? "STOP RECORD" : "START RECORD"}
        </button>

        <button
          type="button"
          onClick={() => setIsTracking(!isTracking)}
          className={`flex items-center justify-center gap-2 rounded-md border px-2 py-3 font-mono text-[8px] font-bold transition ${
            isTracking
              ? "border-amber-400/30 bg-amber-400/10 text-amber-300"
              : "border-emerald-400/20 bg-emerald-400/[0.05] text-emerald-300 hover:bg-emerald-400/10"
          }`}
        >
          <Target size={13} />
          {isTracking ? "STOP TRACK" : "TRACK OBJECT"}
        </button>
      </div>

      <div className="border-t border-white/5 px-3 py-2">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[7px] text-slate-500">
            CAMERA LINK
          </span>

          <span
            className={`flex items-center gap-1 font-mono text-[7px] ${
              isConnected ? "text-emerald-300" : "text-red-300"
            }`}
          >
            <span
              className={`size-1.5 rounded-full ${
                isConnected ? "bg-emerald-400" : "bg-red-400"
              }`}
            />

            {isConnected ? "LOCAL DEMO CONNECTED" : "DISCONNECTED"}
          </span>
        </div>
      </div>
    </div>
  );
}

// ======================================================
// MAIN INTEL DRONE VIEW
// ======================================================

export function IntelDroneView() {
  const [mode, setMode] = useState<CameraMode>("DAY");
  const [zoom, setZoom] = useState(1);
  const [isRecording, setIsRecording] = useState(false);
  const [isTracking, setIsTracking] = useState(false);

  const [isConnected] = useState(true);

  // Shared fullscreen hook
  const { containerRef, isFullscreen, toggleFullscreen } = useIntelFullscreen();

  const drone: DroneStatus = {
    altitude: 2500,
    speed: 72,
    heading: 132,
    battery: 87,
    signalStrength: 94,
  };

  return (
    <section
      ref={containerRef}
      className={`min-w-0 space-y-3 ${
        isFullscreen
          ? "min-h-screen w-full overflow-y-auto bg-[#02090c] p-3 sm:p-5"
          : ""
      }`}
    >
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-400/20 bg-[#071417] px-3 py-3">
        <div className="flex items-center gap-2">
          <Aperture size={19} className="text-emerald-400" />

          <div>
            <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-white">
              DRONE INTELLIGENCE
            </h2>

            <p className="font-mono text-[7px] tracking-widest text-slate-500">
              GHOST UAV / AERIAL SURVEILLANCE INTERFACE
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1.5 rounded border border-emerald-400/20 bg-emerald-400/[0.06] px-2 py-1 font-mono text-[7px] text-emerald-300">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            DEMO SYSTEM
          </span>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="grid size-8 place-items-center rounded border border-emerald-400/20 text-emerald-300 transition hover:bg-emerald-400/10"
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          >
            {isFullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
          </button>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid min-w-0 grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1fr)_310px]">
        {/* LEFT SIDE */}
        <div className="min-w-0 space-y-3">
          {/* CAMERA */}
          <div className="overflow-hidden rounded-lg border border-emerald-400/20 bg-[#071417] p-2">
            <div className="mb-2 flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <Camera size={12} className="text-emerald-400" />

                <span className="font-mono text-[8px] font-bold tracking-widest text-slate-300">
                  UAV CAMERA FEED
                </span>
              </div>

              <span className="font-mono text-[7px] text-slate-500">
                ILLUSTRATIVE VIEW
              </span>
            </div>

            <DroneCameraViewport
              mode={mode}
              zoom={zoom}
              isRecording={isRecording}
              isTracking={isTracking}
              onZoomIn={() => setZoom((value) => Math.min(3, value + 0.1))}
              onZoomOut={() => setZoom((value) => Math.max(1, value - 0.1))}
              onResetZoom={() => setZoom(1)}
            />
          </div>

          {/* CAMERA MODES */}
          <CameraModeSelector mode={mode} onChange={setMode} />

          {/* ADDITIONAL TELEMETRY */}
          <div className="rounded-lg border border-emerald-400/20 bg-[#071417] p-2">
            <DronePanelHeading
              title="FLIGHT TELEMETRY"
              icon={Activity}
              status="SIMULATED READINGS"
            />

            <div className="pt-2">
              <DroneTelemetry
                altitude={drone.altitude}
                speed={drone.speed}
                heading={drone.heading}
                battery={drone.battery}
                signalStrength={drone.signalStrength}
                flightTime="18:42"
                temperature={24}
                isConnected={isConnected}
                isFlying={true}
              />
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <aside className="min-w-0 space-y-3">
          <FlightSystemPanel drone={drone} />

          <DroneActionControls
            isRecording={isRecording}
            setIsRecording={setIsRecording}
            isTracking={isTracking}
            setIsTracking={setIsTracking}
            isConnected={isConnected}
          />

          {/* DRONE DIAGNOSTICS */}
          <div className="overflow-hidden rounded-lg border border-emerald-400/20 bg-[#071417]">
            <DronePanelHeading
              title="SYSTEM DIAGNOSTICS"
              icon={Zap}
              status="DEMO"
            />

            <div className="space-y-3 p-3">
              {[
                ["CAMERA MODULE", "OPERATIONAL"],
                ["NAVIGATION", "SIMULATED"],
                ["SIGNAL MODULE", "OPERATIONAL"],
                ["FLIGHT CONTROL", "DEMO MODE"],
              ].map(([label, status]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="font-mono text-[7px] text-slate-500">
                    {label}
                  </span>

                  <span className="flex items-center gap-1 font-mono text-[7px] text-emerald-300">
                    <Check size={9} />
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* OPERATION NOTICE */}
          <div className="rounded-lg border border-amber-400/20 bg-amber-400/[0.035] p-3">
            <div className="mb-2 flex items-center gap-2">
              <CircleDot size={12} className="text-amber-400" />

              <span className="font-mono text-[8px] font-bold tracking-widest text-amber-300">
                DEMO ENVIRONMENT
              </span>
            </div>

            <p className="font-mono text-[8px] leading-relaxed text-slate-500">
              Drone imagery, telemetry, recording and tracking controls are
              simulated UI interactions. No physical drone is connected.
            </p>
          </div>
        </aside>
      </div>

      {/* FOOTER */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-400/15 bg-[#031114] px-3 py-2">
        <div className="flex items-center gap-2">
          <Radio size={11} className="text-emerald-400" />

          <span className="font-mono text-[7px] tracking-widest text-slate-500">
            GHOST UAV CONTROL INTERFACE
          </span>
        </div>

        <span className="font-mono text-[7px] text-slate-500">
          LOCAL SIMULATION / NO LIVE DRONE CONNECTION
        </span>
      </div>
    </section>
  );
}

export default IntelDroneView;
