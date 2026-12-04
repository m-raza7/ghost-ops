import { useState } from "react";

import {
  ChevronDown,
  ChevronUp,
  Plane,
  BatteryFull,
  Radio,
  Satellite,
  Signal,
  ShieldCheck,
  Activity,
  Settings2,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import type { DroneLeftSidebarProps } from "../../types/drone.types";

import { DroneCameraModes } from "./DroneCameraModes";
import { DroneEnvironmentPanel } from "./DroneEnvironmentPanel";
import { DroneCameraSettings } from "./DroneCameraSettings";
import { DroneAudioPanel } from "./DroneAudioPanel";

// =====================================================
// EXTENDED SIDEBAR PROPS
// =====================================================

interface ExtendedDroneLeftSidebarProps extends DroneLeftSidebarProps {
  audioEnabled?: boolean;
  microphoneEnabled?: boolean;
  voiceLinkActive?: boolean;

  onToggleAudio?: () => void;
  onToggleMicrophone?: () => void;

  // Environment intensity
  environmentIntensity?: number;
  onEnvironmentIntensityChange?: (value: number) => void;
}

// =====================================================
// REUSABLE SECTION HEADER
// =====================================================

interface SidebarSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function SidebarSection({
  title,
  children,
  defaultOpen = true,
}: SidebarSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const reducedMotion = useReducedMotion();

  return (
    <div className="border-b border-emerald-500/10 py-3">
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
        className="mb-2 flex w-full items-center justify-between text-left"
      >
        <span className="text-[9px] font-bold tracking-[1.2px] text-emerald-100/50">
          {title}
        </span>

        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
          className="text-emerald-400/60"
        >
          <ChevronDown size={13} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="section-content"
            initial={reducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.25,
              ease: "easeInOut",
            }}
            className="overflow-hidden"
          >
            <div className="space-y-3 pb-1">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// =====================================================
// DRONE LEFT SIDEBAR
// =====================================================

export function DroneLeftSidebar({
  drone,

  cameraMode,
  environment,
  cameraSettings,

  collapsed,

  onCameraModeChange,
  onEnvironmentChange,
  onCameraSettingsChange,

  onToggle,

  audioEnabled = false,
  microphoneEnabled = false,
  voiceLinkActive = false,

  onToggleAudio = () => {},
  onToggleMicrophone = () => {},

  environmentIntensity = 50,
  onEnvironmentIntensityChange = () => {},
}: ExtendedDroneLeftSidebarProps) {
  // ===================================================
  // FLIGHT STATUS
  // ===================================================

  const isConnected = drone.connection === "online";

  const safeBattery = Math.max(0, Math.min(100, Number(drone.battery) || 0));

  const safeSignal = Math.max(
    0,
    Math.min(100, Number(drone.signalStrength) || 0),
  );

  const safeIntensity = Math.max(
    0,
    Math.min(
      100,
      Number.isFinite(environmentIntensity) ? environmentIntensity : 50,
    ),
  );

  const flightStatusColors: Record<string, string> = {
    grounded: "text-slate-400",
    "taking-off": "text-amber-400",
    flying: "text-emerald-400",
    hovering: "text-sky-400",
    landing: "text-amber-400",
    returning: "text-violet-400",
    emergency: "text-red-400",
  };

  // ===================================================
  // COLLAPSED SIDEBAR
  // ===================================================

  if (collapsed) {
    return (
      <aside className="relative z-30 flex h-full w-12 shrink-0 flex-col items-center border-r border-emerald-500/20 bg-[#06140f] py-3">
        <button
          type="button"
          onClick={onToggle}
          title="Expand sidebar"
          aria-label="Expand sidebar"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 transition hover:bg-emerald-500/15"
        >
          <PanelLeftOpen size={16} />
        </button>

        <div className="my-4 h-px w-6 bg-emerald-500/20" />

        <div className="flex flex-col items-center gap-5 text-emerald-400/70">
          <Plane size={17} />
          <Radio size={17} />
          <Satellite size={17} />
          <Settings2 size={17} />
          <Activity size={17} />
        </div>

        <div className="mt-auto">
          <span
            className={`block h-2 w-2 rounded-full ${
              isConnected
                ? "bg-emerald-400 shadow-[0_0_8px_#10b981]"
                : "bg-red-400"
            }`}
          />
        </div>
      </aside>
    );
  }

  // ===================================================
  // FULL SIDEBAR
  // ===================================================

  return (
    <aside className="relative z-30 flex h-full w-[290px] min-w-0 shrink-0 flex-col overflow-hidden border-r border-emerald-500/20 bg-[#06140f] shadow-[8px_0_30px_rgba(0,0,0,0.18)]">
      {/* SIDEBAR HEADER */}

      <div className="flex shrink-0 items-center justify-between border-b border-emerald-500/15 px-3 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-400/10">
            <Plane size={16} className="text-emerald-400" />
          </div>

          <div>
            <h2 className="text-[11px] font-black tracking-[1.2px] text-emerald-50">
              DRONE SYSTEM
            </h2>

            <p className="mt-0.5 text-[8px] tracking-wider text-emerald-500/60">
              FLIGHT CONFIGURATION
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggle}
          title="Collapse sidebar"
          aria-label="Collapse sidebar"
          className="flex h-7 w-7 items-center justify-center rounded-md border border-emerald-500/15 text-emerald-400/70 transition hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-emerald-300"
        >
          <PanelLeftClose size={15} />
        </button>
      </div>

      {/* SCROLLABLE SIDEBAR CONTENT */}

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-emerald-900">
        {/* DRONE INFORMATION */}

        <div className="border-b border-emerald-500/10 py-3">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[9px] font-bold tracking-[1.2px] text-emerald-100/50">
              DRONE INFORMATION
            </span>

            <ShieldCheck size={13} className="text-emerald-400" />
          </div>

          <div className="rounded-xl border border-emerald-500/20 bg-[#091c15] p-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[8px] tracking-wider text-emerald-100/40">
                  UNIT IDENTIFICATION
                </p>

                <h3 className="mt-1 text-sm font-black tracking-wider text-emerald-300">
                  {drone.name}
                </h3>

                <p className="mt-1 text-[8px] text-emerald-100/40">
                  {drone.model}
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/5">
                <Plane size={21} className="text-emerald-400" />
              </div>
            </div>

            {/* CONNECTION AND FLIGHT STATUS */}

            <div className="mt-3 flex items-center justify-between border-t border-emerald-500/10 pt-2">
              <div className="flex items-center gap-1.5">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isConnected
                      ? "bg-emerald-400 shadow-[0_0_7px_#10b981]"
                      : "bg-red-400"
                  }`}
                />

                <span className="text-[8px] font-bold tracking-wider text-emerald-100/60">
                  {drone.connection.toUpperCase()}
                </span>
              </div>

              <span
                className={`text-[8px] font-bold tracking-wider ${
                  flightStatusColors[drone.flightStatus] ?? "text-slate-400"
                }`}
              >
                {drone.flightStatus.replace("-", " ").toUpperCase()}
              </span>
            </div>

            {/* BATTERY */}

            <div className="mt-3">
              <div className="mb-1.5 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <BatteryFull size={12} className="text-emerald-400" />

                  <span className="text-[8px] font-semibold text-emerald-100/50">
                    BATTERY
                  </span>
                </div>

                <span className="text-[9px] font-bold text-emerald-300">
                  {safeBattery}%
                </span>
              </div>

              <div className="h-1.5 overflow-hidden rounded-full bg-emerald-950">
                <motion.div
                  initial={false}
                  animate={{ width: `${safeBattery}%` }}
                  transition={{ duration: 0.35 }}
                  className={`h-full rounded-full ${
                    safeBattery <= 20
                      ? "bg-red-400"
                      : safeBattery <= 40
                        ? "bg-amber-400"
                        : "bg-emerald-400"
                  }`}
                />
              </div>
            </div>

            {/* SIGNAL AND SATELLITES */}

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="flex items-center gap-1.5">
                <Signal size={12} className="text-emerald-400/70" />

                <div>
                  <p className="text-[7px] text-emerald-100/40">SIGNAL</p>

                  <p className="text-[9px] font-bold text-emerald-200">
                    {safeSignal}%
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <Satellite size={12} className="text-emerald-400/70" />

                <div>
                  <p className="text-[7px] text-emerald-100/40">SATELLITES</p>

                  <p className="text-[9px] font-bold text-emerald-200">
                    {drone.satelliteCount}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CAMERA CONFIGURATION */}

        <SidebarSection title="CAMERA CONFIGURATION">
          <DroneCameraModes
            activeMode={cameraMode}
            onChange={onCameraModeChange}
          />
        </SidebarSection>

        {/* ENVIRONMENT CONTROL */}

        <SidebarSection title="ENVIRONMENT CONTROL">
          <DroneEnvironmentPanel
            activeEnvironment={environment}
            intensity={safeIntensity}
            onChange={onEnvironmentChange}
            onIntensityChange={onEnvironmentIntensityChange}
          />
        </SidebarSection>

        {/* CAMERA SETTINGS */}

        <SidebarSection title="CAMERA ADJUSTMENTS" defaultOpen={false}>
          <DroneCameraSettings
            settings={cameraSettings}
            onChange={onCameraSettingsChange}
          />
        </SidebarSection>

        {/* COMMUNICATION SYSTEM */}

        <SidebarSection title="COMMUNICATION SYSTEM" defaultOpen={false}>
          <DroneAudioPanel
            enabled={audioEnabled}
            microphoneEnabled={microphoneEnabled}
            voiceLinkActive={voiceLinkActive}
            onToggleAudio={onToggleAudio}
            onToggleMicrophone={onToggleMicrophone}
          />
        </SidebarSection>
      </div>

      {/* SIDEBAR FOOTER */}

      <div className="flex shrink-0 items-center justify-between border-t border-emerald-500/15 bg-[#071810] px-3 py-2.5">
        <div className="flex items-center gap-1.5">
          <Activity size={11} className="text-emerald-400" />

          <span className="text-[8px] font-bold tracking-wider text-emerald-100/50">
            GHOST CONTROL SYSTEM
          </span>
        </div>

        <span className="text-[8px] font-bold text-emerald-400">V1.0</span>
      </div>
    </aside>
  );
}

export default DroneLeftSidebar;
