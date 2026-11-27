import { useMemo } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import type { WeatherEffect } from "../../types/environment";

interface Particle {
  id: number;
  left: string;
  delay: number;
  duration: number;
  size: number;
  drift: number;
  opacity: number;
}

interface ParticleStyleProps {
  left: string;
  top?: string;
  width: number | string;
  height: number | string;
  delay: number;
  duration: number;
  drift: number;
  opacity: number;
  type: "rain" | "snow" | "sand";
  reducedMotion: boolean;
}

function WeatherParticle({
  left,
  top,
  width,
  height,
  delay,
  duration,
  drift,
  opacity,
  type,
  reducedMotion,
}: ParticleStyleProps) {
  const isRain = type === "rain";
  const isSnow = type === "snow";

  const particleClass = isRain
    ? "bg-cyan-200/50 rounded-full"
    : isSnow
      ? "bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.4)]"
      : "bg-amber-200/50 rounded-full blur-[1px]";

  return (
    <motion.i
      initial={
        isRain
          ? { x: 0, y: "-10vh", opacity: 0 }
          : isSnow
            ? { x: 0, y: "-8vh", opacity: 0 }
            : { x: "-15vw", y: 0, opacity: 0 }
      }
      animate={
        reducedMotion
          ? { opacity: opacity * 0.5 }
          : isRain
            ? {
                x: drift * 0.3,
                y: "115vh",
                opacity: [0, opacity, opacity, 0],
              }
            : isSnow
              ? {
                  x: [0, drift, drift * -0.35, 0],
                  y: "110vh",
                  opacity: [0, opacity, opacity, 0],
                }
              : {
                  x: "115vw",
                  y: [0, drift * 0.15, -drift * 0.1],
                  opacity: [0, opacity, opacity, 0],
                }
      }
      transition={{
        duration: isRain ? duration * 0.65 : duration,
        repeat: reducedMotion ? 0 : Infinity,
        ease: "linear",
        delay: reducedMotion ? 0 : delay,
      }}
      className={`pointer-events-none absolute block ${particleClass}`}
      style={{
        left,
        top: top ?? 0,
        width,
        height,
      }}
    />
  );
}

export function WeatherEffects({ effect }: { effect: WeatherEffect }) {
  // const prefersReducedMotion = useReducedMotion();
  const prefersReducedMotion = useReducedMotion() ?? false;

  // RAIN PARTICLES
  const rainParticles = useMemo<Particle[]>(
    () =>
      Array.from({ length: 48 }, (_, i) => ({
        id: i,
        left: `${(i * 37 + (i % 5) * 11) % 100}%`,
        delay: -((i * 7) % 19) * 0.6,
        duration: 5 + ((i * 13) % 9),
        size: 1.5 + (i % 4) * 1.1,
        drift: ((i * 17) % 100) - 50,
        opacity: 0.2 + (i % 5) * 0.12,
      })),
    [],
  );

  // SNOW PARTICLES
  const snowParticles = useMemo<Particle[]>(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        id: i,
        left: `${(i * 41 + (i % 7) * 9) % 100}%`,
        delay: -((i * 5) % 18) * 0.7,
        duration: 9 + ((i * 11) % 12),
        size: 2 + (i % 5) * 1.2,
        drift: ((i * 19) % 140) - 70,
        opacity: 0.35 + (i % 4) * 0.15,
      })),
    [],
  );

  // SAND PARTICLES
  const sandParticles = useMemo<Particle[]>(
    () =>
      Array.from({ length: 35 }, (_, i) => ({
        id: i,
        left: `${(i * 31 + (i % 6) * 13) % 100}%`,
        delay: -((i * 3) % 15) * 0.8,
        duration: 7 + ((i * 7) % 10),
        size: 2 + (i % 4) * 1.5,
        drift: 100 + ((i * 23) % 180),
        opacity: 0.12 + (i % 4) * 0.1,
      })),
    [],
  );

  const isFog = effect === "fog";

  if (effect === "none") return null;

  return (
    <AnimatePresence mode="sync">
      <motion.div
        key={effect}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.1 }}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* FOG ENVIRONMENT */}
        {isFog && (
          <div className="absolute inset-0 overflow-hidden">
            {[0, 1, 2].map((layer) => (
              <motion.div
                key={layer}
                animate={
                  prefersReducedMotion
                    ? {}
                    : {
                        x: ["-12%", "12%", "-12%"],
                        opacity: [0.08, 0.2, 0.08],
                      }
                }
                transition={{
                  duration: 22 + layer * 9,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: layer * -4,
                }}
                className="absolute -left-[15%] w-[130%] rounded-full bg-slate-300/[0.12] blur-[65px]"
                style={{
                  top: `${20 + layer * 25}%`,
                  height: `${100 + layer * 30}px`,
                }}
              />
            ))}

            <div className="absolute inset-0 bg-gradient-to-b from-slate-300/[0.03] via-transparent to-slate-400/[0.08]" />
          </div>
        )}

        {/* RAIN ENVIRONMENT */}
        {effect === "rain" && (
          <div className="absolute inset-0">
            {rainParticles.map((particle) => (
              <WeatherParticle
                key={particle.id}
                left={particle.left}
                width="1px"
                height={particle.size * 5}
                delay={particle.delay}
                duration={particle.duration}
                drift={particle.drift}
                opacity={particle.opacity}
                type="rain"
                reducedMotion={prefersReducedMotion}
              />
            ))}

            <div className="absolute inset-0 bg-cyan-950/[0.04]" />

            {/* RAIN ATMOSPHERE */}
            <motion.div
              animate={
                prefersReducedMotion ? {} : { opacity: [0.03, 0.1, 0.03] }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute inset-0 bg-gradient-to-b from-cyan-300/[0.04] to-transparent"
            />
          </div>
        )}

        {/* SNOW ENVIRONMENT */}
        {effect === "snow" && (
          <div className="absolute inset-0">
            {snowParticles.map((particle) => (
              <WeatherParticle
                key={particle.id}
                left={particle.left}
                width={particle.size}
                height={particle.size}
                delay={particle.delay}
                duration={particle.duration}
                drift={particle.drift}
                opacity={particle.opacity}
                type="snow"
                reducedMotion={prefersReducedMotion}
              />
            ))}

            <div className="absolute inset-0 bg-sky-100/[0.025]" />
          </div>
        )}

        {/* DESERT / SAND ENVIRONMENT */}
        {effect === "sand" && (
          <div className="absolute inset-0">
            {sandParticles.map((particle) => (
              <WeatherParticle
                key={particle.id}
                left={particle.left}
                top={`${(particle.id * 29) % 100}%`}
                width={particle.size * 2}
                height={particle.size}
                delay={particle.delay}
                duration={particle.duration}
                drift={particle.drift}
                opacity={particle.opacity}
                type="sand"
                reducedMotion={prefersReducedMotion}
              />
            ))}

            {/* SANDSTORM ATMOSPHERE */}
            <motion.div
              animate={
                prefersReducedMotion ? {} : { opacity: [0.03, 0.1, 0.03] }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
              }}
              className="absolute inset-0 bg-gradient-to-r from-amber-700/[0.08] via-transparent to-yellow-500/[0.05]"
            />
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
