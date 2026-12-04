import type {
  DroneConfiguration,
  DronePosition,
  DroneCameraSettings,
  DroneTelemetryData,
  DroneStatus,
  DroneEnvironment,
  DroneCameraMode,
  DroneMapSettings,
} from "../types/drone.types";

// =====================================================
// GHOST AI - DRONE CONFIGURATION
// =====================================================

// Default drone location: Nashik, Maharashtra, India

export const DEFAULT_DRONE_LOCATION: DronePosition = {
  latitude: 19.9975,
  longitude: 73.7898,
  altitude: 250,
};

// =====================================================
// DRONE INFORMATION
// =====================================================

export const DRONE_CONFIG: DroneConfiguration = {
  id: "GHOST-DRONE-01",
  name: "GHOST-01",
  model: "GHOST AI RECON DRONE",

  minAltitude: 100,
  maxAltitude: 10000,

  minSpeed: 0,
  maxSpeed: 120,

  minZoom: 1,
  maxZoom: 30,

  defaultPosition: DEFAULT_DRONE_LOCATION,
  defaultHeading: 0,
};

// =====================================================
// DEFAULT CAMERA SETTINGS
// =====================================================

export const DEFAULT_CAMERA_SETTINGS: DroneCameraSettings = {
  zoom: 1,
  brightness: 100,
  contrast: 100,
  exposure: 100,

  rotation: 0,
  tilt: -45,

  minZoom: DRONE_CONFIG.minZoom,
  maxZoom: DRONE_CONFIG.maxZoom,
};

// =====================================================
// DEFAULT CAMERA MODE
// =====================================================

export const DEFAULT_DRONE_CAMERA_MODE: DroneCameraMode = "daylight";

// =====================================================
// DEFAULT ENVIRONMENT
// =====================================================

export const DEFAULT_DRONE_ENVIRONMENT: DroneEnvironment = "clear";

// =====================================================
// DEFAULT DRONE STATUS
// =====================================================

export const DEFAULT_DRONE_STATUS: DroneStatus = {
  id: DRONE_CONFIG.id,
  name: DRONE_CONFIG.name,
  model: DRONE_CONFIG.model,

  connection: "online",
  flightStatus: "grounded",

  battery: 100,
  signalStrength: 100,
  satelliteCount: 12,

  gpsStatus: "connected",
  gpsAccuracy: 1.5,

  lastUpdated: 0,
};

// =====================================================
// DEFAULT TELEMETRY DATA
// =====================================================

export const DEFAULT_DRONE_TELEMETRY: DroneTelemetryData = {
  position: DEFAULT_DRONE_LOCATION,

  altitude: DEFAULT_DRONE_LOCATION.altitude,
  speed: 0,

  heading: 0,
  pitch: -45,
  roll: 0,

  battery: 100,
  signalStrength: 100,
  satelliteCount: 12,

  temperature: 28,
  windSpeed: 0,

  isFlying: false,
  isRecording: false,
};

// =====================================================
// DEFAULT MAP SETTINGS
// =====================================================

export const DEFAULT_DRONE_MAP_SETTINGS: DroneMapSettings = {
  latitude: DEFAULT_DRONE_LOCATION.latitude,
  longitude: DEFAULT_DRONE_LOCATION.longitude,
  altitude: DEFAULT_DRONE_LOCATION.altitude,

  heading: 0,
  pitch: -45,

  showCompass: true,
  showCrosshair: true,
  showAltitudeScale: true,
  showTelemetry: true,
  showTargetMarkers: true,
};

// =====================================================
// DRONE CAMERA LIMITS
// =====================================================

export const DRONE_CAMERA_LIMITS = {
  minZoom: 1,
  maxZoom: 30,

  minBrightness: 0,
  maxBrightness: 200,

  minContrast: 0,
  maxContrast: 200,

  minExposure: 0,
  maxExposure: 200,

  minTilt: -90,
  maxTilt: 0,

  minRotation: 0,
  maxRotation: 360,
} as const;

// =====================================================
// DRONE FLIGHT LIMITS
// =====================================================

export const DRONE_FLIGHT_LIMITS = {
  minAltitude: DRONE_CONFIG.minAltitude,
  maxAltitude: DRONE_CONFIG.maxAltitude,

  minSpeed: DRONE_CONFIG.minSpeed,
  maxSpeed: DRONE_CONFIG.maxSpeed,

  defaultAltitude: DEFAULT_DRONE_LOCATION.altitude,
  defaultSpeed: 0,
} as const;

// =====================================================
// DRONE CAMERA ANIMATION
// =====================================================

export const DRONE_CAMERA_ANIMATION = {
  duration: 2,

  defaultPitch: -45,
  defaultHeading: 0,

  zoomDuration: 0.5,
  rotationDuration: 0.6,
  tiltDuration: 0.6,
} as const;

// =====================================================
// DRONE MAP CONFIGURATION
// =====================================================

export const DRONE_MAP_CONFIG = {
  terrain: true,
  buildings: true,

  atmosphere: true,
  fog: true,

  requestRenderMode: false,

  showCredit: false,

  backgroundColor: "#07140f",

  defaultAltitude: DEFAULT_DRONE_LOCATION.altitude,

  minCameraHeight: 100,
  maxCameraHeight: 10000,
} as const;

// =====================================================
// DRONE UI CONFIGURATION
// =====================================================

export const DRONE_UI_CONFIG = {
  defaultLeftSidebarOpen: true,
  defaultRightSidebarOpen: true,

  defaultHUDVisible: true,
  defaultCompassVisible: true,
  defaultCrosshairVisible: true,

  defaultRecording: false,

  bottomFeedsVisible: true,

  animationDuration: 0.3,
} as const;

// =====================================================
// DRONE DEFAULT VALUES
// =====================================================

export const DRONE_DEFAULTS = {
  configuration: DRONE_CONFIG,

  location: DEFAULT_DRONE_LOCATION,

  camera: DEFAULT_CAMERA_SETTINGS,

  cameraMode: DEFAULT_DRONE_CAMERA_MODE,

  environment: DEFAULT_DRONE_ENVIRONMENT,

  status: DEFAULT_DRONE_STATUS,

  telemetry: DEFAULT_DRONE_TELEMETRY,

  map: DEFAULT_DRONE_MAP_SETTINGS,
};
