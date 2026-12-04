import { Map as MapLibreMap, setWorkerUrl } from "maplibre-gl";

import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import "maplibre-gl/dist/maplibre-gl.css";

// Configure the MapLibre worker before creating maps.
setWorkerUrl(workerUrl);

// =====================================================
// TYPES
// =====================================================

export interface DroneLocation {
  longitude: number;
  latitude: number;
  altitude: number;
}

export interface DroneTelemetryData {
  longitude: number;
  latitude: number;
  altitude: number;
  heading: number;
  pitch: number;
}

// =====================================================
// DEFAULT CONFIGURATION
// =====================================================

export const DEFAULT_DRONE_LOCATION: DroneLocation = {
  longitude: 73.7898,
  latitude: 19.9975,
  altitude: 2500,
};

export const DRONE_CAMERA_LIMITS = {
  minAltitude: 100,
  maxAltitude: 10000,
  minZoom: 3,
  maxZoom: 19,
  minPitch: 0,
  maxPitch: 85,
  rotationStep: 15,
  tiltStep: 8,
} as const;

const DEFAULT_PITCH = 65;

const API_KEY = import.meta.env.VITE_MAPTILER_KEY?.trim();

const hasValidApiKey = Boolean(
  API_KEY &&
  !API_KEY.includes("YOUR_COPIED_API_KEY") &&
  !API_KEY.includes("YOUR_MAPTILER_KEY") &&
  !API_KEY.includes("<") &&
  !API_KEY.includes(">") &&
  !API_KEY.includes('"') &&
  !API_KEY.includes("'"),
);

// =====================================================
// MAP STYLES
// =====================================================

const SATELLITE_STYLE = hasValidApiKey
  ? `https://api.maptiler.com/maps/satellite-v4/style.json?key=${API_KEY}`
  : "";

const TERRAIN_URL = hasValidApiKey
  ? `https://api.maptiler.com/tiles/terrain-rgb-v2/tiles.json?key=${API_KEY}`
  : "";

const FALLBACK_STYLE = {
  version: 8 as const,

  sources: {
    "osm-raster": {
      type: "raster" as const,
      tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
      tileSize: 256,
      attribution: "© OpenStreetMap contributors",
    },
  },

  layers: [
    {
      id: "osm-raster-layer",
      type: "raster" as const,
      source: "osm-raster",
      minzoom: 0,
      maxzoom: 19,
    },
  ],
};

// Track destroyed map instances.
const removedMaps = new WeakSet<MapLibreMap>();

// =====================================================
// HELPERS
// =====================================================

function isMapAvailable(map: MapLibreMap): boolean {
  return Boolean(map) && !removedMaps.has(map);
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function getSafeNumber(value: number, fallback: number): number {
  return Number.isFinite(value) ? value : fallback;
}

function isForbiddenError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error);

  return message.includes("403") || message.toLowerCase().includes("forbidden");
}

// =====================================================
// ALTITUDE / ZOOM CONVERSION
// =====================================================

// IMPORTANT:
// MapLibre zoom is not a physical drone altitude.
// This is a visual camera-height approximation used
// to display estimated altitude in the dashboard.

function altitudeToZoom(altitude: number, latitude: number): number {
  const safeAltitude = clamp(
    getSafeNumber(altitude, DEFAULT_DRONE_LOCATION.altitude),
    DRONE_CAMERA_LIMITS.minAltitude,
    DRONE_CAMERA_LIMITS.maxAltitude,
  );

  const safeLatitude = clamp(
    getSafeNumber(latitude, DEFAULT_DRONE_LOCATION.latitude),
    -85,
    85,
  );

  const latitudeFactor = Math.max(
    0.01,
    Math.cos((safeLatitude * Math.PI) / 180),
  );

  const metersPerPixel = 156543.03392 * latitudeFactor;

  const zoom = Math.log2((metersPerPixel * 256) / safeAltitude);

  return clamp(zoom, DRONE_CAMERA_LIMITS.minZoom, DRONE_CAMERA_LIMITS.maxZoom);
}

function zoomToAltitude(zoom: number, latitude: number): number {
  const safeZoom = clamp(
    getSafeNumber(
      zoom,
      altitudeToZoom(
        DEFAULT_DRONE_LOCATION.altitude,
        DEFAULT_DRONE_LOCATION.latitude,
      ),
    ),
    DRONE_CAMERA_LIMITS.minZoom,
    DRONE_CAMERA_LIMITS.maxZoom,
  );

  const safeLatitude = clamp(
    getSafeNumber(latitude, DEFAULT_DRONE_LOCATION.latitude),
    -85,
    85,
  );

  const latitudeFactor = Math.max(
    0.01,
    Math.cos((safeLatitude * Math.PI) / 180),
  );

  const metersPerPixel = 156543.03392 * latitudeFactor;

  const altitude = (metersPerPixel * 256) / Math.pow(2, safeZoom);

  return Math.round(
    clamp(
      altitude,
      DRONE_CAMERA_LIMITS.minAltitude,
      DRONE_CAMERA_LIMITS.maxAltitude,
    ),
  );
}

// =====================================================
// TERRAIN CONFIGURATION
// =====================================================

function enableTerrain(map: MapLibreMap): boolean {
  if (!isMapAvailable(map)) return false;

  if (!hasValidApiKey || !TERRAIN_URL) {
    console.warn("[GHOST] Terrain unavailable. MapTiler API key is missing.");

    return false;
  }

  try {
    if (!map.getSource("ghost-terrain")) {
      map.addSource("ghost-terrain", {
        type: "raster-dem",
        url: TERRAIN_URL,
        tileSize: 256,
        encoding: "mapbox",
        maxzoom: 14,
      });
    }

    map.setTerrain({
      source: "ghost-terrain",
      exaggeration: 1.35,
    });

    console.info("[GHOST] 3D TERRAIN CONFIGURED");

    return true;
  } catch (error) {
    console.warn("[GHOST] TERRAIN INITIALIZATION FAILED:", error);

    return false;
  }
}

// =====================================================
// CREATE MAP
// =====================================================

export function createDroneViewer(
  container: HTMLDivElement,
): Promise<MapLibreMap> {
  return new Promise((resolve, reject) => {
    if (!container || !container.isConnected) {
      reject(new Error("[GHOST] MAP CONTAINER NOT FOUND."));

      return;
    }

    let map: MapLibreMap;

    let settled = false;
    let usingFallback = !hasValidApiKey;
    let fallbackAttempted = false;

    let loadTimeout: ReturnType<typeof setTimeout>;

    const initialStyle = hasValidApiKey ? SATELLITE_STYLE : FALLBACK_STYLE;

    if (!hasValidApiKey) {
      console.warn("[GHOST] MAPTILER KEY MISSING. USING FALLBACK MAP.");
    }

    // -----------------------------------------------
    // CREATE MAP INSTANCE
    // -----------------------------------------------

    try {
      map = new MapLibreMap({
        container,
        style: initialStyle,

        center: [
          DEFAULT_DRONE_LOCATION.longitude,
          DEFAULT_DRONE_LOCATION.latitude,
        ],

        zoom: altitudeToZoom(
          DEFAULT_DRONE_LOCATION.altitude,
          DEFAULT_DRONE_LOCATION.latitude,
        ),

        pitch: DEFAULT_PITCH,
        bearing: 0,

        minZoom: DRONE_CAMERA_LIMITS.minZoom,
        maxZoom: DRONE_CAMERA_LIMITS.maxZoom,
        maxPitch: DRONE_CAMERA_LIMITS.maxPitch,

        renderWorldCopies: false,

        attributionControl: {
          compact: true,
        },

        dragRotate: true,
        pitchWithRotate: true,
        cooperativeGestures: false,
      });
    } catch (error) {
      reject(
        new Error(
          `[GHOST] MAP CREATION FAILED: ${
            error instanceof Error ? error.message : String(error)
          }`,
        ),
      );

      return;
    }

    // -----------------------------------------------
    // CLEANUP
    // -----------------------------------------------

    const cleanupLoadListener = () => {
      clearTimeout(loadTimeout);
      map.off("load", handleLoad);
    };

    const failInitialization = (error: unknown) => {
      if (settled) return;

      settled = true;

      cleanupLoadListener();
      map.off("error", handleError);

      const message = error instanceof Error ? error.message : String(error);

      destroyDroneViewer(map);

      reject(new Error(`[GHOST] MAP INITIALIZATION FAILED: ${message}`));
    };

    // -----------------------------------------------
    // MAP LOADED
    // -----------------------------------------------

    const handleLoad = () => {
      if (settled || !isMapAvailable(map)) return;

      settled = true;

      cleanupLoadListener();

      try {
        let terrainEnabled = false;

        if (!usingFallback && hasValidApiKey) {
          terrainEnabled = enableTerrain(map);
        }

        map.resize();

        console.info("[GHOST] MAPLIBRE INITIALIZED");

        console.info(
          usingFallback
            ? "[GHOST] FALLBACK STREET MAP ACTIVE"
            : "[GHOST] SATELLITE STYLE LOADED",
        );

        if (terrainEnabled) {
          console.info("[GHOST] TERRAIN SYSTEM CONFIGURED");
        }

        resolve(map);
      } catch (error) {
        // Terrain and optional features must not
        // destroy an otherwise usable map.
        console.warn("[GHOST] MAP POST-INITIALIZATION WARNING:", error);

        resolve(map);
      }
    };

    // -----------------------------------------------
    // MAP RESOURCE ERRORS
    // -----------------------------------------------

    const handleError = (event: { error?: unknown }) => {
      const error = event.error;

      console.error("[GHOST] MAP RESOURCE ERROR:", error);

      // Only attempt fallback once, and only while
      // the initial satellite map is loading.
      if (
        !settled &&
        !usingFallback &&
        !fallbackAttempted &&
        isForbiddenError(error)
      ) {
        fallbackAttempted = true;
        usingFallback = true;

        console.warn(
          "[GHOST] MAPTILER ACCESS DENIED. SWITCHING TO FALLBACK MAP.",
        );

        try {
          map.setStyle(FALLBACK_STYLE);
        } catch (fallbackError) {
          failInitialization(fallbackError);
        }

        return;
      }

      // Keep the existing map alive when an individual
      // tile, terrain resource, or source fails.
      if (settled) {
        console.warn("[GHOST] RESOURCE FAILED. EXISTING MAP REMAINS ACTIVE.");
      }
    };

    // -----------------------------------------------
    // LOAD TIMEOUT
    // -----------------------------------------------

    loadTimeout = setTimeout(() => {
      if (settled) return;

      failInitialization(
        new Error(
          "Map loading timed out. Check your MapTiler key, network connection and tile service access.",
        ),
      );
    }, 45000);

    // -----------------------------------------------
    // REGISTER EVENTS
    // -----------------------------------------------

    map.once("load", handleLoad);
    map.on("error", handleError);
  });
}

// =====================================================
// MOVE CAMERA
// =====================================================

export function moveDroneCamera(
  map: MapLibreMap,
  location: DroneLocation,
  duration = 2000,
): void {
  if (!isMapAvailable(map)) return;

  const longitude = getSafeNumber(
    location.longitude,
    DEFAULT_DRONE_LOCATION.longitude,
  );

  const latitude = clamp(
    getSafeNumber(location.latitude, DEFAULT_DRONE_LOCATION.latitude),
    -85,
    85,
  );

  const altitude = clamp(
    getSafeNumber(location.altitude, DEFAULT_DRONE_LOCATION.altitude),
    DRONE_CAMERA_LIMITS.minAltitude,
    DRONE_CAMERA_LIMITS.maxAltitude,
  );

  map.flyTo({
    center: [longitude, latitude],

    zoom: altitudeToZoom(altitude, latitude),

    pitch: map.getPitch(),
    bearing: map.getBearing(),

    duration: Math.max(0, duration),
    essential: true,
  });
}

// =====================================================
// CHANGE ALTITUDE
// =====================================================

export function changeDroneAltitude(
  map: MapLibreMap,
  altitude: number,
  duration = 1500,
): void {
  if (!isMapAvailable(map)) return;

  const center = map.getCenter();

  moveDroneCamera(
    map,
    {
      longitude: center.lng,
      latitude: center.lat,
      altitude,
    },
    duration,
  );
}

// =====================================================
// ROTATE CAMERA
// =====================================================

// direction: -1 = left, 1 = right

export function rotateDroneCamera(
  map: MapLibreMap,
  direction: number,
  duration = 350,
): void {
  if (!isMapAvailable(map)) return;

  const safeDirection = Math.sign(getSafeNumber(direction, 0));

  if (safeDirection === 0) return;

  const rotation = safeDirection * DRONE_CAMERA_LIMITS.rotationStep;

  const nextBearing = map.getBearing() + rotation;

  map.rotateTo(nextBearing, {
    duration: Math.max(0, duration),
    essential: true,
  });
}

// =====================================================
// TILT CAMERA
// =====================================================

// direction: -1 = decrease pitch, 1 = increase pitch

export function tiltDroneCamera(
  map: MapLibreMap,
  direction: number,
  duration = 350,
): void {
  if (!isMapAvailable(map)) return;

  const safeDirection = Math.sign(getSafeNumber(direction, 0));

  if (safeDirection === 0) return;

  const change = safeDirection * DRONE_CAMERA_LIMITS.tiltStep;

  const nextPitch = clamp(
    map.getPitch() + change,
    DRONE_CAMERA_LIMITS.minPitch,
    DRONE_CAMERA_LIMITS.maxPitch,
  );

  map.easeTo({
    pitch: nextPitch,
    duration: Math.max(0, duration),
    essential: true,
  });
}

// =====================================================
// ZOOM CAMERA
// =====================================================

// direction: -1 = zoom out, 1 = zoom in

export function zoomDroneCamera(
  map: MapLibreMap,
  direction: number,
  duration = 350,
): void {
  if (!isMapAvailable(map)) return;

  const safeDirection = Math.sign(getSafeNumber(direction, 0));

  if (safeDirection === 0) return;

  const nextZoom = clamp(
    map.getZoom() + safeDirection,
    DRONE_CAMERA_LIMITS.minZoom,
    DRONE_CAMERA_LIMITS.maxZoom,
  );

  map.easeTo({
    zoom: nextZoom,
    duration: Math.max(0, duration),
    essential: true,
  });
}

// =====================================================
// GET CAMERA TELEMETRY
// =====================================================

export function getDroneTelemetry(map: MapLibreMap): DroneTelemetryData {
  if (!isMapAvailable(map)) {
    return {
      longitude: DEFAULT_DRONE_LOCATION.longitude,
      latitude: DEFAULT_DRONE_LOCATION.latitude,
      altitude: DEFAULT_DRONE_LOCATION.altitude,
      heading: 0,
      pitch: DEFAULT_PITCH,
    };
  }

  const center = map.getCenter();

  return {
    longitude: Number(center.lng.toFixed(6)),

    latitude: Number(center.lat.toFixed(6)),

    altitude: zoomToAltitude(map.getZoom(), center.lat),

    heading: Math.round((map.getBearing() + 360) % 360),

    pitch: Math.round(map.getPitch()),
  };
}

// =====================================================
// RESET CAMERA
// =====================================================

export function resetDroneCamera(map: MapLibreMap, duration = 2500): void {
  if (!isMapAvailable(map)) return;

  map.flyTo({
    center: [DEFAULT_DRONE_LOCATION.longitude, DEFAULT_DRONE_LOCATION.latitude],

    zoom: altitudeToZoom(
      DEFAULT_DRONE_LOCATION.altitude,
      DEFAULT_DRONE_LOCATION.latitude,
    ),

    bearing: 0,
    pitch: DEFAULT_PITCH,

    duration: Math.max(0, duration),
    essential: true,
  });
}

// =====================================================
// DESTROY MAP
// =====================================================

export function destroyDroneViewer(map: MapLibreMap): void {
  if (!map || removedMaps.has(map)) return;

  removedMaps.add(map);

  try {
    map.remove();

    console.info("[GHOST] MAP INSTANCE DESTROYED");
  } catch (error) {
    console.warn("[GHOST] MAP CLEANUP WARNING:", error);
  }
}
