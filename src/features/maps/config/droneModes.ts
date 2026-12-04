import type {
  DroneCameraMode,
  DroneCameraModeConfig,
} from "../types/drone.types";

// =====================================================
// GHOST AI - DRONE CAMERA MODES
// =====================================================

export const DRONE_CAMERA_MODES: DroneCameraModeConfig[] = [
  {
    id: "daylight",
    label: "Daylight",
    description: "Standard daylight camera view",
    icon: "sun",
    color: "#34d399",
    active: true,
  },
  {
    id: "night",
    label: "Night Vision",
    description: "Enhanced low-light green vision",
    icon: "moon",
    color: "#22c55e",
    active: false,
  },
  {
    id: "thermal",
    label: "Thermal",
    description: "Thermal heat signature visualization",
    icon: "thermometer",
    color: "#c026d3",
    active: false,
  },
  {
    id: "infrared",
    label: "Infrared",
    description: "Infrared monochrome visualization",
    icon: "scan-eye",
    color: "#f97316",
    active: false,
  },
  {
    id: "recon",
    label: "Recon",
    description: "Reconnaissance camera overlay",
    icon: "binoculars",
    color: "#38bdf8",
    active: false,
  },
  {
    id: "track",
    label: "Track",
    description: "Target tracking visualization",
    icon: "crosshair",
    color: "#ef4444",
    active: false,
  },
];

// =====================================================
// DEFAULT CAMERA MODE
// =====================================================

export const DEFAULT_CAMERA_MODE: DroneCameraMode = "daylight";

// =====================================================
// CAMERA MODE LOOKUP
// =====================================================

export const getCameraMode = (
  mode: DroneCameraMode,
): DroneCameraModeConfig | undefined => {
  return DRONE_CAMERA_MODES.find((camera) => camera.id === mode);
};

// =====================================================
// CAMERA MODE LABEL
// =====================================================

export const getCameraModeLabel = (mode: DroneCameraMode): string => {
  return getCameraMode(mode)?.label ?? "Daylight";
};

// =====================================================
// CAMERA MODE COLOR
// =====================================================

export const getCameraModeColor = (mode: DroneCameraMode): string => {
  return getCameraMode(mode)?.color ?? "#34d399";
};

// =====================================================
// CHECK CAMERA MODE
// =====================================================

export const isValidCameraMode = (mode: string): mode is DroneCameraMode => {
  return DRONE_CAMERA_MODES.some((camera) => camera.id === mode);
};

// =====================================================
// CAMERA MODE VISUAL EFFECTS
// =====================================================

export interface DroneCameraVisualEffect {
  filter: string;
  overlay: string;
  overlayOpacity: number;
  scanlines: boolean;
  noise: boolean;
  glow: boolean;
}

export const DRONE_CAMERA_EFFECTS: Record<
  DroneCameraMode,
  DroneCameraVisualEffect
> = {
  daylight: {
    filter: "none",
    overlay: "transparent",
    overlayOpacity: 0,
    scanlines: false,
    noise: false,
    glow: false,
  },

  night: {
    filter:
      "grayscale(100%) sepia(100%) hue-rotate(65deg) saturate(400%) contrast(125%) brightness(85%)",
    overlay: "#00ff4420",
    overlayOpacity: 0.22,
    scanlines: true,
    noise: true,
    glow: true,
  },

  thermal: {
    filter:
      "grayscale(100%) sepia(100%) hue-rotate(250deg) saturate(500%) contrast(140%)",
    overlay: "#7c3aed20",
    overlayOpacity: 0.25,
    scanlines: false,
    noise: true,
    glow: true,
  },

  infrared: {
    filter: "grayscale(100%) contrast(160%) brightness(110%)",
    overlay: "#ff6b0020",
    overlayOpacity: 0.2,
    scanlines: true,
    noise: false,
    glow: false,
  },

  recon: {
    filter: "saturate(65%) contrast(130%) brightness(90%)",
    overlay: "#0ea5e920",
    overlayOpacity: 0.12,
    scanlines: true,
    noise: false,
    glow: true,
  },

  track: {
    filter: "contrast(125%) saturate(120%) brightness(95%)",
    overlay: "#ef444415",
    overlayOpacity: 0.15,
    scanlines: false,
    noise: false,
    glow: true,
  },
};

// =====================================================
// GET CAMERA VISUAL EFFECT
// =====================================================

export const getCameraVisualEffect = (
  mode: DroneCameraMode,
): DroneCameraVisualEffect => {
  return DRONE_CAMERA_EFFECTS[mode];
};

// =====================================================
// CAMERA MODE OPTIONS
// =====================================================

export const CAMERA_MODE_OPTIONS = DRONE_CAMERA_MODES.map((mode) => ({
  value: mode.id,
  label: mode.label,
  icon: mode.icon,
  color: mode.color,
}));
