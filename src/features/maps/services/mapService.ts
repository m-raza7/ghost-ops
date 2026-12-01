import { Map as MapLibreMap, setWorkerUrl } from "maplibre-gl";

import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";

import "maplibre-gl/dist/maplibre-gl.css";

// Configure the worker before creating any map.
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

const SATELLITE_STYLE = hasValidApiKey
  ? `https://api.maptiler.com/maps/satellite-v4/style.json?key=${API_KEY}`
  : "";

const TERRAIN_URL = hasValidApiKey
  ? `https://api.maptiler.com/tiles/terrain-rgb-v2/tiles.json?key=${API_KEY}`
  : "";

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
// 3D TERRAIN CONFIGURATION
// =====================================================

function enableTerrain(map: MapLibreMap): void {
  if (!isMapAvailable(map)) return;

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

  console.info("[GHOST] 3D TERRAIN ENABLED");
}

// =====================================================
// CREATE MAP
// =====================================================

export function createDroneViewer(
  container: HTMLDivElement,
): Promise<MapLibreMap> {
  return new Promise((resolve, reject) => {
    if (!hasValidApiKey) {
      reject(
        new Error(
          "[GHOST] Invalid MapTiler API key. Check VITE_MAPTILER_KEY in your root .env file.",
        ),
      );
      return;
    }

    let map: MapLibreMap;

    try {
      map = new MapLibreMap({
        container,
        style: SATELLITE_STYLE,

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

        // antialias removed for compatibility
        renderWorldCopies: false,

        attributionControl: {
          compact: true,
        },

        dragRotate: true,
        pitchWithRotate: true,
        cooperativeGestures: false,
      });
    } catch (error) {
      reject(error);
      return;
    }

    let settled = false;

    const cleanupListeners = () => {
      clearTimeout(loadTimeout);
      map.off("load", handleLoad);
      map.off("error", handleError);
    };

    const failInitialization = (error: unknown) => {
      if (settled) return;

      settled = true;
      cleanupListeners();

      const message =
        error instanceof Error
          ? error.message
          : "Unknown MapLibre initialization error.";

      destroyDroneViewer(map);

      reject(new Error(`[GHOST] MAP INITIALIZATION FAILED: ${message}`));
    };

    const handleLoad = () => {
      if (settled || !isMapAvailable(map)) return;

      try {
        enableTerrain(map);
        map.resize();

        settled = true;
        cleanupListeners();

        console.info("[GHOST] MAPLIBRE INITIALIZED");
        console.info("[GHOST] SATELLITE STYLE LOADED");
        console.info("[GHOST] TERRAIN SYSTEM READY");

        resolve(map);
      } catch (error) {
        failInitialization(error);
      }
    };

    const handleError = (event: { error: unknown }) => {
      console.error("[GHOST] MAP RESOURCE ERROR:", event.error);

      if (!settled) {
        failInitialization(event.error);
      }
    };

    const loadTimeout = setTimeout(() => {
      failInitialization(
        new Error(
          "Map loading timed out. Check your MapTiler API key and network connection.",
        ),
      );
    }, 30000);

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
