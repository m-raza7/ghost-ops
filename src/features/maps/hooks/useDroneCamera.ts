import { useCallback, useEffect, useRef, useState } from "react";

import type { Map as MapLibreMap } from "maplibre-gl";

import {
  DEFAULT_DRONE_LOCATION,
  moveDroneCamera,
  changeDroneAltitude,
  rotateDroneCamera,
  tiltDroneCamera,
  zoomDroneCamera,
  resetDroneCamera,
  getDroneTelemetry,
} from "../services/mapService";

// =====================================================
// CONFIGURATION
// =====================================================

const MIN_ALTITUDE = 100;
const MAX_ALTITUDE = 10000;

const LAUNCH_ALTITUDE = 1800;

const CAMERA_ANIMATION_DURATION = 1200;

// =====================================================
// TYPES
// =====================================================

export interface DroneCameraControls {
  altitude: number;
  heading: number;
  pitch: number;

  // Actual simulated flight state
  isFlying: boolean;

  // Camera animation state
  isMoving: boolean;

  launch: () => void;
  changeAltitude: (altitude: number) => void;

  rotate: (direction: number) => void;
  tilt: (direction: number) => void;
  zoom: (direction: number) => void;

  returnToBase: () => void;
}

// =====================================================
// DRONE CAMERA HOOK
// =====================================================

export function useDroneCamera(map: MapLibreMap | null): DroneCameraControls {
  // ===================================================
  // CAMERA STATE
  // ===================================================

  const [altitude, setAltitude] = useState(DEFAULT_DRONE_LOCATION.altitude);

  const [heading, setHeading] = useState(0);

  const [pitch, setPitch] = useState(65);

  // Actual flight state, not animation state.
  const [isFlying, setIsFlying] = useState(false);

  // Indicates whether the camera is currently moving.
  const [isMoving, setIsMoving] = useState(false);

  // ===================================================
  // REFS
  // ===================================================

  const movementIdRef = useRef(0);

  const movementListenerRef = useRef<(() => void) | null>(null);

  const mountedRef = useRef(true);

  // ===================================================
  // TELEMETRY SYNCHRONIZATION
  // ===================================================

  const updateTelemetry = useCallback(() => {
    if (!map) return;

    try {
      const telemetry = getDroneTelemetry(map);

      if (!mountedRef.current) return;

      setAltitude(telemetry.altitude);
      setHeading(telemetry.heading);
      setPitch(telemetry.pitch);
    } catch (error) {
      console.warn("[GHOST UAV] TELEMETRY UPDATE FAILED:", error);
    }
  }, [map]);

  // ===================================================
  // REMOVE MOVEMENT LISTENER
  // ===================================================

  const removeMovementListener = useCallback(() => {
    const listener = movementListenerRef.current;

    if (!map || !listener) return;

    try {
      map.off("moveend", listener);
    } catch (error) {
      console.warn("[GHOST UAV] MOVEMENT LISTENER CLEANUP WARNING:", error);
    }

    movementListenerRef.current = null;
  }, [map]);

  // ===================================================
  // MAP MOVEMENT LISTENERS
  // ===================================================

  useEffect(() => {
    if (!map) return;

    mountedRef.current = true;

    const handleMove = () => {
      updateTelemetry();
    };

    const handleMoveEnd = () => {
      updateTelemetry();
    };

    map.on("move", handleMove);
    map.on("moveend", handleMoveEnd);

    updateTelemetry();

    return () => {
      map.off("move", handleMove);
      map.off("moveend", handleMoveEnd);
    };
  }, [map, updateTelemetry]);

  // ===================================================
  // CAMERA ANIMATION ENGINE
  // ===================================================

  const animateCamera = useCallback(
    (action: () => void, onComplete?: () => void) => {
      if (!map) return;

      // Generate a unique movement ID.
      const movementId = ++movementIdRef.current;

      // Remove the previous movement listener.
      removeMovementListener();

      // Stop any previous camera animation.
      map.stop();

      if (!mountedRef.current) return;

      setIsMoving(true);

      let completed = false;

      // ===============================================
      // MOVEMENT COMPLETION
      // ===============================================

      const finishMovement = () => {
        if (completed) return;

        completed = true;

        // Ignore callbacks belonging to older movements.
        if (movementId !== movementIdRef.current) {
          return;
        }

        removeMovementListener();

        if (!mountedRef.current) return;

        setIsMoving(false);

        updateTelemetry();

        onComplete?.();
      };

      // Save listener before registering it.
      movementListenerRef.current = finishMovement;

      map.once("moveend", finishMovement);

      // ===============================================
      // EXECUTE CAMERA ACTION
      // ===============================================

      try {
        action();

        // Some operations may not produce movement.
        if (!map.isMoving()) {
          finishMovement();
        }
      } catch (error) {
        removeMovementListener();

        if (mountedRef.current && movementId === movementIdRef.current) {
          setIsMoving(false);
        }

        console.error("[GHOST UAV] CAMERA MOVEMENT FAILED:", error);
      }
    },
    [map, removeMovementListener, updateTelemetry],
  );

  // ===================================================
  // LAUNCH DRONE
  // ===================================================

  const launch = useCallback(() => {
    if (!map) return;

    animateCamera(
      () => {
        moveDroneCamera(
          map,
          {
            ...DEFAULT_DRONE_LOCATION,
            altitude: LAUNCH_ALTITUDE,
          },
          CAMERA_ANIMATION_DURATION,
        );
      },
      () => {
        setIsFlying(true);

        console.info("[GHOST UAV] DRONE LAUNCH COMPLETE");
      },
    );
  }, [map, animateCamera]);

  // ===================================================
  // CHANGE ALTITUDE
  // ===================================================

  const changeAltitude = useCallback(
    (requestedAltitude: number) => {
      if (!map) return;

      const nextAltitude = Math.max(
        MIN_ALTITUDE,
        Math.min(MAX_ALTITUDE, requestedAltitude),
      );

      animateCamera(() => {
        changeDroneAltitude(map, nextAltitude, CAMERA_ANIMATION_DURATION);
      });
    },
    [map, animateCamera],
  );

  // ===================================================
  // ROTATE CAMERA
  // ===================================================

  const rotate = useCallback(
    (direction: number) => {
      if (!map) return;

      animateCamera(() => {
        rotateDroneCamera(map, direction, CAMERA_ANIMATION_DURATION);
      });
    },
    [map, animateCamera],
  );

  // ===================================================
  // TILT CAMERA
  // ===================================================

  const tilt = useCallback(
    (direction: number) => {
      if (!map) return;

      animateCamera(() => {
        tiltDroneCamera(map, direction, CAMERA_ANIMATION_DURATION);
      });
    },
    [map, animateCamera],
  );

  // ===================================================
  // ZOOM CAMERA
  // ===================================================

  const zoom = useCallback(
    (direction: number) => {
      if (!map) return;

      animateCamera(() => {
        zoomDroneCamera(map, direction, CAMERA_ANIMATION_DURATION);
      });
    },
    [map, animateCamera],
  );

  // ===================================================
  // RETURN TO BASE
  // ===================================================

  const returnToBase = useCallback(() => {
    if (!map) return;

    animateCamera(
      () => {
        resetDroneCamera(map, CAMERA_ANIMATION_DURATION);
      },
      () => {
        setIsFlying(false);

        console.info("[GHOST UAV] RETURN TO BASE COMPLETE");
      },
    );
  }, [map, animateCamera]);

  // ===================================================
  // CLEANUP
  // ===================================================

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;

      // Invalidate pending camera animations.
      movementIdRef.current += 1;

      const listener = movementListenerRef.current;

      if (map && listener) {
        try {
          map.off("moveend", listener);
        } catch {
          // Map may already have been destroyed.
        }

        movementListenerRef.current = null;
      }
    };
  }, [map]);

  // ===================================================
  // RETURN CONTROLS
  // ===================================================

  return {
    altitude,
    heading,
    pitch,

    isFlying,
    isMoving,

    launch,
    changeAltitude,

    rotate,
    tilt,
    zoom,

    returnToBase,
  };
}

export default useDroneCamera;
