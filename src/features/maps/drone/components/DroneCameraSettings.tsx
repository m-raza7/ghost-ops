import {
  Camera,
  ZoomIn,
  Sun,
  Contrast,
  Aperture,
  RotateCw,
  MoveVertical,
  RotateCcw,
  Settings2,
  Focus,
} from "lucide-react";

import type {
  DroneCameraSettings as CameraSettings,
  DroneCameraSettingsProps,
} from "../../types/drone.types";

// =====================================================
// REUSABLE CAMERA SLIDER
// =====================================================

interface CameraSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  icon: React.ElementType;
  accent?: string;
  onChange: (value: number) => void;
}

function CameraSlider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  icon: Icon,
  accent = "#34d399",
  onChange,
}: CameraSliderProps) {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="space-y-2">
      {/* LABEL AND VALUE */}

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Icon size={13} className="shrink-0 text-emerald-400/70" />

          <span className="text-[10px] font-semibold tracking-wide text-emerald-100/70">
            {label}
          </span>
        </div>

        <span className="text-[10px] font-bold tabular-nums text-emerald-300">
          {value}
          {unit}
        </span>
      </div>

      {/* SLIDER */}

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-label={label}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full"
        style={{
          background: `linear-gradient(to right, ${accent} 0%, ${accent} ${percentage}%, rgba(16, 185, 129, 0.15) ${percentage}%, rgba(16, 185, 129, 0.15) 100%)`,
          accentColor: accent,
        }}
      />

      {/* MIN AND MAX */}

      <div className="flex justify-between text-[8px] text-emerald-100/30">
        <span>
          {min}
          {unit}
        </span>
        <span>
          {max}
          {unit}
        </span>
      </div>
    </div>
  );
}

// =====================================================
// DRONE CAMERA SETTINGS COMPONENT
// =====================================================

export function DroneCameraSettings({
  settings,
  onChange,
}: DroneCameraSettingsProps) {
  // ===================================================
  // UPDATE CAMERA SETTING
  // ===================================================

  const updateSetting = (key: keyof CameraSettings, value: number) => {
    onChange({
      [key]: value,
    });
  };

  // ===================================================
  // RESET CAMERA SETTINGS
  // ===================================================

  const resetSettings = () => {
    onChange({
      zoom: 1,
      brightness: 100,
      contrast: 100,
      exposure: 100,
      rotation: 0,
      tilt: -45,
    });
  };

  return (
    <section className="w-full min-w-0 rounded-xl border border-emerald-500/20 bg-[#06140f]/95 p-3">
      {/* =========================================
          HEADER
      ========================================= */}

      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="h-3.5 w-[3px] rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />

          <h3 className="text-[11px] font-bold tracking-[0.8px] text-emerald-50">
            CAMERA SETTINGS
          </h3>
        </div>

        <Settings2 size={14} className="text-emerald-500/60" />
      </div>

      {/* =========================================
          ZOOM CONTROL
      ========================================= */}

      <div className="mb-4 rounded-lg border border-emerald-500/15 bg-[#091c15] p-3">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ZoomIn size={15} className="text-emerald-400" />

            <span className="text-[10px] font-bold tracking-wider text-emerald-100/80">
              OPTICAL ZOOM
            </span>
          </div>

          <span className="rounded-md border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 text-xs font-bold text-emerald-300">
            {settings.zoom.toFixed(1)}x
          </span>
        </div>

        <CameraSlider
          label="ZOOM LEVEL"
          value={settings.zoom}
          min={settings.minZoom}
          max={settings.maxZoom}
          step={0.5}
          unit="x"
          icon={Focus}
          onChange={(value) => updateSetting("zoom", value)}
        />
      </div>

      {/* =========================================
          IMAGE ADJUSTMENTS
      ========================================= */}

      <div className="mb-4">
        <div className="mb-3 flex items-center gap-2">
          <Camera size={13} className="text-emerald-400" />

          <span className="text-[9px] font-bold tracking-[1px] text-emerald-100/60">
            IMAGE ADJUSTMENTS
          </span>
        </div>

        <div className="space-y-4">
          <CameraSlider
            label="BRIGHTNESS"
            value={settings.brightness}
            min={0}
            max={200}
            unit="%"
            icon={Sun}
            onChange={(value) => updateSetting("brightness", value)}
          />

          <CameraSlider
            label="CONTRAST"
            value={settings.contrast}
            min={0}
            max={200}
            unit="%"
            icon={Contrast}
            onChange={(value) => updateSetting("contrast", value)}
          />

          <CameraSlider
            label="EXPOSURE"
            value={settings.exposure}
            min={0}
            max={200}
            unit="%"
            icon={Aperture}
            onChange={(value) => updateSetting("exposure", value)}
          />
        </div>
      </div>

      {/* =========================================
          CAMERA ORIENTATION
      ========================================= */}

      <div className="border-t border-emerald-500/15 pt-3">
        <div className="mb-3 flex items-center gap-2">
          <Focus size={13} className="text-emerald-400" />

          <span className="text-[9px] font-bold tracking-[1px] text-emerald-100/60">
            CAMERA ORIENTATION
          </span>
        </div>

        <div className="space-y-4">
          <CameraSlider
            label="ROTATION"
            value={settings.rotation}
            min={0}
            max={360}
            unit="°"
            icon={RotateCw}
            onChange={(value) => updateSetting("rotation", value)}
          />

          <CameraSlider
            label="TILT ANGLE"
            value={settings.tilt}
            min={-90}
            max={0}
            unit="°"
            icon={MoveVertical}
            onChange={(value) => updateSetting("tilt", value)}
          />
        </div>
      </div>

      {/* =========================================
          RESET SETTINGS
      ========================================= */}

      <button
        type="button"
        onClick={resetSettings}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 py-2.5 text-[9px] font-bold tracking-[1px] text-emerald-400 transition-all hover:border-emerald-400/50 hover:bg-emerald-500/10 active:scale-[0.98]"
      >
        <RotateCcw size={12} />
        RESET CAMERA SETTINGS
      </button>
    </section>
  );
}

export default DroneCameraSettings;
