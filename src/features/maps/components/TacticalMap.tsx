import { useMemo } from "react";
import { motion } from "motion/react";
import {
  Crosshair,
  Maximize,
  Minus,
  Mountain,
  Navigation,
  Plus,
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

export function TacticalMap({
  mode,
  search,
  zoom,
  onZoomChange,
  layers,
  selectedTool,
}: TacticalMapProps) {
  const targetName = useMemo(
    () => (search.trim() ? search.trim().toUpperCase() : "SECTOR D-5"),
    [search],
  );

  const zoomIn = () => onZoomChange(Math.min(zoom + 0.2, 2));
  const zoomOut = () => onZoomChange(Math.max(zoom - 0.2, 0.6));

  return (
    <section className="relative min-h-[390px] overflow-hidden rounded-xl border border-emerald-400/40 bg-[#071a1b] shadow-[0_0_18px_rgba(16,185,129,.08)] sm:min-h-[460px]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(10,110,85,.25),transparent_65%),linear-gradient(145deg,#102e2a,#071718_50%,#0c211e)]" />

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

      <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,.10)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,.10)_1px,transparent_1px)] bg-[size:28px_28px]" />

      <motion.div
        animate={{ scale: zoom }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 origin-center"
      >
        {layers.terrain && (
          <svg
            viewBox="0 0 800 550"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full"
          >
            <defs>
              <linearGradient id="terrain-fill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#0d7b56" stopOpacity=".38" />
                <stop offset=".5" stopColor="#1a6b4d" stopOpacity=".12" />
                <stop offset="1" stopColor="#0d3f45" stopOpacity=".42" />
              </linearGradient>
            </defs>

            <path
              d="M0 270 L90 180 L150 205 L235 75 L310 160 L390 55 L470 150 L555 80 L650 175 L730 110 L800 205 L800 550 L0 550Z"
              fill="url(#terrain-fill)"
              stroke="#34d399"
              strokeOpacity=".5"
            />

            {Array.from({ length: 9 }).map((_, index) => (
              <path
                key={index}
                d={`M ${index * 100 - 80} ${260 + index * 12} Q 260 ${80 + index * 16} 400 ${250 + index * 8} T 880 ${200 + index * 15}`}
                fill="none"
                stroke="#5eead4"
                strokeOpacity=".22"
                strokeWidth="1"
              />
            ))}
          </svg>
        )}

        {layers.routes && (
          <svg
            viewBox="0 0 800 550"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full"
          >
            <motion.path
              d="M210 390 L300 330 L360 340 L405 285 L470 265 L510 190"
              fill="none"
              stroke="#00ffc2"
              strokeWidth="3"
              strokeDasharray="8 8"
              animate={{ strokeDashoffset: [0, -32] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
            {[210, 300, 360, 405, 470].map((x, index) => (
              <circle
                key={x}
                cx={x}
                cy={[390, 330, 340, 285, 265][index]}
                r="7"
                fill="#071a1b"
                stroke="#00ffc2"
                strokeWidth="2"
              />
            ))}
          </svg>
        )}

        {layers.heatmap && (
          <div className="absolute left-[54%] top-[31%] size-36 -translate-x-1/2 rounded-full border border-red-400/30 bg-red-500/10 [box-shadow:0_0_35px_rgba(239,68,68,.18)] sm:size-48">
            <div className="absolute inset-[18%] rounded-full border border-red-400/50" />
            <div className="absolute inset-[38%] rounded-full border border-red-400/70" />
          </div>
        )}

        {layers.enemy && (
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [1, 0.65, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="absolute left-[54%] top-[31%] grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-red-400 bg-red-500/20 text-red-300 shadow-[0_0_18px_rgba(239,68,68,.5)]"
          >
            <Target size={19} />
          </motion.div>
        )}

        {layers.friendly && (
          <div className="absolute left-[27%] top-[70%] grid size-10 place-items-center rounded-full border border-emerald-300 bg-emerald-400/15 text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,.3)]">
            <Mountain size={21} />
          </div>
        )}
      </motion.div>

      {/* COORDINATE PANEL */}
      <div className="absolute left-3 top-3 rounded-md border border-emerald-400/30 bg-[#061214]/85 p-2 font-mono text-[8px] leading-relaxed text-slate-300 backdrop-blur">
        <p>GRID : DS-7841</p>
        <p>LAT : 19.1267° N</p>
        <p>LON : 72.8479° E</p>
        <p>ELEV : 1,248 m</p>
      </div>

      {/* COMPASS */}
      <div className="absolute right-3 top-3 grid size-11 place-items-center rounded-full border border-emerald-400/60 bg-[#061214]/80 text-emerald-300">
        <Navigation size={21} />
        <span className="absolute bottom-0.5 text-[7px]">N</span>
      </div>

      {/* HOSTILE LABEL */}
      {layers.enemy && (
        <div className="absolute left-[57%] top-[22%] rounded border border-red-500/60 bg-red-950/80 px-2 py-1 font-mono text-[8px] font-bold text-red-300">
          HOSTILE ZONE
        </div>
      )}

      {/* BASE CAMP */}
      {layers.friendly && (
        <div className="absolute bottom-[17%] left-[22%] rounded border border-emerald-400/40 bg-[#061214]/90 px-2 py-1 text-center font-mono text-[8px] text-emerald-300">
          BASE CAMP
          <br />
          ALPHA
        </div>
      )}

      {/* TARGET INFO */}
      <div className="absolute bottom-[26%] left-[65%] rounded-md border border-amber-400/50 bg-[#071314]/90 p-2 font-mono text-[8px] text-slate-300 backdrop-blur">
        <div className="font-bold text-amber-300">{targetName}</div>
        <div>DIST : 6.2 km</div>
        <div>ETA : 00:18:40</div>
      </div>

      {/* MAP MODE */}
      <div className="absolute bottom-3 left-3 rounded border border-emerald-400/20 bg-[#061214]/85 px-2 py-1 font-mono text-[8px] text-emerald-300">
        MODE: {mode}
        {selectedTool && ` / TOOL: ${selectedTool.toUpperCase()}`}
      </div>

      {/* SCALE */}
      <div className="absolute bottom-3 right-16 flex items-center gap-2 font-mono text-[8px] text-slate-300">
        SCALE : {Math.round(1 / zoom)} km
        <span className="h-[2px] w-12 bg-white" />
      </div>

      {/* MAP CONTROLS */}
      <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col gap-1">
        <button
          type="button"
          onClick={zoomIn}
          aria-label="Zoom in"
          className="grid size-8 place-items-center rounded border border-emerald-400/30 bg-[#061214]/90 text-white hover:text-emerald-300"
        >
          <Plus size={16} />
        </button>
        <button
          type="button"
          onClick={zoomOut}
          aria-label="Zoom out"
          className="grid size-8 place-items-center rounded border border-emerald-400/30 bg-[#061214]/90 text-white hover:text-emerald-300"
        >
          <Minus size={16} />
        </button>
        <button
          type="button"
          onClick={() => onZoomChange(1)}
          aria-label="Reset zoom"
          className="grid size-8 place-items-center rounded border border-emerald-400/30 bg-[#061214]/90 text-white hover:text-emerald-300"
        >
          <Crosshair size={16} />
        </button>
        <button
          type="button"
          onClick={() => onZoomChange(1.5)}
          aria-label="Focus target"
          className="grid size-8 place-items-center rounded border border-emerald-400/30 bg-[#061214]/90 text-white hover:text-emerald-300"
        >
          <Maximize size={16} />
        </button>
      </div>
    </section>
  );
}
