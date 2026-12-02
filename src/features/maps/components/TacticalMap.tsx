import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Crosshair,
  Maximize,
  Minus,
  Mountain,
  Navigation,
  Plus,
  Radar,
  Target,
} from "lucide-react";

import type { MapMode } from "./MapToolbar";
import type { LayerState } from "./MapLayers";

interface TacticalMapProps {
  mode: MapMode;
  search: string;
  zoom: number;
  onZoomChange: (value: number) => void;
  layers: LayerState;
  selectedTool: string | null;
}

const routePoints = [
  { x: 210, y: 390 },
  { x: 300, y: 330 },
  { x: 360, y: 340 },
  { x: 405, y: 285 },
  { x: 470, y: 265 },
  { x: 510, y: 190 },
];

const terrainPaths = Array.from({ length: 12 }, (_, index) => ({
  id: index,
  d: `M ${index * 85 - 100} ${280 + index * 10} Q 260 ${
    70 + index * 15
  } 400 ${250 + index * 8} T 900 ${190 + index * 13}`,
}));

function MapMarker({
  x,
  y,
  color,
  label,
  active,
}: {
  x: number;
  y: number;
  color: string;
  label: string;
  active: boolean;
}) {
  return (
    <g>
      {[0, 1].map((index) => (
        <motion.circle
          key={index}
          cx={x}
          cy={y}
          r="10"
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          initial={false}
          animate={
            active ? { r: [8, 25], opacity: [0.8, 0] } : { r: 8, opacity: 0 }
          }
          transition={{
            duration: 2.4,
            repeat: Infinity,
            delay: index * 1.2,
            ease: "easeOut",
          }}
        />
      ))}

      <circle
        cx={x}
        cy={y}
        r="5"
        fill="#071a1b"
        stroke={color}
        strokeWidth="2"
      />

      <text
        x={x + 12}
        y={y - 10}
        fill={color}
        fontSize="9"
        fontFamily="monospace"
      >
        {label}
      </text>
    </g>
  );
}

function TargetRadar({ active }: { active: boolean }) {
  return (
    <div className="absolute left-[54%] top-[31%] z-10 -translate-x-1/2 -translate-y-1/2">
      {/* EXPANDING PULSE RINGS */}
      {[0, 1, 2].map((index) => (
        <motion.div
          key={index}
          className="absolute -inset-5 rounded-full border border-red-500"
          initial={false}
          animate={
            active
              ? { scale: [0.5, 2.8], opacity: [0.9, 0] }
              : { scale: 0.5, opacity: 0 }
          }
          transition={{
            duration: 2.4,
            repeat: active ? Infinity : 0,
            delay: index * 0.8,
            ease: "easeOut",
          }}
        />
      ))}

      {/* OUTER ROTATING RING */}
      <motion.div
        className="absolute -inset-8 rounded-full border border-red-400/60"
        style={{
          borderTopColor: "#ff3030",
          borderRightColor: "transparent",
          borderBottomColor: "rgba(248,113,113,.3)",
          borderLeftColor: "transparent",
        }}
        initial={false}
        animate={{ rotate: active ? 360 : 0 }}
        transition={
          active
            ? { duration: 4, repeat: Infinity, ease: "linear" }
            : { duration: 0 }
        }
      />

      {/* INNER ROTATING RING */}
      <motion.div
        className="absolute -inset-5 rounded-full border border-dashed border-red-400/60"
        initial={false}
        animate={{ rotate: active ? -360 : 0 }}
        transition={
          active
            ? { duration: 7, repeat: Infinity, ease: "linear" }
            : { duration: 0 }
        }
      />

      {/* TARGET CORE */}
      <motion.div
        className="relative grid size-10 place-items-center rounded-full border-2 border-red-400 bg-red-500/20 text-red-300"
        initial={false}
        animate={
          active
            ? {
                scale: [1, 1.25, 1],
                boxShadow: [
                  "0 0 8px rgba(239,68,68,.3)",
                  "0 0 35px rgba(239,68,68,.9)",
                  "0 0 8px rgba(239,68,68,.3)",
                ],
                backgroundColor: [
                  "rgba(239,68,68,.12)",
                  "rgba(239,68,68,.4)",
                  "rgba(239,68,68,.12)",
                ],
              }
            : {
                scale: 1,
                boxShadow: "0 0 8px rgba(239,68,68,.3)",
                backgroundColor: "rgba(239,68,68,.12)",
              }
        }
        transition={{
          duration: 1.5,
          repeat: active ? Infinity : 0,
          ease: "easeInOut",
        }}
      >
        <Target size={21} />
      </motion.div>

      {/* CENTER DOT */}
      <motion.div
        className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-300"
        initial={false}
        animate={
          active
            ? { opacity: [1, 0.3, 1], scale: [1, 1.6, 1] }
            : { opacity: 1, scale: 1 }
        }
        transition={{
          duration: 0.8,
          repeat: active ? Infinity : 0,
        }}
      />
    </div>
  );
}

function RadarSweep({ active }: { active: boolean }) {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 size-56 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border border-emerald-400/20 opacity-60 sm:size-72">
      {/* RADAR CIRCLES */}
      <div className="absolute inset-[20%] rounded-full border border-emerald-400/20" />
      <div className="absolute inset-[40%] rounded-full border border-emerald-400/20" />
      <div className="absolute inset-[60%] rounded-full border border-emerald-400/20" />

      {/* ROTATING RADAR BEAM */}
      <motion.div
        className="absolute inset-0 origin-center"
        initial={false}
        animate={{ rotate: active ? 360 : 0 }}
        transition={
          active
            ? { duration: 5, repeat: Infinity, ease: "linear" }
            : { duration: 0 }
        }
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, transparent 280deg, rgba(16,185,129,.02) 300deg, rgba(16,185,129,.18) 340deg, rgba(16,185,129,.65) 360deg)",
        }}
      />

      {/* RADAR CENTER */}
      <div className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-300 shadow-[0_0_15px_#10b981]" />
    </div>
  );
}

export function TacticalMap({
  mode,
  search,
  zoom,
  onZoomChange,
  layers,
  selectedTool,
}: TacticalMapProps) {
  const [animationReady, setAnimationReady] = useState(false);

  // Start animations after the first browser paint.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setAnimationReady(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  const targetName = useMemo(
    () => (search.trim() ? search.trim().toUpperCase() : "SECTOR D-5"),
    [search],
  );

  const safeZoom = Math.min(2, Math.max(0.6, zoom));

  const zoomIn = () => onZoomChange(Math.min(safeZoom + 0.2, 2));
  const zoomOut = () => onZoomChange(Math.max(safeZoom - 0.2, 0.6));

  const handleFocus = () => onZoomChange(1.5);

  return (
    <section className="relative isolate min-h-[390px] overflow-hidden rounded-xl border border-emerald-400/40 bg-[#061615] shadow-[0_0_30px_rgba(16,185,129,.12)]">
      {/* BACKGROUND GRADIENT */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(10,110,85,.28),transparent_65%),linear-gradient(145deg,#102e2a,#071718_50%,#0c211e)]" />

      {/* TERRAIN IMAGE */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "saturate(.65) brightness(.7)",
        }}
      />

      {/* STATIC BASE GRID */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(16,185,129,.14) 1px,transparent 1px),linear-gradient(90deg,rgba(16,185,129,.14) 1px,transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* CONTINUOUS MOVING GRID */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-30"
        initial={false}
        animate={
          animationReady
            ? { backgroundPosition: ["0px 0px", "28px 28px"] }
            : { backgroundPosition: "0px 0px" }
        }
        transition={{
          duration: 8,
          repeat: animationReady ? Infinity : 0,
          ease: "linear",
        }}
        style={{
          backgroundImage:
            "linear-gradient(rgba(16,185,129,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(16,185,129,.12) 1px,transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* MOVING SCAN LINE */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-transparent via-emerald-400/10 to-transparent"
        initial={false}
        animate={animationReady ? { y: ["-100%", "460px"] } : { y: "-100%" }}
        transition={{
          duration: 5,
          repeat: animationReady ? Infinity : 0,
          ease: "linear",
        }}
      />

      {/* CONTINUOUS MAP MOVEMENT */}
      <motion.div
        className="absolute inset-0 origin-center"
        initial={false}
        animate={
          animationReady
            ? {
                scale: [safeZoom, safeZoom * 1.025, safeZoom],
                x: [0, -5, 0, 5, 0],
                y: [0, 3, 0, -3, 0],
              }
            : { scale: safeZoom, x: 0, y: 0 }
        }
        transition={{
          scale: {
            duration: 18,
            repeat: animationReady ? Infinity : 0,
            ease: "easeInOut",
          },
          x: {
            duration: 18,
            repeat: animationReady ? Infinity : 0,
            ease: "easeInOut",
          },
          y: {
            duration: 18,
            repeat: animationReady ? Infinity : 0,
            ease: "easeInOut",
          },
        }}
      >
        {/* TERRAIN */}
        {layers.terrain && (
          <svg
            viewBox="0 0 800 550"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full"
          >
            <defs>
              <linearGradient
                id="tactical-terrain-gradient"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0" stopColor="#0d7b56" stopOpacity=".45" />
                <stop offset=".5" stopColor="#1a6b4d" stopOpacity=".12" />
                <stop offset="1" stopColor="#0d3f45" stopOpacity=".45" />
              </linearGradient>
            </defs>

            <path
              d="M0 270 L90 180 L150 205 L235 75 L310 160 L390 55 L470 150 L555 80 L650 175 L730 110 L800 205 L800 550 L0 550Z"
              fill="url(#tactical-terrain-gradient)"
              stroke="#34d399"
              strokeOpacity=".5"
            />

            {terrainPaths.map((path) => (
              <motion.path
                key={path.id}
                d={path.d}
                fill="none"
                stroke="#5eead4"
                strokeOpacity=".22"
                strokeWidth="1"
                initial={false}
                animate={
                  animationReady
                    ? {
                        pathLength: 1,
                        opacity: [0.12, 0.35, 0.12],
                      }
                    : { pathLength: 0, opacity: 0 }
                }
                transition={{
                  pathLength: {
                    duration: 2.5,
                    delay: path.id * 0.08,
                  },
                  opacity: {
                    duration: 4,
                    repeat: animationReady ? Infinity : 0,
                    delay: path.id * 0.12,
                  },
                }}
              />
            ))}
          </svg>
        )}

        {/* ROUTES */}
        {layers.routes && (
          <svg
            viewBox="0 0 800 550"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full"
          >
            <path
              d="M210 390 L300 330 L360 340 L405 285 L470 265 L510 190"
              fill="none"
              stroke="#00ffc2"
              strokeWidth="9"
              strokeOpacity=".12"
            />

            <motion.path
              d="M210 390 L300 330 L360 340 L405 285 L470 265 L510 190"
              fill="none"
              stroke="#00ffc2"
              strokeWidth="2.5"
              strokeDasharray="9 10"
              initial={false}
              animate={{
                strokeDashoffset: animationReady ? [0, -38] : 0,
              }}
              transition={{
                duration: 1.6,
                repeat: animationReady ? Infinity : 0,
                ease: "linear",
              }}
            />

            {routePoints.map((point, index) => (
              <g key={`${point.x}-${point.y}`}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="5"
                  fill="#071a1b"
                  stroke="#00ffc2"
                  strokeWidth="2"
                />

                {index > 0 && index < routePoints.length - 1 && (
                  <motion.circle
                    cx={point.x}
                    cy={point.y}
                    r="9"
                    fill="none"
                    stroke="#00ffc2"
                    strokeWidth="1"
                    initial={false}
                    animate={
                      animationReady
                        ? { opacity: [0.8, 0, 0.8], r: [7, 15, 7] }
                        : { opacity: 0, r: 7 }
                    }
                    transition={{
                      duration: 2,
                      repeat: animationReady ? Infinity : 0,
                      delay: index * 0.3,
                    }}
                  />
                )}
              </g>
            ))}

            {/* MOVING ROUTE BEACON */}
            <motion.circle
              r="6"
              fill="#ffffff"
              stroke="#00ffc2"
              strokeWidth="3"
              initial={false}
              animate={
                animationReady
                  ? {
                      cx: routePoints.map((point) => point.x),
                      cy: routePoints.map((point) => point.y),
                    }
                  : { cx: routePoints[0].x, cy: routePoints[0].y }
              }
              transition={{
                duration: 7,
                repeat: animationReady ? Infinity : 0,
                ease: "linear",
              }}
            />
          </svg>
        )}

        {/* HEATMAP */}
        {layers.heatmap && (
          <motion.div
            className="absolute left-[54%] top-[31%] size-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-400/30 bg-red-500/10 sm:size-48"
            initial={false}
            animate={
              animationReady
                ? {
                    scale: [0.9, 1.15, 0.9],
                    opacity: [0.5, 0.9, 0.5],
                  }
                : { scale: 0.9, opacity: 0.5 }
            }
            transition={{
              duration: 3,
              repeat: animationReady ? Infinity : 0,
              ease: "easeInOut",
            }}
          >
            <div className="absolute inset-[18%] rounded-full border border-red-400/50" />
            <div className="absolute inset-[38%] rounded-full border border-red-400/70" />
          </motion.div>
        )}

        {/* TARGET RADAR */}
        {layers.enemy && <TargetRadar active={animationReady} />}

        {/* FRIENDLY BASE */}
        {layers.friendly && (
          <div className="absolute left-[27%] top-[70%]">
            <motion.div
              className="absolute -inset-3 rounded-full border border-emerald-300/60"
              initial={false}
              animate={
                animationReady
                  ? { scale: [0.8, 1.6], opacity: [0.8, 0] }
                  : { scale: 0.8, opacity: 0 }
              }
              transition={{
                duration: 2.4,
                repeat: animationReady ? Infinity : 0,
                ease: "easeOut",
              }}
            />

            <div className="relative grid size-10 place-items-center rounded-full border border-emerald-300 bg-emerald-400/15 text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,.3)]">
              <Mountain size={21} />
            </div>
          </div>
        )}

        {/* ROUTE MARKERS */}
        {layers.routes && (
          <svg
            viewBox="0 0 800 550"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 size-full"
          >
            <MapMarker
              x={210}
              y={390}
              color="#00ffc2"
              label="START"
              active={animationReady}
            />
            <MapMarker
              x={510}
              y={190}
              color="#fbbf24"
              label="DEST"
              active={animationReady}
            />
          </svg>
        )}
      </motion.div>

      {/* CONTINUOUS RADAR SWEEP */}
      <RadarSweep active={animationReady} />

      {/* COORDINATE PANEL */}
      <motion.div
        initial={{ opacity: 0, x: -15 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="absolute left-3 top-3 z-20 rounded-md border border-emerald-400/30 bg-[#061214]/90 p-2 font-mono text-[8px] leading-relaxed text-slate-300 backdrop-blur"
      >
        <p className="text-emerald-300">GRID : DS-7841</p>
        <p>LAT : 19.1267° N</p>
        <p>LON : 72.8479° E</p>
        <p>ELEV : 1,248 m</p>

        <motion.p
          className="mt-1 text-emerald-400"
          animate={animationReady ? { opacity: [1, 0.4, 1] } : { opacity: 1 }}
          transition={{
            duration: 1.5,
            repeat: animationReady ? Infinity : 0,
          }}
        >
          ● SYSTEM ONLINE
        </motion.p>
      </motion.div>

      {/* COMPASS */}
      <div className="absolute right-3 top-3 z-20 grid size-11 place-items-center rounded-full border border-emerald-400/60 bg-[#061214]/90 text-emerald-300">
        <motion.div
          animate={
            animationReady ? { rotate: [0, 2, 0, -2, 0] } : { rotate: 0 }
          }
          transition={{
            duration: 5,
            repeat: animationReady ? Infinity : 0,
            ease: "easeInOut",
          }}
        >
          <Navigation size={21} />
        </motion.div>
        <span className="absolute bottom-0.5 text-[7px]">N</span>
      </div>

      {/* HOSTILE LABEL */}
      <AnimatePresence>
        {layers.enemy && (
          <motion.div
            key="hostile-label"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={
              animationReady
                ? {
                    opacity: [0.7, 1, 0.7],
                    scale: [1, 1.04, 1],
                  }
                : { opacity: 1, scale: 1 }
            }
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{
              opacity: {
                duration: 1.4,
                repeat: animationReady ? Infinity : 0,
              },
              scale: {
                duration: 1.4,
                repeat: animationReady ? Infinity : 0,
              },
            }}
            className="absolute left-[57%] top-[22%] z-20 rounded border border-red-500/60 bg-red-950/90 px-2 py-1 font-mono text-[8px] font-bold text-red-300 shadow-[0_0_15px_rgba(239,68,68,.3)]"
          >
            <span className="mr-1 text-red-400">●</span>
            HOSTILE ZONE
          </motion.div>
        )}
      </AnimatePresence>

      {/* BASE CAMP LABEL */}
      <AnimatePresence>
        {layers.friendly && (
          <motion.div
            key="base-label"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="absolute bottom-[17%] left-[22%] z-20 rounded border border-emerald-400/40 bg-[#061214]/90 px-2 py-1 text-center font-mono text-[8px] text-emerald-300"
          >
            BASE CAMP
            <br />
            ALPHA
          </motion.div>
        )}
      </AnimatePresence>

      {/* TARGET INFORMATION */}
      <AnimatePresence mode="wait">
        <motion.div
          key={targetName}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="absolute bottom-[26%] left-[65%] z-20 rounded-md border border-amber-400/50 bg-[#071314]/95 p-2 font-mono text-[8px] text-slate-300 backdrop-blur"
        >
          <div className="font-bold text-amber-300">{targetName}</div>
          <div>DIST : 6.2 km</div>
          <div>ETA : 00:18:40</div>
        </motion.div>
      </AnimatePresence>

      {/* MAP MODE */}
      <div className="absolute bottom-3 left-3 z-20 rounded border border-emerald-400/20 bg-[#061214]/90 px-2 py-1 font-mono text-[8px] text-emerald-300">
        MODE: {mode}
        {selectedTool && ` / TOOL: ${selectedTool.toUpperCase()}`}
      </div>

      {/* RADAR STATUS */}
      <div className="absolute bottom-3 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-1.5 font-mono text-[8px] text-emerald-300 sm:flex">
        <Radar size={11} />
        <motion.span
          animate={animationReady ? { opacity: [1, 0.45, 1] } : { opacity: 1 }}
          transition={{
            duration: 1.5,
            repeat: animationReady ? Infinity : 0,
          }}
        >
          RADAR SCAN ACTIVE
        </motion.span>
      </div>

      {/* SCALE */}
      <div className="absolute bottom-3 right-16 z-20 flex items-center gap-2 font-mono text-[8px] text-slate-300">
        SCALE : {Math.round(1 / safeZoom)} km
        <span className="h-[2px] w-12 bg-white" />
      </div>

      {/* MAP CONTROLS */}
      <div className="absolute right-3 top-1/2 z-30 flex -translate-y-1/2 flex-col gap-1">
        <motion.button
          type="button"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={zoomIn}
          aria-label="Zoom in"
          className="grid size-8 place-items-center rounded border border-emerald-400/30 bg-[#061214]/95 text-white transition hover:border-emerald-300 hover:text-emerald-300"
        >
          <Plus size={16} />
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={zoomOut}
          aria-label="Zoom out"
          className="grid size-8 place-items-center rounded border border-emerald-400/30 bg-[#061214]/95 text-white transition hover:border-emerald-300 hover:text-emerald-300"
        >
          <Minus size={16} />
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onZoomChange(1)}
          aria-label="Reset zoom"
          className="grid size-8 place-items-center rounded border border-emerald-400/30 bg-[#061214]/95 text-white transition hover:border-emerald-300 hover:text-emerald-300"
        >
          <Crosshair size={16} />
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleFocus}
          aria-label="Focus target"
          className="grid size-8 place-items-center rounded border border-emerald-400/30 bg-[#061214]/95 text-white transition hover:border-emerald-300 hover:text-emerald-300"
        >
          <Maximize size={16} />
        </motion.button>
      </div>
    </section>
  );
}
