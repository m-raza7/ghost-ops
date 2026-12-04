import type {
  DroneEnvironment,
  DroneEnvironmentConfig,
} from "../types/drone.types";

// =====================================================
// GHOST AI - DRONE ENVIRONMENT CONFIGURATION
// =====================================================

export const DRONE_ENVIRONMENTS: DroneEnvironmentConfig[] = [
  // ---------------------------------------------------
  // 1. CLEAR ENVIRONMENT
  // ---------------------------------------------------

  {
    id: "clear",
    label: "Clear",
    description: "Clear daylight with normal visibility",
    icon: "sun",
    temperature: 28,
    visibility: 100,
    intensity: 0,

    effects: {
      particles: false,
      fog: false,
      colorGrading: false,
      atmosphericEffects: false,
    },
  },

  // ---------------------------------------------------
  // 2. FOG ENVIRONMENT
  // ---------------------------------------------------

  {
    id: "fog",
    label: "Fog",
    description: "Dense atmospheric fog with reduced visibility",
    icon: "cloud-fog",
    temperature: 16,
    visibility: 30,
    intensity: 70,

    effects: {
      particles: true,
      fog: true,
      colorGrading: true,
      atmosphericEffects: true,
    },
  },

  // ---------------------------------------------------
  // 3. RAIN ENVIRONMENT
  // ---------------------------------------------------

  {
    id: "rain",
    label: "Rain",
    description: "Rainfall with dark atmospheric conditions",
    icon: "cloud-rain",
    temperature: 19,
    visibility: 55,
    intensity: 65,

    effects: {
      particles: true,
      fog: true,
      colorGrading: true,
      atmosphericEffects: true,
    },
  },

  // ---------------------------------------------------
  // 4. SNOW ENVIRONMENT
  // ---------------------------------------------------

  {
    id: "snow",
    label: "Snow",
    description: "Snowfall with cold winter atmosphere",
    icon: "snowflake",
    temperature: -5,
    visibility: 60,
    intensity: 55,

    effects: {
      particles: true,
      fog: true,
      colorGrading: true,
      atmosphericEffects: true,
    },
  },

  // ---------------------------------------------------
  // 5. DESERT ENVIRONMENT
  // ---------------------------------------------------

  {
    id: "desert",
    label: "Desert",
    description: "Hot desert landscape with dust and heat haze",
    icon: "sun-dim",
    temperature: 42,
    visibility: 75,
    intensity: 60,

    effects: {
      particles: true,
      fog: false,
      colorGrading: true,
      atmosphericEffects: true,
    },
  },

  // ---------------------------------------------------
  // 6. FOREST ENVIRONMENT
  // ---------------------------------------------------

  {
    id: "forest",
    label: "Forest",
    description: "Dense green forest atmospheric environment",
    icon: "trees",
    temperature: 22,
    visibility: 80,
    intensity: 35,

    effects: {
      particles: true,
      fog: false,
      colorGrading: true,
      atmosphericEffects: true,
    },
  },

  // ---------------------------------------------------
  // 7. NIGHT ENVIRONMENT
  // ---------------------------------------------------

  {
    id: "night",
    label: "Night",
    description: "Dark nighttime environment with low visibility",
    icon: "moon",
    temperature: 12,
    visibility: 40,
    intensity: 45,

    effects: {
      particles: false,
      fog: false,
      colorGrading: true,
      atmosphericEffects: true,
    },
  },

  // ---------------------------------------------------
  // 8. STORM ENVIRONMENT
  // ---------------------------------------------------

  {
    id: "storm",
    label: "Storm",
    description: "Severe storm with rain, wind and dark clouds",
    icon: "cloud-lightning",
    temperature: 18,
    visibility: 20,
    intensity: 95,

    effects: {
      particles: true,
      fog: true,
      colorGrading: true,
      atmosphericEffects: true,
    },
  },
];

// =====================================================
// DEFAULT ENVIRONMENT
// =====================================================

export const DEFAULT_ENVIRONMENT: DroneEnvironment = "clear";

// =====================================================
// ENVIRONMENT COLORS
// =====================================================

export interface DroneEnvironmentColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  overlay: string;
  text: string;
  glow: string;
}

export const DRONE_ENVIRONMENT_COLORS: Record<
  DroneEnvironment,
  DroneEnvironmentColors
> = {
  clear: {
    primary: "#34d399",
    secondary: "#10b981",
    accent: "#a7f3d0",
    background: "#071a13",
    overlay: "rgba(16, 185, 129, 0.04)",
    text: "#d1fae5",
    glow: "rgba(52, 211, 153, 0.25)",
  },

  fog: {
    primary: "#94a3b8",
    secondary: "#64748b",
    accent: "#cbd5e1",
    background: "#111b27",
    overlay: "rgba(148, 163, 184, 0.18)",
    text: "#e2e8f0",
    glow: "rgba(148, 163, 184, 0.25)",
  },

  rain: {
    primary: "#38bdf8",
    secondary: "#0284c7",
    accent: "#bae6fd",
    background: "#071827",
    overlay: "rgba(14, 165, 233, 0.12)",
    text: "#e0f2fe",
    glow: "rgba(56, 189, 248, 0.25)",
  },

  snow: {
    primary: "#7dd3fc",
    secondary: "#38bdf8",
    accent: "#e0f2fe",
    background: "#102333",
    overlay: "rgba(186, 230, 253, 0.16)",
    text: "#f0f9ff",
    glow: "rgba(125, 211, 252, 0.3)",
  },

  desert: {
    primary: "#fbbf24",
    secondary: "#d97706",
    accent: "#fde68a",
    background: "#24170b",
    overlay: "rgba(217, 119, 6, 0.12)",
    text: "#fef3c7",
    glow: "rgba(251, 191, 36, 0.25)",
  },

  forest: {
    primary: "#4ade80",
    secondary: "#16a34a",
    accent: "#bbf7d0",
    background: "#071b11",
    overlay: "rgba(34, 197, 94, 0.1)",
    text: "#dcfce7",
    glow: "rgba(74, 222, 128, 0.25)",
  },

  night: {
    primary: "#818cf8",
    secondary: "#6366f1",
    accent: "#c7d2fe",
    background: "#080d20",
    overlay: "rgba(99, 102, 241, 0.14)",
    text: "#e0e7ff",
    glow: "rgba(129, 140, 248, 0.25)",
  },

  storm: {
    primary: "#a78bfa",
    secondary: "#7c3aed",
    accent: "#ddd6fe",
    background: "#100b20",
    overlay: "rgba(124, 58, 237, 0.16)",
    text: "#ede9fe",
    glow: "rgba(167, 139, 250, 0.3)",
  },
};

// =====================================================
// ENVIRONMENT LOOKUP
// =====================================================

export const getDroneEnvironment = (
  environment: DroneEnvironment,
): DroneEnvironmentConfig | undefined => {
  return DRONE_ENVIRONMENTS.find((item) => item.id === environment);
};

// =====================================================
// ENVIRONMENT COLOR LOOKUP
// =====================================================

export const getEnvironmentColors = (
  environment: DroneEnvironment,
): DroneEnvironmentColors => {
  return DRONE_ENVIRONMENT_COLORS[environment];
};

// =====================================================
// ENVIRONMENT LABEL
// =====================================================

export const getEnvironmentLabel = (environment: DroneEnvironment): string => {
  return getDroneEnvironment(environment)?.label ?? "Clear";
};

// =====================================================
// ENVIRONMENT VALIDATION
// =====================================================

export const isValidEnvironment = (
  environment: string,
): environment is DroneEnvironment => {
  return DRONE_ENVIRONMENTS.some((item) => item.id === environment);
};

// =====================================================
// ENVIRONMENT OPTIONS
// =====================================================

export const DRONE_ENVIRONMENT_OPTIONS = DRONE_ENVIRONMENTS.map(
  (environment) => ({
    value: environment.id,
    label: environment.label,
    icon: environment.icon,
    description: environment.description,
    color: DRONE_ENVIRONMENT_COLORS[environment.id].primary,
  }),
);
