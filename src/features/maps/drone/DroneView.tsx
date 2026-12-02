import { useCallback, useEffect, useRef, useState } from "react";

import { gsap } from "gsap";
import { AnimatePresence, motion } from "motion/react";
import type { Map as MapLibreMap } from "maplibre-gl";

import {
  AlertTriangle,
  LoaderCircle,
  Maximize2,
  Minimize2,
  RefreshCw,
  X,
} from "lucide-react";

import { createDroneViewer, destroyDroneViewer } from "../services/mapService";

import { useDroneCamera } from "../hooks/useDroneCamera";
import { useDroneAudio } from "../hooks/useDroneAudio";

import { DroneControls } from "./DroneControls";
import { DroneHUD } from "./DroneHUD";
import { DroneTelemetry } from "./DroneTelemetry";
import DroneAudioControls from "../components/DroneAudioControls";

import "maplibre-gl/dist/maplibre-gl.css";
import "./drone.css";

interface DroneViewProps {
  onClose?: () => void;
}

export function DroneView({ onClose }: DroneViewProps) {
  // ===================================================
  // REFS
  // ===================================================

  const rootRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  // ===================================================
  // MAP STATE
  // ===================================================

  const [viewer, setViewer] = useState<MapLibreMap | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ===================================================
  // UI STATE
  // ===================================================

  const [showControls, setShowControls] = useState(true);
  const [showAudio, setShowAudio] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  // ===================================================
  // CAMERA SYSTEM
  // ===================================================

  const {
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
  } = useDroneCamera(viewer);

  // ===================================================
  // SPATIAL AUDIO SYSTEM
  // ===================================================

  const {
    active: audioActive,
    muted,
    volume,
    start: startAudio,
    stop: stopAudio,
    toggleMute,
    changeVolume,
    playRadio,
    playBeep,
    playWarning,
  } = useDroneAudio();

  // ===================================================
  // MAP INITIALIZATION
  // ===================================================

  useEffect(() => {
    const container = mapRef.current;

    if (!container) return;

    let mounted = true;
    let localMap: MapLibreMap | null = null;

    setLoading(true);
    setError(null);
    setViewer(null);

    const initializeMap = async () => {
      try {
        console.info("[GHOST UAV] INITIALIZING MAP ENGINE");

        const instance = await createDroneViewer(container);

        if (!mounted) {
          destroyDroneViewer(instance);
          return;
        }

        localMap = instance;
        instance.resize();

        setViewer(instance);

        console.info("[GHOST UAV] MAP ENGINE ONLINE");
      } catch (err) {
        console.error("[GHOST UAV] MAP INITIALIZATION FAILED:", err);

        if (mounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to initialize the aerial camera system.",
          );
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    void initializeMap();

    return () => {
      mounted = false;

      if (localMap) {
        destroyDroneViewer(localMap);
        localMap = null;
      }
    };
  }, [retryCount]);

  // ===================================================
  // MAP RESIZE
  // ===================================================

  useEffect(() => {
    if (!viewer) return;

    const resizeMap = () => {
      try {
        viewer.resize();
      } catch (err) {
        console.warn("[GHOST UAV] RESIZE WARNING:", err);
      }
    };

    const observer = new ResizeObserver(resizeMap);

    if (rootRef.current) {
      observer.observe(rootRef.current);
    }

    if (mapRef.current) {
      observer.observe(mapRef.current);
    }

    window.addEventListener("resize", resizeMap);
    document.addEventListener("fullscreenchange", resizeMap);

    const frame = requestAnimationFrame(resizeMap);

    return () => {
      observer.disconnect();

      window.removeEventListener("resize", resizeMap);
      document.removeEventListener("fullscreenchange", resizeMap);

      cancelAnimationFrame(frame);
    };
  }, [viewer]);

  // ===================================================
  // FULLSCREEN STATE
  // ===================================================

  useEffect(() => {
    const updateFullscreen = () => {
      const fullscreenActive = document.fullscreenElement === rootRef.current;

      setIsFullscreen(fullscreenActive);

      // Stop all continuous ambience when fullscreen ends.
      // This also handles the Escape key.
      if (!fullscreenActive) {
        stopAudio();
      }
    };

    document.addEventListener("fullscreenchange", updateFullscreen);

    // Synchronize initial state.
    updateFullscreen();

    return () => {
      document.removeEventListener("fullscreenchange", updateFullscreen);
    };
  }, [stopAudio]);

  // ===================================================
  // CINEMATIC ENTRANCE
  // ===================================================

  useEffect(() => {
    const root = rootRef.current;

    if (!root || loading || error || !viewer) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        ".drone-entrance",
        {
          opacity: 0,
          y: 18,
          filter: "blur(6px)",
        },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "filter",
        },
      );

      gsap.fromTo(
        ".drone-scan-line",
        {
          y: "-100%",
          opacity: 0,
        },
        {
          y: "100vh",
          opacity: 0.8,
          duration: 3,
          repeat: -1,
          ease: "none",
        },
      );
    }, root);

    return () => {
      context.revert();
    };
  }, [loading, error, viewer]);

  // ===================================================
  // FULLSCREEN + AUDIO
  // ===================================================

  const handleFullscreen = useCallback(async () => {
    const root = rootRef.current;

    if (!root) return;

    try {
      if (document.fullscreenElement === root) {
        await document.exitFullscreen();
        stopAudio();

        console.info("[GHOST UAV] FULLSCREEN EXITED");
        return;
      }

      // Do not interfere with fullscreen owned by another element.
      if (document.fullscreenElement) {
        return;
      }

      // Start both operations directly from the click gesture.
      // This is important because browsers restrict autoplay.
      const fullscreenPromise = root.requestFullscreen();
      const audioPromise = startAudio();

      const [fullscreenResult] = await Promise.allSettled([
        fullscreenPromise,
        audioPromise,
      ]);

      if (fullscreenResult.status === "rejected") {
        stopAudio();
        throw fullscreenResult.reason;
      }

      console.info("[GHOST UAV] IMMERSIVE MODE ACTIVE");
    } catch (err) {
      stopAudio();

      console.error("[GHOST UAV] FULLSCREEN / AUDIO ERROR:", err);
    }
  }, [startAudio, stopAudio]);

  // ===================================================
  // CLOSE DRONE VIEW
  // ===================================================

  const handleClose = useCallback(async () => {
    stopAudio();

    try {
      if (document.fullscreenElement === rootRef.current) {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.warn("[GHOST UAV] FULLSCREEN EXIT WARNING:", err);
    }

    onClose?.();
  }, [onClose, stopAudio]);

  // ===================================================
  // RETRY MAP
  // ===================================================

  const handleRetry = useCallback(() => {
    stopAudio();

    setViewer(null);
    setError(null);
    setLoading(true);

    setRetryCount((count) => count + 1);
  }, [stopAudio]);

  // ===================================================
  // PANEL TOGGLES
  // ===================================================

  const toggleControls = useCallback(() => {
    setShowControls((previous) => !previous);
  }, []);

  const toggleAudio = useCallback(() => {
    setShowAudio((previous) => !previous);
  }, []);

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <section
      ref={rootRef}
      className="
        ghost-drone-view ghost-drone-fullscreen
        relative isolate min-h-[650px] h-full w-full
        overflow-hidden rounded-2xl
        border border-emerald-400/20
        bg-[#020807] font-mono text-white
        shadow-2xl shadow-black/50
      "
    >
      {/* MAP */}
      <div
        ref={mapRef}
        className="
          ghost-maplibre-host
          absolute inset-0 z-0 h-full w-full overflow-hidden
        "
      />

      {/* CINEMATIC OVERLAY */}
      <div
        className="
        pointer-events-none absolute inset-0 z-[1]
        bg-gradient-to-b from-[#020807]/30
        via-transparent to-[#020807]/45
      "
      />

      <div
        className="
        pointer-events-none absolute inset-0 z-[1]
        shadow-[inset_0_0_100px_rgba(0,0,0,0.55)]
      "
      />

      {!loading && !error && (
        <div
          className="
          drone-scan-line pointer-events-none absolute
          left-0 top-0 z-[2] h-px w-full
          bg-emerald-300/50
          shadow-[0_0_15px_rgba(52,211,153,0.7)]
        "
        />
      )}

      {/* SYSTEM IDENTITY */}
      {!loading && !error && viewer && (
        <div
          className="
          drone-entrance absolute left-4 top-4 z-20
          flex items-center gap-3
          border border-emerald-400/35
          bg-[#030b09]/85 px-3 py-2 backdrop-blur-xl
        "
        >
          <div
            className="
            flex h-8 w-8 items-center justify-center
            rounded-lg border border-emerald-400/30
            bg-emerald-400/10 text-emerald-400
          "
          >
            ◎
          </div>

          <div>
            <p className="text-[10px] font-black tracking-[0.18em]">
              GHOST / UAV-01
            </p>

            <p className="mt-1 text-[7px] tracking-[0.17em] text-emerald-400/70">
              AERIAL CAMERA SIMULATION
            </p>

            <p className="mt-1 text-[6px] tracking-[0.2em] text-emerald-400/50">
              IMMERSIVE CONTROL SYSTEM
            </p>
          </div>
        </div>
      )}

      {/* CAMERA STATUS + FULLSCREEN */}
      {!loading && !error && viewer && (
        <div className="drone-entrance absolute right-4 top-4 z-20">
          <div
            className="
            flex items-center gap-3 rounded-xl
            border border-emerald-400/25
            bg-[#030b09]/85 px-3 py-2 backdrop-blur-xl
          "
          >
            <span
              className="
              h-2 w-2 animate-pulse rounded-full
              bg-emerald-400 shadow-[0_0_10px_#10b981]
            "
            />

            <div className="min-w-[80px]">
              <p className="text-[7px] tracking-widest text-white/40">
                CAMERA STATUS
              </p>

              <p className="mt-1 text-[8px] font-bold tracking-wider text-emerald-400">
                {isFlying ? "CAMERA MOVING" : "SYSTEM ACTIVE"}
              </p>
            </div>

            <button
              type="button"
              onClick={() => void handleFullscreen()}
              title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              className="
                ml-1 rounded-md p-2 text-white/50
                transition hover:bg-emerald-400/10
                hover:text-emerald-300
              "
            >
              {isFullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            </button>
          </div>
        </div>
      )}

      {/* HUD */}
      {!loading && !error && viewer && (
        <div
          className="
          drone-entrance pointer-events-none
          absolute inset-0 z-10
        "
        >
          <DroneHUD isFlying={isFlying} onFullscreen={handleFullscreen} />
        </div>
      )}

      {/* SPATIAL AUDIO PANEL */}
      <AnimatePresence>
        {!loading && !error && viewer && showAudio && (
          <motion.aside
            key="drone-audio-panel"
            initial={{
              opacity: 0,
              x: -30,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              x: -30,
              scale: 0.96,
            }}
            transition={{
              duration: 0.35,
              ease: "easeOut",
            }}
            className="
              drone-audio-overlay absolute left-4 top-1/2 z-30
              w-[310px] max-w-[calc(100%-32px)]
              -translate-y-1/2
            "
          >
            <DroneAudioControls
              active={audioActive}
              muted={muted}
              volume={volume}
              onToggleMute={toggleMute}
              onVolumeChange={changeVolume}
              onRadio={playRadio}
              onBeep={playBeep}
              onWarning={playWarning}
            />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* CLOSE */}
      {onClose && !loading && !error && viewer && (
        <button
          type="button"
          onClick={() => void handleClose()}
          title="Close drone view"
          aria-label="Close drone view"
          className="
            absolute right-4 top-[76px] z-30
            rounded-lg border border-white/10
            bg-[#030b09]/90 p-2 text-white/60
            backdrop-blur-xl transition
            hover:border-red-400/40 hover:text-red-300
          "
        >
          <X size={14} />
        </button>
      )}

      {/* FLIGHT CONTROLS */}
      <AnimatePresence>
        {!loading && !error && viewer && showControls && (
          <motion.aside
            key="flight-controls"
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 35 }}
            transition={{
              duration: 0.3,
              ease: "easeOut",
            }}
            className="
              drone-entrance absolute bottom-[58px]
              right-3 top-[78px] z-20
              w-[195px] max-w-[calc(100%-24px)]
              overflow-y-auto overscroll-contain
              rounded-xl sm:w-[210px] lg:w-[245px]
            "
          >
            <DroneControls
              altitude={altitude}
              onLaunch={launch}
              onAltitude={changeAltitude}
              onRotate={rotate}
              onTilt={tilt}
              onZoom={zoom}
              onReturn={returnToBase}
              isFlying={isFlying}
            />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* TELEMETRY */}
      {!loading && !error && viewer && (
        <div
          className="
          pointer-events-none absolute bottom-3
          left-3 right-3 z-20
          sm:bottom-4 sm:left-4 sm:right-auto
        "
        >
          <div
            className="
            drone-entrance pointer-events-auto
            max-h-[45vh] w-full max-w-[620px]
            overflow-y-auto
          "
          >
            <DroneTelemetry
              altitude={altitude}
              heading={heading}
              pitch={pitch}
              isFlying={isFlying}
            />
          </div>
        </div>
      )}

      {/* AUDIO TOGGLE */}
      {!loading && !error && viewer && (
        <button
          type="button"
          onClick={toggleAudio}
          aria-expanded={showAudio}
          className="
            absolute bottom-[76px] left-4 z-30
            rounded-lg border border-emerald-400/30
            bg-[#030b09]/95 px-3 py-2.5
            text-[9px] font-bold tracking-widest
            text-emerald-300 backdrop-blur-xl
            transition hover:border-emerald-300
            hover:bg-emerald-400/10
          "
        >
          {showAudio ? "HIDE AUDIO" : "AUDIO SYSTEM"}
        </button>
      )}

      {/* CONTROLS TOGGLE */}
      {!loading && !error && viewer && (
        <button
          type="button"
          onClick={toggleControls}
          aria-expanded={showControls}
          className="
            absolute bottom-3 right-3 z-30
            rounded-lg border border-emerald-400/30
            bg-[#030b09]/95 px-3 py-2.5
            text-[9px] font-bold tracking-widest
            text-emerald-300 backdrop-blur-xl
            transition hover:border-emerald-300
            hover:bg-emerald-400/10
            sm:bottom-4 sm:right-4
          "
        >
          {showControls ? "HIDE CONTROLS" : "CONTROLS"}
        </button>
      )}

      {/* AUDIO ACTIVE INDICATOR */}
      {!loading && !error && viewer && (
        <div
          className="
          absolute bottom-[76px] right-4 z-20
          flex items-center gap-2
          text-[8px] tracking-widest
        "
        >
          <span
            className={`
              h-1.5 w-1.5 rounded-full
              ${audioActive ? "animate-pulse bg-emerald-400" : "bg-white/25"}
            `}
          />

          <span className={audioActive ? "text-emerald-300" : "text-white/40"}>
            {audioActive ? "SPATIAL AUDIO ACTIVE" : "AUDIO STANDBY"}
          </span>
        </div>
      )}

      {/* LOADING */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
              absolute inset-0 z-50 flex flex-col
              items-center justify-center bg-[#020807]
            "
          >
            <div className="relative flex items-center justify-center">
              <div
                className="
                absolute h-24 w-24 animate-ping
                rounded-full border border-emerald-400/20
              "
              />

              <div
                className="
                absolute h-16 w-16 rounded-full
                border border-emerald-400/30
              "
              />

              <LoaderCircle
                size={38}
                className="animate-spin text-emerald-400"
              />
            </div>

            <p
              className="
              mt-7 text-[11px] font-bold
              tracking-[0.3em] text-emerald-300
            "
            >
              INITIALIZING GHOST AERIAL
            </p>

            <p
              className="
              mt-2 text-[8px] tracking-[0.2em]
              text-white/35
            "
            >
              ESTABLISHING MAP CONNECTION
            </p>

            <div
              className="
              mt-6 h-[2px] w-44 overflow-hidden
              bg-emerald-400/10
            "
            >
              <motion.div
                className="
                  h-full w-1/2 bg-emerald-400
                  shadow-[0_0_12px_#10b981]
                "
                animate={{ x: ["-100%", "200%"] }}
                transition={{
                  duration: 1.3,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ERROR */}
      <AnimatePresence>
        {error && !loading && (
          <motion.div
            key="error"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="
              absolute inset-0 z-50 flex
              items-center justify-center
              bg-[#020807] p-6
            "
          >
            <div className="w-full max-w-md text-center">
              <div
                className="
                mx-auto flex h-16 w-16 items-center
                justify-center rounded-full
                border border-orange-400/20
                bg-orange-400/5
              "
              >
                <AlertTriangle size={30} className="text-orange-400" />
              </div>

              <p
                className="
                mt-5 text-[10px] font-bold
                tracking-[0.3em] text-orange-300
              "
              >
                SYSTEM INITIALIZATION FAILED
              </p>

              <h3
                className="
                mt-3 text-sm font-bold
                tracking-wider text-white
              "
              >
                GHOST AERIAL OFFLINE
              </h3>

              <p
                className="
                mt-4 break-words text-[10px]
                leading-6 text-white/55
              "
              >
                {error}
              </p>

              <p
                className="
                mt-4 text-[8px] leading-5 text-white/35
              "
              >
                Verify your MapTiler API key, allowed origins, network
                connection and satellite resource access.
              </p>

              <button
                type="button"
                onClick={handleRetry}
                className="
                  mt-7 inline-flex items-center gap-2
                  rounded-lg border border-emerald-400/30
                  bg-emerald-400/10 px-5 py-3
                  text-[9px] font-bold tracking-widest
                  text-emerald-300 transition
                  hover:bg-emerald-400/20
                "
              >
                <RefreshCw size={13} />
                REINITIALIZE SYSTEM
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
