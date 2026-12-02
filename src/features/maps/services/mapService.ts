import { Map as MapLibreMap, setWorkerUrl } from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import "maplibre-gl/dist/maplibre-gl.css";

// Configure MapLibre worker before creating maps.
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

const MIN_ALTITUDE = 100;
const MAX_ALTITUDE = 10000;
const DEFAULT_PITCH = 65;

const API_KEY = import.meta.env.VITE_MAPTILER_KEY?.trim();

const hasValidApiKey = Boolean(
  API_KEY &&
  !API_KEY.includes("YOUR_COPIED_API_KEY") &&
  !API_KEY.includes("<") &&
  !API_KEY.includes(">") &&
  !API_KEY.includes('"') &&
  !API_KEY.includes("'"),
);

// MapTiler satellite style.
const SATELLITE_STYLE = hasValidApiKey
  ? `https://api.maptiler.com/maps/satellite-v4/style.json?key=${API_KEY}`
  : "";

// MapTiler terrain source.
const TERRAIN_URL = hasValidApiKey
  ? `https://api.maptiler.com/tiles/terrain-rgb-v2/tiles.json?key=${API_KEY}`
  : "";

// Fallback street map if MapTiler satellite initialization fails.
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

const removedMaps = new WeakSet<MapLibreMap>();

// =====================================================
// MAP VALIDATION
// =====================================================

function isMapAvailable(map: MapLibreMap): boolean {
  return !removedMaps.has(map);
}

// =====================================================
// ALTITUDE / ZOOM CONVERSION
// =====================================================

// Visual camera-height approximation, not actual UAV altitude.

function altitudeToZoom(altitude: number, latitude: number): number {
  const safeAltitude = Math.max(MIN_ALTITUDE, Math.min(MAX_ALTITUDE, altitude));

  const latitudeFactor = Math.max(0.01, Math.cos((latitude * Math.PI) / 180));

  const metersPerPixel = 156543.03392 * latitudeFactor;

  return Math.log2((metersPerPixel * 256) / safeAltitude);
}

function zoomToAltitude(zoom: number, latitude: number): number {
  const latitudeFactor = Math.max(0.01, Math.cos((latitude * Math.PI) / 180));

  const metersPerPixel = 156543.03392 * latitudeFactor;

  const altitude = (metersPerPixel * 256) / Math.pow(2, zoom);

  return Math.round(Math.max(MIN_ALTITUDE, Math.min(MAX_ALTITUDE, altitude)));
}

// =====================================================
// TERRAIN CONFIGURATION
// =====================================================

function enableTerrain(map: MapLibreMap): void {
  if (!isMapAvailable(map)) return;

  if (!hasValidApiKey || !TERRAIN_URL) {
    console.warn("[GHOST] Terrain unavailable. MapTiler API key is missing.");
    return;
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
  } catch (error) {
    // Terrain is optional. Never destroy the main map because
    // terrain could not be configured.
    console.warn("[GHOST] TERRAIN INITIALIZATION FAILED:", error);
  }
}

// =====================================================
// CREATE MAP
// =====================================================

export function createDroneViewer(
  container: HTMLDivElement,
): Promise<MapLibreMap> {
  return new Promise((resolve, reject) => {
    let map: MapLibreMap;

    let settled = false;
    let usingFallback = false;
    let terrainEnabled = false;

    let loadTimeout: ReturnType<typeof setTimeout>;

    if (!container) {
      reject(new Error("[GHOST] MAP CONTAINER NOT FOUND."));
      return;
    }

    // Start with satellite if a key exists.
    // Otherwise use the fallback map directly.
    const initialStyle = hasValidApiKey ? SATELLITE_STYLE : FALLBACK_STYLE;

    if (!hasValidApiKey) {
      usingFallback = true;

      console.warn("[GHOST] MAPTILER KEY MISSING. USING FALLBACK MAP.");
    }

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

        minZoom: 3,
        maxZoom: 19,
        maxPitch: 85,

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

    const cleanupListeners = () => {
      clearTimeout(loadTimeout);

      map.off("load", handleLoad);
      map.off("error", handleError);
    };

    // -----------------------------------------------
    // INITIALIZATION FAILURE
    // -----------------------------------------------

    const failInitialization = (error: unknown) => {
      if (settled) return;

      settled = true;
      cleanupListeners();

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
      cleanupListeners();

      try {
        // Enable terrain only on the MapTiler satellite map.
        if (!usingFallback && hasValidApiKey) {
          enableTerrain(map);
          terrainEnabled = true;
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
        // Do not destroy the map because an optional feature failed.
        console.error("[GHOST] MAP POST-INITIALIZATION WARNING:", error);

        resolve(map);
      }
    };

    // -----------------------------------------------
    // MAP RESOURCE ERROR
    // -----------------------------------------------

    const handleError = (event: { error: unknown }) => {
      const error = event.error;

      const errorMessage =
        error instanceof Error ? error.message : String(error);

      console.error("[GHOST] MAP RESOURCE ERROR:", error);

      // Before the initial map has loaded, try the fallback
      // if the MapTiler resource is forbidden.
      const isForbidden =
        errorMessage.includes("403") ||
        errorMessage.toLowerCase().includes("forbidden");

      if (!settled && !usingFallback && isForbidden) {
        console.warn(
          "[GHOST] MAPTILER ACCESS DENIED. SWITCHING TO FALLBACK MAP.",
        );

        try {
          usingFallback = true;

          map.setStyle(FALLBACK_STYLE);
        } catch (fallbackError) {
          failInitialization(fallbackError);
        }

        return;
      }

      // If the main map is already running, keep it alive.
      // A failed terrain or individual tile must not destroy it.
      if (settled) {
        console.warn(
          "[GHOST] MAP RESOURCE FAILED. EXISTING MAP WILL REMAIN ACTIVE.",
        );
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

  const safeAltitude = Math.max(
    MIN_ALTITUDE,
    Math.min(MAX_ALTITUDE, location.altitude),
  );

  map.flyTo({
    center: [location.longitude, location.latitude],

    zoom: altitudeToZoom(safeAltitude, location.latitude),

    pitch: map.getPitch(),
    bearing: map.getBearing(),

    duration,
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

export function rotateDroneCamera(
  map: MapLibreMap,
  direction: number,
  duration = 350,
): void {
  if (!isMapAvailable(map)) return;

  const rotation = direction * 15;

  map.rotateTo(map.getBearing() + rotation, { duration });
}

// =====================================================
// TILT CAMERA
// =====================================================

export function tiltDroneCamera(
  map: MapLibreMap,
  direction: number,
  duration = 350,
): void {
  if (!isMapAvailable(map)) return;

  const change = direction * 8;

  const nextPitch = Math.max(0, Math.min(85, map.getPitch() + change));

  map.easeTo({
    pitch: nextPitch,
    duration,
  });
}

// =====================================================
// ZOOM CAMERA
// =====================================================

export function zoomDroneCamera(
  map: MapLibreMap,
  direction: number,
  duration = 350,
): void {
  if (!isMapAvailable(map)) return;

  const nextZoom = Math.max(3, Math.min(19, map.getZoom() + direction));

  map.easeTo({
    zoom: nextZoom,
    duration,
  });
}

// =====================================================
// GET CAMERA TELEMETRY
// =====================================================

export function getDroneTelemetry(map: MapLibreMap): DroneTelemetryData {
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

    duration,
    essential: true,
  });
}

// =====================================================
// DESTROY MAP
// =====================================================

export function destroyDroneViewer(map: MapLibreMap): void {
  if (removedMaps.has(map)) return;

  removedMaps.add(map);

  map.remove();

  console.info("[GHOST] MAP INSTANCE DESTROYED");
}
