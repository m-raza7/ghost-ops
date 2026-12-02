import { useCallback, useEffect, useRef, useState } from "react";

export function useIntelFullscreen() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // ======================================================
  // SYNC FULLSCREEN STATE
  // ======================================================

  useEffect(() => {
    const syncFullscreen = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    };

    document.addEventListener("fullscreenchange", syncFullscreen);

    // Initial state synchronization
    syncFullscreen();

    return () => {
      document.removeEventListener("fullscreenchange", syncFullscreen);
    };
  }, []);

  // ======================================================
  // TOGGLE FULLSCREEN
  // ======================================================

  const toggleFullscreen = useCallback(async () => {
    const element = containerRef.current;

    if (!element) {
      console.warn("Fullscreen container not found.");
      return;
    }

    try {
      // EXIT CURRENT FULLSCREEN
      if (document.fullscreenElement === element) {
        await document.exitFullscreen();
        return;
      }

      // EXIT ANOTHER FULLSCREEN ELEMENT FIRST
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }

      // ENTER FULLSCREEN
      await element.requestFullscreen();
    } catch (error) {
      console.error("Fullscreen operation failed:", error);
    }
  }, []);

  return {
    containerRef,
    isFullscreen,
    toggleFullscreen,
  };
}

export default useIntelFullscreen;
