import { useCallback, useMemo, useState } from "react";

import type {
  DroneEnvironment,
  DroneEnvironmentState,
} from "../types/drone.types";

import {
  DRONE_ENVIRONMENTS,
  DRONE_ENVIRONMENT_COLORS,
  DEFAULT_ENVIRONMENT,
  getDroneEnvironment,
  getEnvironmentColors,
} from "../config/droneEnvironments";

// =====================================================
// ENVIRONMENT EFFECT SETTINGS
// =====================================================

export interface DroneEnvironmentVisuals {
  environment: DroneEnvironment;
  intensity: number;

  primary: string;
  secondary: string;
  accent: string;
  background: string;
  overlay: string;
  text: string;
  glow: string;

  visibility: number;
  temperature?: number;

  particles: boolean;
  fog: boolean;
  colorGrading: boolean;
  atmosphericEffects: boolean;
}

// =====================================================
// HOOK OPTIONS
// =====================================================

export interface UseDroneEnvironmentOptions {
  initialEnvironment?: DroneEnvironment;
  initialIntensity?: number;

  onEnvironmentApply?: (visuals: DroneEnvironmentVisuals) => void;
}

// =====================================================
// HOOK RETURN TYPE
// =====================================================

export interface UseDroneEnvironmentReturn extends DroneEnvironmentState {
  environmentConfig: ReturnType<typeof getDroneEnvironment>;

  colors: ReturnType<typeof getEnvironmentColors>;

  visuals: DroneEnvironmentVisuals;

  isDefaultEnvironment: boolean;

  setEnvironment: (environment: DroneEnvironment) => void;

  setIntensity: (intensity: number) => void;

  resetEnvironment: () => void;
}

// =====================================================
// HELPER: LIMIT INTENSITY
// =====================================================

const clampIntensity = (value: number): number => {
  return Math.min(100, Math.max(0, value));
};

// =====================================================
// GHOST AI - DRONE ENVIRONMENT HOOK
// =====================================================

export function useDroneEnvironment(
  options: UseDroneEnvironmentOptions = {},
): UseDroneEnvironmentReturn {
  const {
    initialEnvironment = DEFAULT_ENVIRONMENT,
    initialIntensity,
    onEnvironmentApply,
  } = options;

  // ===================================================
  // ENVIRONMENT STATE
  // ===================================================

  const [environment, setEnvironmentState] =
    useState<DroneEnvironment>(initialEnvironment);

  const initialConfig = getDroneEnvironment(initialEnvironment);

  const [intensity, setIntensityState] = useState(
    clampIntensity(initialIntensity ?? initialConfig?.intensity ?? 0),
  );

  // ===================================================
  // SELECTED ENVIRONMENT CONFIGURATION
  // ===================================================

  const environmentConfig = useMemo(() => {
    return getDroneEnvironment(environment);
  }, [environment]);

  // ===================================================
  // ENVIRONMENT COLORS
  // ===================================================

  const colors = useMemo(() => {
    return getEnvironmentColors(environment);
  }, [environment]);

  // ===================================================
  // VISUAL EFFECT CONFIGURATION
  // ===================================================

  const visuals = useMemo<DroneEnvironmentVisuals>(() => {
    const config = environmentConfig;

    return {
      environment,
      intensity,

      primary: colors.primary,
      secondary: colors.secondary,
      accent: colors.accent,
      background: colors.background,
      overlay: colors.overlay,
      text: colors.text,
      glow: colors.glow,

      visibility: config
        ? Math.max(0, Math.min(100, config.visibility * (1 - intensity / 200)))
        : 100,

      temperature: config?.temperature,

      particles: config?.effects.particles ?? false,
      fog: config?.effects.fog ?? false,
      colorGrading: config?.effects.colorGrading ?? false,
      atmosphericEffects: config?.effects.atmosphericEffects ?? false,
    };
  }, [environment, intensity, environmentConfig, colors]);

  // ===================================================
  // CHANGE ENVIRONMENT
  // ===================================================

  const setEnvironment = useCallback((nextEnvironment: DroneEnvironment) => {
    const nextConfig = getDroneEnvironment(nextEnvironment);

    if (!nextConfig) return;

    setEnvironmentState(nextEnvironment);

    // Restore the preset's default intensity.
    setIntensityState(clampIntensity(nextConfig.intensity));
  }, []);

  // ===================================================
  // CHANGE ENVIRONMENT INTENSITY
  // ===================================================

  const setIntensity = useCallback((value: number) => {
    setIntensityState(clampIntensity(value));
  }, []);

  // ===================================================
  // RESET ENVIRONMENT
  // ===================================================

  const resetEnvironment = useCallback(() => {
    setEnvironmentState(DEFAULT_ENVIRONMENT);

    const defaultConfig = getDroneEnvironment(DEFAULT_ENVIRONMENT);

    setIntensityState(clampIntensity(defaultConfig?.intensity ?? 0));
  }, []);

  // ===================================================
  // APPLY ENVIRONMENT CALLBACK
  // ===================================================

  // This callback lets the parent connect the selected
  // visual configuration to Cesium or another renderer.

  // ===================================================
  // DEFAULT ENVIRONMENT CHECK
  // ===================================================

  const isDefaultEnvironment = environment === DEFAULT_ENVIRONMENT;

  // ===================================================
  // RETURN HOOK VALUES
  // ===================================================

  return {
    environment,
    intensity,

    onEnvironmentChange: setEnvironment,
    onIntensityChange: setIntensity,

    environmentConfig,
    colors,
    visuals,

    isDefaultEnvironment,

    setEnvironment,
    setIntensity,

    resetEnvironment,
  };
}

export default useDroneEnvironment;
