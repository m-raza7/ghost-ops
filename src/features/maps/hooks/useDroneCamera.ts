import { useCallback, useEffect, useRef, useState } from "react";

import type { Map as MapLibreMap } from "maplibre-gl";

import {
  DEFAULT_DRONE_LOCATION,
  moveDroneCamera,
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

interface DroneCameraControls {
  altitude: number;
  heading: number;
  pitch: number;
  isFlying: boolean;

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
  const [altitude, setAltitude] = useState(DEFAULT_DRONE_LOCATION.altitude);

  const [heading, setHeading] = useState(0);

  const [pitch, setPitch] = useState(65);

  const [isFlying, setIsFlying] = useState(false);

  // Identifies the latest camera animation.
  const movementIdRef = useRef(0);

  // Stores the currently active moveend listener.
  const movementListenerRef = useRef<(() => void) | null>(null);

  // ===================================================
  // TELEMETRY SYNCHRONIZATION
  // ===================================================

  const updateTelemetry = useCallback(() => {
    if (!map) return;

    try {
      const telemetry = getDroneTelemetry(map);

      setAltitude(telemetry.altitude);
      setHeading(telemetry.heading);
      setPitch(telemetry.pitch);
    } catch (error) {
      console.warn("[GHOST UAV] TELEMETRY UPDATE FAILED:", error);
    }
  }, [map]);

  // ===================================================
  // REMOVE PREVIOUS MOVEMENT LISTENER
  // ===================================================

  const removeMovementListener = useCallback(() => {
    if (!map || !movementListenerRef.current) return;

    map.off("moveend", movementListenerRef.current);

    movementListenerRef.current = null;
  }, [map]);

  // ===================================================
  // MAP MOVEMENT LISTENERS
  // ===================================================

  useEffect(() => {
    if (!map) return;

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
    (action: () => void) => {
      if (!map) return;

      const movementId = ++movementIdRef.current;

      // Remove the previous custom listener first.
      removeMovementListener();

      // Stop the previous animation before registering
      // the listener for the new animation.
      map.stop();

      setIsFlying(true);

      let completed = false;

      const finishMovement = () => {
        if (completed) return;

        completed = true;

        // Ignore stale animation callbacks.
        if (movementId !== movementIdRef.current) return;

        removeMovementListener();

        setIsFlying(false);

        updateTelemetry();
      };

      movementListenerRef.current = finishMovement;

      map.once("moveend", finishMovement);

      try {
        action();

        // Some camera operations may not produce a movement.
        if (!map.isMoving()) {
          finishMovement();
        }
      } catch (error) {
        removeMovementListener();

        if (movementId === movementIdRef.current) {
          setIsFlying(false);
        }

        console.error("[GHOST UAV] CAMERA MOVEMENT FAILED:", error);
      }
    },
    [map, removeMovementListener, updateTelemetry],
  );

  // ===================================================
  // LAUNCH CAMERA
  // ===================================================

  const launch = useCallback(() => {
    if (!map) return;

    animateCamera(() => {
      moveDroneCamera(
        map,
        {
          ...DEFAULT_DRONE_LOCATION,
          altitude: LAUNCH_ALTITUDE,
        },
        CAMERA_ANIMATION_DURATION,
      );
    });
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
        const center = map.getCenter();

        moveDroneCamera(
          map,
          {
            longitude: center.lng,
            latitude: center.lat,
            altitude: nextAltitude,
          },
          CAMERA_ANIMATION_DURATION,
        );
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

    animateCamera(() => {
      resetDroneCamera(map, CAMERA_ANIMATION_DURATION);
    });
  }, [map, animateCamera]);

  // ===================================================
  // CLEANUP
  // ===================================================

  useEffect(() => {
    return () => {
      movementIdRef.current += 1;

      if (map && movementListenerRef.current) {
        map.off("moveend", movementListenerRef.current);

        movementListenerRef.current = null;
      }

      setIsFlying(false);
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

    launch,
    changeAltitude,
    rotate,
    tilt,
    zoom,
    returnToBase,
  };
}
