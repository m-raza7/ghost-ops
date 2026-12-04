/* ============================================================
   GHOST AI - DRONE OPERATIONS
   Central TypeScript Definitions
   ============================================================ */

/* ============================================================
   1. CAMERA MODES
   ============================================================ */

export type DroneCameraMode =
  | "daylight"
  | "night"
  | "thermal"
  | "infrared"
  | "recon"
  | "track";

export interface DroneCameraModeConfig {
  id: DroneCameraMode;
  label: string;
  description: string;
  icon: string;
  color: string;
  active: boolean;
}

/* ============================================================
   2. ENVIRONMENT
   ============================================================ */

export type DroneEnvironment =
  | "clear"
  | "fog"
  | "rain"
  | "snow"
  | "desert"
  | "forest"
  | "night"
  | "storm";

export interface DroneEnvironmentConfig {
  id: DroneEnvironment;
  label: string;
  description: string;
  icon: string;
  temperature?: number;
  visibility: number;
  intensity: number;
  effects: {
    particles: boolean;
    fog: boolean;
    colorGrading: boolean;
    atmosphericEffects: boolean;
  };
}

/* ============================================================
   3. DRONE STATUS
   ============================================================ */

export type DroneConnectionStatus =
  | "online"
  | "offline"
  | "connecting"
  | "warning";

export type DroneFlightStatus =
  | "grounded"
  | "taking-off"
  | "flying"
  | "hovering"
  | "landing"
  | "returning"
  | "emergency";

export interface DroneStatus {
  id: string;
  name: string;
  model: string;

  connection: DroneConnectionStatus;
  flightStatus: DroneFlightStatus;

  battery: number;
  signalStrength: number;
  satelliteCount: number;

  gpsStatus: "connected" | "searching" | "disconnected";
  gpsAccuracy: number;

  lastUpdated: number;
}

/* ============================================================
   4. DRONE TELEMETRY
   ============================================================ */

export interface DronePosition {
  latitude: number;
  longitude: number;
  altitude: number;
}

export interface DroneTelemetryData {
  position: DronePosition;

  altitude: number;
  speed: number;
  heading: number;
  pitch: number;
  roll: number;

  battery: number;
  signalStrength: number;
  satelliteCount: number;

  temperature: number;
  windSpeed: number;

  isFlying: boolean;
  isRecording: boolean;
}

/* ============================================================
   5. FLIGHT CONTROLS
   ============================================================ */

export type DroneDirection = "up" | "down" | "left" | "right";

export type DroneFlightAction =
  | "takeoff"
  | "land"
  | "return-home"
  | "hover"
  | "emergency-stop"
  | "reset";

export interface DroneFlightControls {
  isFlying: boolean;
  isTakingOff: boolean;
  isLanding: boolean;
  isReturning: boolean;

  altitude: number;
  speed: number;

  onTakeoff: () => void;
  onLand: () => void;
  onReturnHome: () => void;
  onHover: () => void;
  onEmergencyStop?: () => void;
  onReset: () => void;
}

/* ============================================================
   6. CAMERA CONTROLS
   ============================================================ */

// Numeric direction values match the existing camera hook.

export type CameraRotationDirection = -1 | 1;
export type CameraTiltDirection = -1 | 1;
export type CameraZoomDirection = -1 | 1;

export interface DroneCameraSettings {
  zoom: number;
  brightness: number;
  contrast: number;
  exposure: number;
  rotation: number;
  tilt: number;

  minZoom: number;
  maxZoom: number;
}

export interface DroneCameraControls {
  onZoom: (value: number) => void;
  onRotate: (direction: CameraRotationDirection) => void;
  onTilt: (direction: CameraTiltDirection) => void;
  onCenter: () => void;

  onBrightnessChange: (value: number) => void;
  onContrastChange: (value: number) => void;
  onExposureChange: (value: number) => void;
}

/* ============================================================
   7. SIDEBAR
   ============================================================ */

export type DroneSidebarTab = "mission" | "flight" | "tools";

export interface DroneSidebarState {
  leftCollapsed: boolean;
  rightCollapsed: boolean;

  activeTab: DroneSidebarTab;

  onToggleLeft: () => void;
  onToggleRight: () => void;
  onTabChange: (tab: DroneSidebarTab) => void;
}

/* ============================================================
   8. MAP AND HUD
   ============================================================ */

export interface DroneMapSettings {
  latitude: number;
  longitude: number;
  altitude: number;

  heading: number;
  pitch: number;

  showCompass: boolean;
  showCrosshair: boolean;
  showAltitudeScale: boolean;
  showTelemetry: boolean;
  showTargetMarkers: boolean;
}

export interface DroneHUDProps {
  altitude: number;
  speed: number;
  heading: number;

  latitude: number;
  longitude: number;

  battery: number;
  satelliteCount: number;

  visible?: boolean;
}

/* ============================================================
   9. RECORDING
   ============================================================ */

export interface DroneRecordingState {
  isRecording: boolean;
  recordingDuration: number;
  recordingStartedAt?: number;

  onStartRecording: () => void;
  onStopRecording: () => void;
}

/* ============================================================
   10. BOTTOM FEEDS
   ============================================================ */

export type DroneFeedType = "minimap" | "live" | "thermal" | "target";

export interface DroneFeedConfig {
  id: DroneFeedType;
  title: string;
  visible: boolean;
  expanded: boolean;
}

export interface DroneFeedProps {
  visible?: boolean;
  expanded?: boolean;
  onExpand?: () => void;
  onClose?: () => void;
}

export interface DroneBottomFeedsProps {
  position: DronePosition;
  cameraMode: DroneCameraMode;
  isRecording: boolean;

  onExpandFeed?: (feed: DroneFeedType) => void;
}

/* ============================================================
   11. WEATHER AND ENVIRONMENT
   ============================================================ */

export interface DroneWeatherData {
  temperature: number;
  condition: string;
  windSpeed: number;
  windDirection: number;
  humidity: number;
  visibility: number;
}

export interface DroneEnvironmentState {
  environment: DroneEnvironment;
  intensity: number;

  onEnvironmentChange: (environment: DroneEnvironment) => void;
  onIntensityChange: (value: number) => void;
}

/* ============================================================
   12. AUDIO
   ============================================================ */

export type DroneAudioStatus = "active" | "inactive" | "listening" | "speaking";

export interface DroneAudioState {
  enabled: boolean;
  microphoneEnabled: boolean;
  voiceLinkActive: boolean;

  status: DroneAudioStatus;

  onToggleAudio: () => void;
  onToggleMicrophone: () => void;
}

/* ============================================================
   13. DRONE CONFIGURATION
   ============================================================ */

export interface DroneConfiguration {
  id: string;
  name: string;
  model: string;

  maxAltitude: number;
  minAltitude: number;

  maxSpeed: number;
  minSpeed: number;

  maxZoom: number;
  minZoom: number;

  defaultPosition: DronePosition;
  defaultHeading: number;
}

/* ============================================================
   14. DRONE VIEW
   ============================================================ */

export interface DroneViewProps {
  className?: string;
  initialEnvironment?: DroneEnvironment;
  initialCameraMode?: DroneCameraMode;
  onClose?: () => void;
}

/* ============================================================
   15. COMPONENT PROPS
   ============================================================ */

export interface DroneHeaderProps {
  droneName: string;
  connectionStatus: DroneConnectionStatus;

  temperature: number;
  windSpeed: number;

  recording: boolean;

  onToggleRecording: () => void;
  onSettings?: () => void;
}

/* ============================================================
   16. LEFT SIDEBAR
   ============================================================ */

export interface DroneLeftSidebarProps {
  drone: DroneStatus;

  cameraMode: DroneCameraMode;
  environment: DroneEnvironment;

  cameraSettings: DroneCameraSettings;

  collapsed: boolean;

  onCameraModeChange: (mode: DroneCameraMode) => void;

  onEnvironmentChange: (environment: DroneEnvironment) => void;

  onCameraSettingsChange: (settings: Partial<DroneCameraSettings>) => void;

  onToggle: () => void;

  // Optional audio integration
  audioEnabled?: boolean;
  microphoneEnabled?: boolean;
  voiceLinkActive?: boolean;

  onToggleAudio?: () => void;
  onToggleMicrophone?: () => void;

  // Optional environment intensity (0–100)
  environmentIntensity?: number;
  onIntensityChange?: (value: number) => void;
}

/* ============================================================
   17. RIGHT SIDEBAR
   ============================================================ */

export interface DroneRightSidebarProps {
  visible: boolean;
  collapsed?: boolean;

  altitude: number;
  speed: number;
  heading?: number;
  battery?: number;

  minAltitude?: number;
  maxAltitude?: number;

  isFlying: boolean;

  onLaunch: () => void;
  onLand?: () => void;

  onReturnHome: () => void;
  onHover?: () => void;

  onAltitude: (value: number) => void;
  onSpeed?: (value: number) => void;

  onRotate: (direction: CameraRotationDirection) => void;
  onTilt: (direction: CameraTiltDirection) => void;
  onZoom: (direction: CameraZoomDirection) => void;

  onReset?: () => void;
  onToggle?: () => void;
}

/* ============================================================
   18. COMPASS AND CROSSHAIR
   ============================================================ */

export interface DroneCompassProps {
  heading: number;
  visible?: boolean;
}

export interface DroneCrosshairProps {
  visible?: boolean;
  locked?: boolean;
}

/* ============================================================
   19. STATUS BAR
   ============================================================ */

export interface DroneStatusBarProps {
  altitude: number;
  speed: number;
  heading: number;

  latitude: number;
  longitude: number;

  satelliteCount: number;
  battery: number;
}

/* ============================================================
   20. FLIGHT PANEL
   ============================================================ */

export interface DroneFlightPanelProps {
  altitude: number;
  speed: number;

  isFlying: boolean;

  onTakeoff: () => void;
  onLand: () => void;
  onReturnHome: () => void;
  onHover: () => void;

  onAltitudeChange: (value: number) => void;
  onSpeedChange: (value: number) => void;
}

/* ============================================================
   21. CAMERA MODE PANEL
   ============================================================ */

export interface DroneCameraModesProps {
  activeMode: DroneCameraMode;
  onChange: (mode: DroneCameraMode) => void;
}

/* ============================================================
   22. ENVIRONMENT PANEL
   ============================================================ */

export interface DroneEnvironmentPanelProps {
  activeEnvironment: DroneEnvironment;

  intensity?: number;

  onChange: (environment: DroneEnvironment) => void;
  onIntensityChange?: (value: number) => void;
}

/* ============================================================
   23. CAMERA SETTINGS PANEL
   ============================================================ */

export interface DroneCameraSettingsProps {
  settings: DroneCameraSettings;

  onChange: (settings: Partial<DroneCameraSettings>) => void;
}

/* ============================================================
   24. AUDIO PANEL
   ============================================================ */

export interface DroneAudioPanelProps {
  enabled: boolean;
  microphoneEnabled: boolean;
  voiceLinkActive: boolean;

  onToggleAudio: () => void;
  onToggleMicrophone: () => void;
}

/* ============================================================
   25. DRONE CONTROL PANEL
   ============================================================ */

export interface DroneControlsProps {
  altitude: number;
  speed: number;

  isFlying: boolean;

  onLaunch: () => void;
  onLand?: () => void;
  onReturnHome: () => void;

  onAltitude: (value: number) => void;

  onRotate: (direction: CameraRotationDirection) => void;
  onTilt: (direction: CameraTiltDirection) => void;
  onZoom: (direction: CameraZoomDirection) => void;
}

/* ============================================================
   26. MAP VIEW
   ============================================================ */

export interface DroneMapProps {
  position: DronePosition;

  altitude: number;
  heading: number;

  cameraMode: DroneCameraMode;
  environment: DroneEnvironment;

  isFlying: boolean;

  onPositionChange?: (position: DronePosition) => void;
}

/* ============================================================
   27. TARGET ANALYSIS
   ============================================================ */

export type DroneTargetStatus = "detected" | "tracking" | "lost" | "locked";

export interface DroneTarget {
  id: string;
  name: string;

  latitude: number;
  longitude: number;

  altitude?: number;

  status: DroneTargetStatus;
  confidence: number;

  detectedAt: number;
}

export interface DroneTargetFeedProps extends DroneFeedProps {
  targets?: DroneTarget[];
  selectedTarget?: string | null;

  onSelectTarget?: (id: string) => void;
}

/* ============================================================
   28. LIVE FEED
   ============================================================ */

export interface DroneLiveFeedProps extends DroneFeedProps {
  cameraMode: DroneCameraMode;
  isRecording: boolean;

  videoSource?: string;
}

/* ============================================================
   29. THERMAL FEED
   ============================================================ */

export interface DroneThermalFeedProps extends DroneFeedProps {
  isActive: boolean;
  temperature?: number;
}

/* ============================================================
   30. MINI MAP
   ============================================================ */

export interface DroneMiniMapProps extends DroneFeedProps {
  position: DronePosition;
  heading: number;
}

/* ============================================================
   31. GLOBAL DRONE UI STATE
   ============================================================ */

export interface DroneUIState {
  cameraMode: DroneCameraMode;
  environment: DroneEnvironment;
  environmentIntensity: number;

  leftSidebarOpen: boolean;
  rightSidebarOpen: boolean;

  activeTab: DroneSidebarTab;

  isFullscreen: boolean;
  isRecording: boolean;

  showHUD: boolean;
  showCompass: boolean;
  showCrosshair: boolean;

  selectedFeed: DroneFeedType | null;
}

/* ============================================================
   32. FULL DRONE DASHBOARD STATE
   ============================================================ */

export interface DroneDashboardState {
  drone: DroneStatus;

  telemetry: DroneTelemetryData;

  camera: DroneCameraSettings;

  environment: DroneEnvironment;
  environmentIntensity: number;

  cameraMode: DroneCameraMode;

  weather: DroneWeatherData;

  audio: DroneAudioState;

  ui: DroneUIState;
}

/* ============================================================
   33. VISUAL EFFECTS
   ============================================================ */

export interface DroneVisualEffectsProps {
  environment?: DroneEnvironment;
  cameraMode?: DroneCameraMode;

  // Environment intensity: 0–100
  intensity?: number;

  enabled?: boolean;
  className?: string;
}
