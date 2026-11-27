import { useState } from "react";
import { motion } from "motion/react";
import {
  Crosshair,
  Maximize,
  Minus,
  Plus,
  RadioTower,
  Scan,
} from "lucide-react";

const modes = ["SATELLITE", "DRONE", "RECON"];

export function SatelliteReconPanel() {
  const [mode, setMode] = useState("SATELLITE");
  const [zoom, setZoom] = useState(1);

  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-emerald-400/35 bg-[#061417]/95 shadow-[0_12px_35px_rgba(0,0,0,.35)]">
      <header className="flex flex-wrap items-center gap-2 border-b border-emerald-400/20 px-3 py-3">
        <RadioTower size={17} className="text-emerald-400" />
        <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-slate-100">
          SATELLITE & RECON
        </h2>

        <div className="ml-auto flex gap-1">
          {modes.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setMode(item)}
              className={`rounded-md border px-2 py-1.5 font-mono text-[7px] font-bold tracking-wider transition sm:px-3 ${
                mode === item
                  ? "border-emerald-400 bg-emerald-400/15 text-emerald-300"
                  : "border-white/10 text-slate-400 hover:border-emerald-400/40"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </header>

      <div className="relative m-3 h-[210px] overflow-hidden rounded-lg border border-emerald-400/25 bg-[#061719] sm:h-[230px]">
        <motion.div
          animate={{ scale: zoom }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0"
        >
          <img
            src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=85"
            alt="Decorative terrain reconnaissance placeholder"
            className="size-full object-cover opacity-55 grayscale"
          />

          <div className="absolute inset-0 bg-[#062b2c]/45 mix-blend-color" />

          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "linear-gradient(rgba(45,212,191,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(45,212,191,.2) 1px,transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          <motion.div
            animate={{ y: ["-10%", "110%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 h-px bg-emerald-300/80 shadow-[0_0_12px_#34d399]"
          />

          <div className="absolute left-1/2 top-1/2 size-24 -translate-x-1/2 -translate-y-1/2 sm:size-28">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-emerald-300/60 border-dashed"
            />

            <div className="absolute inset-[22%] border border-emerald-300/80" />
            <div className="absolute left-1/2 top-0 h-full w-px bg-emerald-300/80" />
            <div className="absolute left-0 top-1/2 h-px w-full bg-emerald-300/80" />

            <Crosshair
              size={27}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-200 drop-shadow-[0_0_8px_#34d399]"
            />
          </div>
        </motion.div>

        <div className="absolute right-2 top-2 rounded border border-emerald-400/30 bg-[#031114]/85 px-2 py-1 font-mono text-[7px] leading-relaxed text-emerald-200">
          LAT 19.1267° N
          <br />
          LON 72.8475° E
        </div>

        <div className="absolute right-2 top-1/2 flex -translate-y-1/2 flex-col gap-1">
          <button
            type="button"
            onClick={() => setZoom((value) => Math.min(1.8, value + 0.1))}
            aria-label="Zoom in"
            className="grid size-7 place-items-center rounded-md border border-emerald-400/30 bg-[#031114]/85 text-white hover:bg-emerald-400/20"
          >
            <Plus size={14} />
          </button>
          <button
            type="button"
            onClick={() => setZoom((value) => Math.max(1, value - 0.1))}
            aria-label="Zoom out"
            className="grid size-7 place-items-center rounded-md border border-emerald-400/30 bg-[#031114]/85 text-white hover:bg-emerald-400/20"
          >
            <Minus size={14} />
          </button>
        </div>

        <div className="absolute bottom-2 left-2 flex items-center gap-2 rounded border border-emerald-400/25 bg-[#031114]/85 px-2 py-1 font-mono text-[7px] text-emerald-200">
          <Scan size={10} />
          RES: HIGH
          <span className="text-slate-500">|</span>
          MODE: {mode}
          <span className="text-slate-500">|</span>
          ZOOM: {zoom.toFixed(1)}x
        </div>

        <button
          type="button"
          onClick={() => setZoom(1)}
          title="Reset zoom"
          aria-label="Reset zoom"
          className="absolute bottom-2 right-2 grid size-7 place-items-center rounded-md border border-emerald-400/30 bg-[#031114]/85 text-emerald-200 hover:bg-emerald-400/20"
        >
          <Maximize size={13} />
        </button>
      </div>
    </section>
  );
}
