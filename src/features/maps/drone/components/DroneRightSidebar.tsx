import {
  Activity,
  ArrowDown,
  ArrowDownToLine,
  ArrowUp,
  ArrowUpFromLine,
  Crosshair,
  Gauge,
  Home,
  Maximize,
  Minimize,
  Navigation,
  Plane,
  Radio,
  RotateCcw,
  RotateCw,
  SlidersHorizontal,
  Target,
  TrendingUp,
  PanelRightClose,
  PanelRightOpen,
  MoveUp,
} from "lucide-react";

import type { DroneRightSidebarProps } from "../../types/drone.types";

// =====================================================
// REUSABLE CONTROL BUTTON
// =====================================================

interface ControlButtonProps {
  icon: React.ElementType;
  label: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
}

function ControlButton({
  icon: Icon,
  label,
  onClick,
  active = false,
  disabled = false,
}: ControlButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      className={`
        group flex min-w-0 flex-col items-center justify-center gap-1.5
        rounded-lg border p-2 transition-all duration-200
        ${
          active
            ? "border-emerald-400/40 bg-emerald-400/15 text-emerald-300"
            : "border-emerald-500/15 bg-[#0a2118] text-emerald-100/60 hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-emerald-300"
        }
        disabled:cursor-not-allowed disabled:opacity-30
      `}
    >
      <Icon
        size={17}
        className="transition-transform duration-200 group-hover:scale-110"
      />

      <span className="text-[8px] font-bold tracking-wider">{label}</span>
    </button>
  );
}

// =====================================================
// VALUE DISPLAY
// =====================================================

interface ValueDisplayProps {
  label: string;
  value: string;
  unit?: string;
  icon: React.ElementType;
}

function ValueDisplay({ label, value, unit, icon: Icon }: ValueDisplayProps) {
  return (
    <div className="rounded-lg border border-emerald-500/15 bg-[#091c15] p-2.5">
      <div className="flex items-center gap-1.5 text-emerald-100/40">
        <Icon size={12} />
        <span className="text-[8px] font-bold tracking-wider">{label}</span>
      </div>

      <div className="mt-1.5 flex items-baseline gap-1">
        <span className="text-lg font-black tabular-nums text-emerald-300">
          {value}
        </span>

        {unit && <span className="text-[8px] text-emerald-100/40">{unit}</span>}
      </div>
    </div>
  );
}

// =====================================================
// SECTION HEADER
// =====================================================

function SectionHeader({
  title,
  icon: Icon,
}: {
  title: string;
  icon: React.ElementType;
}) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <Icon size={13} className="text-emerald-400" />

      <span className="text-[9px] font-bold tracking-[1.2px] text-emerald-100/55">
        {title}
      </span>
    </div>
  );
}

// =====================================================
// DRONE RIGHT SIDEBAR
// =====================================================

export function DroneRightSidebar({
  visible,
  collapsed = false,

  altitude,
  speed,
  heading = 0,
  battery = 100,
  minAltitude = 100,
  maxAltitude = 10000,

  isFlying,

  onLaunch,
  onLand,
  onReturnHome,
  onAltitude,
  onRotate,
  onTilt,
  onZoom,
  onReset,
  onToggle,
}: DroneRightSidebarProps) {
  const safeAltitude = Math.min(maxAltitude, Math.max(minAltitude, altitude));

  const altitudePercentage =
    ((safeAltitude - minAltitude) / Math.max(1, maxAltitude - minAltitude)) *
    100;

  const safeSpeed = Number.isFinite(speed) ? speed : 0;
  const safeHeading = ((heading % 360) + 360) % 360;
  const safeBattery = Math.min(100, Math.max(0, battery));

  // Numeric directions match useDroneCamera and mapService:
  // -1 = left / down / zoom out
  //  1 = right / up / zoom in

  if (!visible) return null;

  // ===================================================
  // COLLAPSED SIDEBAR
  // ===================================================

  if (collapsed) {
    return (
      <aside className="relative z-30 flex h-full w-12 shrink-0 flex-col items-center border-l border-emerald-500/20 bg-[#06140f] py-3">
        <button
          type="button"
          onClick={onToggle}
          title="Expand flight controls"
          aria-label="Expand flight controls"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 transition hover:bg-emerald-500/15"
        >
          <PanelRightOpen size={16} />
        </button>

        <div className="my-4 h-px w-6 bg-emerald-500/20" />

        <div className="flex flex-col items-center gap-5 text-emerald-400/70">
          <Plane size={17} />
          <Gauge size={17} />
          <Navigation size={17} />
          <Crosshair size={17} />
          <Target size={17} />
        </div>

        <div className="mt-auto">
          <span className="block h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
        </div>
      </aside>
    );
  }

  // ===================================================
  // FULL SIDEBAR
  // ===================================================

  return (
    <aside className="relative z-30 flex h-full w-[290px] min-w-0 shrink-0 flex-col overflow-hidden border-l border-emerald-500/20 bg-[#06140f] shadow-[-8px_0_30px_rgba(0,0,0,0.18)]">
      {/* HEADER */}

      <div className="flex shrink-0 items-center justify-between border-b border-emerald-500/15 px-3 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-400/10">
            <SlidersHorizontal size={16} className="text-emerald-400" />
          </div>

          <div>
            <h2 className="text-[11px] font-black tracking-[1.2px] text-emerald-50">
              FLIGHT CONTROL
            </h2>

            <p className="mt-0.5 text-[8px] tracking-wider text-emerald-500/60">
              TACTICAL NAVIGATION SYSTEM
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggle}
          title="Collapse flight controls"
          aria-label="Collapse flight controls"
          className="flex h-7 w-7 items-center justify-center rounded-md border border-emerald-500/15 text-emerald-400/70 transition hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-emerald-300"
        >
          <PanelRightClose size={15} />
        </button>
      </div>

      {/* SCROLLABLE CONTENT */}

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-3 py-3">
        {/* FLIGHT STATUS */}

        <section>
          <SectionHeader title="FLIGHT TELEMETRY" icon={Activity} />

          <div className="grid grid-cols-2 gap-2">
            <ValueDisplay
              label="ALTITUDE"
              value={Math.round(altitude).toLocaleString()}
              unit="M"
              icon={MoveUp}
            />

            <ValueDisplay
              label="SPEED"
              value={safeSpeed.toFixed(1)}
              unit="KM/H"
              icon={Gauge}
            />

            <ValueDisplay
              label="HEADING"
              value={`${Math.round(safeHeading)}°`}
              icon={Navigation}
            />

            <ValueDisplay
              label="BATTERY"
              value={`${Math.round(safeBattery)}`}
              unit="%"
              icon={Activity}
            />
          </div>

          <div className="mt-2 flex items-center justify-between rounded-lg border border-emerald-500/15 bg-[#091c15] px-3 py-2">
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  isFlying
                    ? "animate-pulse bg-emerald-400 shadow-[0_0_8px_#10b981]"
                    : "bg-amber-400"
                }`}
              />

              <span className="text-[9px] font-bold tracking-wider text-emerald-100/60">
                {isFlying ? "AIRBORNE" : "ON GROUND"}
              </span>
            </div>

            <span className="text-[8px] font-bold tracking-wider text-emerald-400">
              {isFlying ? "FLIGHT ACTIVE" : "STANDBY"}
            </span>
          </div>
        </section>

        {/* ALTITUDE CONTROL */}

        <section className="border-t border-emerald-500/10 pt-3">
          <SectionHeader title="ALTITUDE CONTROL" icon={TrendingUp} />

          <div className="rounded-xl border border-emerald-500/15 bg-[#091c15] p-3">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[8px] font-semibold tracking-wider text-emerald-100/45">
                CURRENT ALTITUDE
              </span>

              <span className="text-sm font-black tabular-nums text-emerald-300">
                {Math.round(altitude).toLocaleString()} M
              </span>
            </div>

            <input
              type="range"
              min={minAltitude}
              max={maxAltitude}
              step={50}
              value={safeAltitude}
              onChange={(event) => onAltitude(Number(event.target.value))}
              disabled={!isFlying}
              aria-label="Drone altitude"
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-emerald-950 accent-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
              style={{
                background: `linear-gradient(to right, #34d399 ${altitudePercentage}%, #123328 ${altitudePercentage}%)`,
              }}
            />

            <div className="mt-2 flex justify-between text-[8px] text-emerald-100/35">
              <span>{minAltitude} M</span>
              <span>{maxAltitude.toLocaleString()} M</span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={!isFlying}
                onClick={() =>
                  onAltitude(Math.min(maxAltitude, safeAltitude + 100))
                }
                className="flex items-center justify-center gap-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/5 py-2 text-[8px] font-bold tracking-wider text-emerald-300 transition hover:bg-emerald-500/15 disabled:opacity-30"
              >
                <ArrowUp size={12} />
                INCREASE
              </button>

              <button
                type="button"
                disabled={!isFlying}
                onClick={() =>
                  onAltitude(Math.max(minAltitude, safeAltitude - 100))
                }
                className="flex items-center justify-center gap-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/5 py-2 text-[8px] font-bold tracking-wider text-emerald-300 transition hover:bg-emerald-500/15 disabled:opacity-30"
              >
                <ArrowDown size={12} />
                DECREASE
              </button>
            </div>
          </div>
        </section>

        {/* FLIGHT OPERATIONS */}

        <section className="border-t border-emerald-500/10 pt-3">
          <SectionHeader title="FLIGHT OPERATIONS" icon={Plane} />

          <div className="grid grid-cols-2 gap-2">
            {!isFlying ? (
              <button
                type="button"
                onClick={onLaunch}
                className="col-span-2 flex items-center justify-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-500/15 py-3 text-[9px] font-black tracking-[1.2px] text-emerald-300 transition hover:bg-emerald-500/25"
              >
                <ArrowUpFromLine size={15} />
                LAUNCH DRONE
              </button>
            ) : (
              <button
                type="button"
                onClick={onLand}
                disabled={!onLand}
                className="col-span-2 flex items-center justify-center gap-2 rounded-lg border border-amber-400/30 bg-amber-500/10 py-3 text-[9px] font-black tracking-[1.2px] text-amber-300 transition hover:bg-amber-500/20 disabled:opacity-40"
              >
                <ArrowDownToLine size={15} />
                LAND DRONE
              </button>
            )}

            <button
              type="button"
              onClick={onReturnHome}
              disabled={!isFlying}
              className="col-span-2 flex items-center justify-center gap-2 rounded-lg border border-violet-400/25 bg-violet-500/10 py-2.5 text-[9px] font-bold tracking-wider text-violet-300 transition hover:bg-violet-500/20 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Home size={14} />
              RETURN TO BASE
            </button>
          </div>

          <p className="mt-2 text-center text-[7px] leading-relaxed text-emerald-100/30">
            FLIGHT COMMANDS ARE SIMULATION CONTROLS
          </p>
        </section>

        {/* CAMERA ROTATION */}

        <section className="border-t border-emerald-500/10 pt-3">
          <SectionHeader title="CAMERA ROTATION" icon={RotateCw} />

          <div className="grid grid-cols-2 gap-2">
            <ControlButton
              icon={RotateCcw}
              label="ROTATE LEFT"
              onClick={() => onRotate(-1)}
            />

            <ControlButton
              icon={RotateCw}
              label="ROTATE RIGHT"
              onClick={() => onRotate(1)}
            />
          </div>
        </section>

        {/* CAMERA TILT */}

        <section className="border-t border-emerald-500/10 pt-3">
          <SectionHeader title="CAMERA TILT" icon={MoveUp} />

          <div className="grid grid-cols-2 gap-2">
            <ControlButton
              icon={ArrowUp}
              label="TILT UP"
              onClick={() => onTilt(1)}
            />

            <ControlButton
              icon={ArrowDown}
              label="TILT DOWN"
              onClick={() => onTilt(-1)}
            />
          </div>
        </section>

        {/* CAMERA ZOOM */}

        <section className="border-t border-emerald-500/10 pt-3">
          <SectionHeader title="CAMERA ZOOM" icon={Maximize} />

          <div className="rounded-xl border border-emerald-500/15 bg-[#091c15] p-3">
            <p className="mb-3 text-[8px] leading-relaxed text-emerald-100/40">
              Use the controls to adjust map camera zoom.
            </p>

            <div className="grid grid-cols-2 gap-2">
              <ControlButton
                icon={Maximize}
                label="ZOOM IN"
                onClick={() => onZoom(1)}
              />

              <ControlButton
                icon={Minimize}
                label="ZOOM OUT"
                onClick={() => onZoom(-1)}
              />
            </div>

            <button
              type="button"
              onClick={onReset}
              disabled={!onReset}
              className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg border border-emerald-500/15 py-2 text-[8px] font-bold tracking-wider text-emerald-100/50 transition hover:bg-emerald-500/10 hover:text-emerald-300 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <RotateCcw size={11} />
              RESET CAMERA
            </button>
          </div>
        </section>

        {/* NAVIGATION STATUS */}

        <section className="border-t border-emerald-500/10 pt-3">
          <SectionHeader title="NAVIGATION SYSTEM" icon={Navigation} />

          <div className="rounded-xl border border-emerald-500/15 bg-[#091c15] p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Radio size={14} className="text-emerald-400" />

                <span className="text-[8px] font-bold tracking-wider text-emerald-100/55">
                  NAVIGATION LINK
                </span>
              </div>

              <span className="text-[8px] font-bold text-emerald-400">
                ACTIVE
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Target size={13} className="text-emerald-400/70" />

                <span className="text-[8px] text-emerald-100/45">HEADING</span>
              </div>

              <span className="text-[10px] font-bold tabular-nums text-emerald-300">
                {Math.round(safeHeading)}°
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* FOOTER */}

      <div className="flex shrink-0 items-center justify-between border-t border-emerald-500/15 bg-[#071810] px-3 py-2.5">
        <div className="flex items-center gap-1.5">
          <Activity size={11} className="text-emerald-400" />

          <span className="text-[8px] font-bold tracking-wider text-emerald-100/50">
            FLIGHT CONTROL
          </span>
        </div>

        <span className="text-[8px] font-bold text-emerald-400">
          SYSTEM READY
        </span>
      </div>
    </aside>
  );
}

export default DroneRightSidebar;
