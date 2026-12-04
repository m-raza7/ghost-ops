import { useEffect, useMemo, useRef } from "react";

import type { CSSProperties } from "react";

import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";

import type {
  DroneEnvironment,
  DroneCameraMode,
} from "../../types/drone.types";

// =====================================================
// TYPES
// =====================================================

interface DroneVisualEffectsProps {
  environment?: DroneEnvironment;
  cameraMode?: DroneCameraMode;
  intensity?: number;
  enabled?: boolean;
  className?: string;
}

interface Particle {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
  drift: number;
  rotation: number;
}

type ParticleType = "snow" | "rain" | "dust" | "forest" | "storm";

// =====================================================
// PARTICLE GENERATOR
// =====================================================

function createParticles(
  count: number,
  minDuration: number,
  maxDuration: number,
  minSize: number,
  maxSize: number,
): Particle[] {
  return Array.from({ length: count }, (_, index) => ({
    id: index,
    left: Math.random() * 100,
    delay: Math.random() * maxDuration,
    duration: minDuration + Math.random() * (maxDuration - minDuration),
    size: minSize + Math.random() * (maxSize - minSize),
    opacity: 0.25 + Math.random() * 0.65,
    drift: -35 + Math.random() * 70,
    rotation: Math.random() * 360,
  }));
}

// =====================================================
// PARTICLE LAYER
// =====================================================

function ParticleLayer({
  particles,
  type,
  intensity,
}: {
  particles: Particle[];
  type: ParticleType;
  intensity: number;
}) {
  const isRain = type === "rain" || type === "storm";
  const isSnow = type === "snow";
  const isDust = type === "dust";

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((particle) => {
        const commonStyle: CSSProperties = {
          left: `${particle.left}%`,
          opacity: particle.opacity * intensity,
        };

        if (isRain) {
          return (
            <span
              key={particle.id}
              className="ghost-particle absolute block rounded-full bg-sky-200/80"
              data-duration={particle.duration}
              data-delay={particle.delay}
              data-drift={particle.drift - 80}
              data-rotation={12}
              data-direction="down"
              style={{
                ...commonStyle,
                top: "-15%",
                width: type === "storm" ? "1.5px" : "1px",
                height: `${particle.size * (type === "storm" ? 15 : 12)}px`,
              }}
            />
          );
        }

        if (isSnow) {
          return (
            <span
              key={particle.id}
              className="ghost-particle absolute block rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.7)]"
              data-duration={particle.duration}
              data-delay={particle.delay}
              data-drift={particle.drift}
              data-rotation={particle.rotation}
              data-direction="down"
              style={{
                ...commonStyle,
                top: "-5%",
                width: `${particle.size}px`,
                height: `${particle.size}px`,
              }}
            />
          );
        }

        if (isDust) {
          return (
            <span
              key={particle.id}
              className="ghost-particle absolute block rounded-full bg-amber-200"
              data-duration={particle.duration}
              data-delay={particle.delay}
              data-drift={particle.drift}
              data-rotation={particle.rotation}
              data-direction="up"
              style={{
                ...commonStyle,
                top: "105%",
                width: `${particle.size * 2}px`,
                height: `${particle.size * 2}px`,
                filter: "blur(1px)",
              }}
            />
          );
        }

        return (
          <span
            key={particle.id}
            className="ghost-particle absolute block rounded-full bg-green-200/60"
            data-duration={particle.duration}
            data-delay={particle.delay}
            data-drift={particle.drift}
            data-rotation={particle.rotation}
            data-direction="down"
            style={{
              ...commonStyle,
              top: "-8%",
              width: `${particle.size * 1.5}px`,
              height: `${particle.size * 2.5}px`,
              borderRadius: "100% 0 100% 0",
            }}
          />
        );
      })}
    </div>
  );
}

// =====================================================
// WEATHER EFFECTS
// =====================================================

function WeatherEffects({
  environment,
  intensity,
  reducedMotion,
}: {
  environment: DroneEnvironment;
  intensity: number;
  reducedMotion: boolean;
}) {
  const particleSets = useMemo(
    () => ({
      snow: createParticles(100, 5, 12, 2, 6),
      rain: createParticles(140, 0.5, 1.4, 1, 2),
      storm: createParticles(190, 0.35, 1, 1, 2),
      dust: createParticles(75, 7, 15, 2, 5),
      forest: createParticles(30, 8, 16, 3, 5),
    }),
    [],
  );

  const showParticles = intensity > 0 && !reducedMotion;

  return (
    <>
      {/* SNOW */}

      {environment === "snow" && (
        <>
          <motion.div
            className="absolute inset-0 bg-sky-100/[0.06]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          />

          {showParticles && (
            <ParticleLayer
              particles={particleSets.snow}
              type="snow"
              intensity={intensity}
            />
          )}

          <motion.div
            className="ghost-snow-wind absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
            animate={
              reducedMotion
                ? {}
                : { x: ["-40%", "40%", "-40%"], opacity: [0, 0.5, 0] }
            }
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.06] via-transparent to-slate-200/10" />
        </>
      )}

      {/* RAIN */}

      {environment === "rain" && (
        <>
          <motion.div
            className="absolute inset-0 bg-slate-800/15"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          />

          {showParticles && (
            <ParticleLayer
              particles={particleSets.rain}
              type="rain"
              intensity={intensity}
            />
          )}

          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-transparent via-sky-200/[0.04] to-transparent"
            animate={reducedMotion ? {} : { x: ["-15%", "15%", "-15%"] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </>
      )}

      {/* DESERT */}

      {environment === "desert" && (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-amber-500/15 via-orange-400/[0.08] to-yellow-900/10" />

          {showParticles && (
            <ParticleLayer
              particles={particleSets.dust}
              type="dust"
              intensity={intensity}
            />
          )}

          <div className="ghost-heat-haze absolute inset-0" />

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,transparent_35%,rgba(180,83,9,0.16)_100%)]" />
        </>
      )}

      {/* FOREST */}

      {environment === "forest" && (
        <>
          <div className="absolute inset-0 bg-emerald-950/15" />

          {showParticles && (
            <ParticleLayer
              particles={particleSets.forest}
              type="forest"
              intensity={intensity}
            />
          )}

          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-emerald-900/10 via-transparent to-green-950/20"
            animate={
              reducedMotion
                ? {}
                : { opacity: [0.4, 0.9, 0.4], scale: [1, 1.04, 1] }
            }
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </>
      )}

      {/* FOG */}

      {environment === "fog" && (
        <>
          <div className="absolute inset-0 bg-slate-200/10" />

          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-slate-200/20 via-transparent to-slate-300/20 blur-2xl"
            animate={
              reducedMotion
                ? {}
                : { x: ["-15%", "15%", "-15%"], opacity: [0.4, 0.9, 0.4] }
            }
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-slate-200/10 blur-3xl"
            animate={
              reducedMotion
                ? {}
                : { y: ["-5%", "5%", "-5%"], opacity: [0.3, 0.7, 0.3] }
            }
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </>
      )}

      {/* NIGHT ENVIRONMENT */}

      {environment === "night" && (
        <>
          <div className="absolute inset-0 bg-indigo-950/35" />

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(2,6,23,0.55)_100%)]" />
        </>
      )}

      {/* STORM */}

      {environment === "storm" && (
        <>
          <div className="absolute inset-0 bg-slate-950/30" />

          {showParticles && (
            <ParticleLayer
              particles={particleSets.storm}
              type="storm"
              intensity={intensity}
            />
          )}

          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-transparent via-slate-300/[0.06] to-transparent"
            animate={reducedMotion ? {} : { x: ["-20%", "20%", "-20%"] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-transparent to-slate-950/30" />

          {!reducedMotion && intensity > 0 && (
            <motion.div
              className="absolute inset-0 bg-white pointer-events-none"
              animate={{ opacity: [0, 0, 0, 0.35, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                repeatDelay: 3,
                times: [0, 0.7, 0.82, 0.86, 1],
                ease: "easeOut",
              }}
            />
          )}
        </>
      )}
    </>
  );
}

// =====================================================
// CAMERA FILTERS
// =====================================================

function CameraFilter({ cameraMode }: { cameraMode: DroneCameraMode }) {
  return (
    <>
      {/* NIGHT VISION */}

      {cameraMode === "night" && (
        <>
          <div className="absolute inset-0 bg-[#001b0b]/65 mix-blend-color" />

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(0,20,5,0.8)_100%)]" />

          <div className="ghost-scan-lines absolute inset-0" />

          <div className="absolute inset-0 bg-green-400/[0.08] mix-blend-screen" />

          <div className="absolute left-1/2 top-1/2 h-[55vh] w-[55vh] -translate-x-1/2 -translate-y-1/2 rounded-full border border-green-400/20 shadow-[0_0_35px_rgba(34,197,94,0.12)]" />
        </>
      )}

      {/* THERMAL */}

      {cameraMode === "thermal" && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/50 via-fuchsia-700/20 to-yellow-400/20 mix-blend-color" />

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_30%,rgba(255,40,0,0.28),transparent_30%),radial-gradient(ellipse_at_75%_70%,rgba(255,200,0,0.2),transparent_35%)] mix-blend-screen" />

          <div className="absolute inset-0 bg-indigo-950/10 mix-blend-multiply" />
        </>
      )}

      {/* INFRARED */}

      {cameraMode === "infrared" && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 via-fuchsia-500/15 to-violet-950/35 mix-blend-color" />

          <div className="absolute inset-0 bg-red-400/[0.08] mix-blend-screen" />

          <div className="ghost-scan-lines absolute inset-0 opacity-30" />
        </>
      )}

      {/* RECON */}

      {cameraMode === "recon" && (
        <>
          <div className="absolute inset-0 bg-slate-950/15" />

          <div className="ghost-scan-lines absolute inset-0 opacity-40" />

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.5)_100%)]" />

          <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(74,222,128,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(74,222,128,0.25)_1px,transparent_1px)] [background-size:80px_80px]" />
        </>
      )}

      {/* TARGET TRACKING */}

      {cameraMode === "track" && (
        <>
          <div className="absolute inset-0 bg-emerald-400/[0.05] mix-blend-screen" />

          <motion.div
            className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2"
            animate={{
              scale: [1, 1.08, 1],
              opacity: [0.65, 1, 0.65],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-emerald-400" />
            <div className="absolute right-0 top-0 h-6 w-6 border-r-2 border-t-2 border-emerald-400" />
            <div className="absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-emerald-400" />
            <div className="absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-emerald-400" />

            <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
          </motion.div>
        </>
      )}
    </>
  );
}

// =====================================================
// ENVIRONMENT COLOR GRADING
// =====================================================

const ENVIRONMENT_COLORS: Record<DroneEnvironment, string> = {
  clear: "",
  snow: "bg-blue-100/[0.04] mix-blend-screen",
  rain: "bg-slate-900/[0.12] mix-blend-multiply",
  desert: "bg-orange-400/[0.12] mix-blend-color",
  forest: "bg-green-700/[0.08] mix-blend-color",
  fog: "bg-slate-200/[0.12] mix-blend-screen",
  night: "bg-indigo-950/30 mix-blend-multiply",
  storm: "bg-slate-950/20 mix-blend-multiply",
};

// =====================================================
// MAIN VISUAL EFFECTS
// =====================================================

export function DroneVisualEffects({
  environment = "clear",
  cameraMode = "daylight",
  intensity = 50,
  enabled = true,
  className = "",
}: DroneVisualEffectsProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  const reducedMotion = Boolean(prefersReducedMotion);

  // Intensity is controlled from the environment slider: 0–100.
  const safeIntensity =
    Math.max(0, Math.min(100, Number.isFinite(intensity) ? intensity : 50)) /
    100;

  // ===================================================
  // GSAP ANIMATION CONTROLLER
  // ===================================================

  useEffect(() => {
    const root = rootRef.current;

    if (!root || !enabled || reducedMotion) return;

    const context = gsap.context(() => {
      // PARTICLES

      const particles = gsap.utils.toArray<HTMLElement>(".ghost-particle");

      particles.forEach((particle) => {
        const duration = Number(particle.dataset.duration) || 5;
        const delay = Number(particle.dataset.delay) || 0;
        const drift = Number(particle.dataset.drift) || 0;
        const rotation = Number(particle.dataset.rotation) || 0;
        const direction = particle.dataset.direction;

        const isDust = direction === "up";

        gsap.fromTo(
          particle,
          {
            y: isDust ? "0vh" : "0vh",
            x: 0,
            rotation: 0,
          },
          {
            y: isDust ? "-120vh" : "120vh",
            x: drift,
            rotation,
            duration,
            delay,
            repeat: -1,
            ease: "none",
          },
        );
      });

      // SCAN LINE

      gsap.fromTo(
        ".ghost-scan-lines",
        { backgroundPositionY: "0px" },
        {
          backgroundPositionY: "12px",
          duration: 0.35,
          repeat: -1,
          ease: "none",
        },
      );

      // DESERT HEAT HAZE

      gsap.to(".ghost-heat-haze", {
        y: -8,
        skewX: 1,
        opacity: 0.4,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, root);

    return () => {
      context.revert();
    };
  }, [environment, cameraMode, enabled, reducedMotion]);

  if (!enabled) return null;

  return (
    <div
      ref={rootRef}
      className={`pointer-events-none absolute inset-0 z-[15] overflow-hidden ${className}`}
      aria-hidden="true"
      data-environment={environment}
      data-camera-mode={cameraMode}
    >
      {/* ENVIRONMENT ATMOSPHERE */}

      <WeatherEffects
        environment={environment}
        intensity={safeIntensity}
        reducedMotion={reducedMotion}
      />

      {/* ENVIRONMENT COLOR GRADING */}

      {ENVIRONMENT_COLORS[environment] && (
        <motion.div
          key={`environment-${environment}`}
          className={`absolute inset-0 ${ENVIRONMENT_COLORS[environment]}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      )}

      {/* CAMERA MODE EFFECTS */}

      <motion.div
        key={`camera-${cameraMode}`}
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <CameraFilter cameraMode={cameraMode} />
      </motion.div>
    </div>
  );
}

export default DroneVisualEffects;
