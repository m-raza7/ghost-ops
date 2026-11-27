import { motion } from "motion/react";
import { Globe2, Satellite, Crosshair } from "lucide-react";

export function MapsHeader() {
  return (
    <section className="relative min-h-[132px] overflow-hidden rounded-xl border border-emerald-400/30 bg-[#07191c] shadow-[0_0_25px_rgba(16,185,129,.08)]">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?auto=format&fit=crop&w=1800&q=85)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#061214] via-[#061214]/90 to-transparent" />

      <div className="relative flex min-h-[132px] flex-col justify-center gap-3 p-4 sm:p-5">
        <div className="flex items-center gap-2 font-mono text-[9px] font-bold tracking-[2px] text-emerald-400">
          <Crosshair size={14} />
          GEO-INTELLIGENCE & MISSION MAPS
        </div>

        <div>
          <h1 className="font-['Rajdhani'] text-3xl font-black leading-none tracking-wider text-white sm:text-4xl">
            MAPS <span className="text-emerald-400">CENTER</span>
          </h1>
          <p className="mt-2 max-w-xl text-xs text-slate-300 sm:text-sm">
            Real-time geospatial intelligence, mission planning, terrain
            analysis, and live tracking.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-2 font-mono text-[8px] tracking-wider text-slate-400">
          <span>
            MAP MODE: <b className="text-white">3D TERRAIN</b>
          </span>
          <span>
            TRACKING: <b className="text-emerald-400">LIVE</b>
          </span>
          <span>
            SATELLITES: <b className="text-white">04</b>
          </span>
          <span>
            DRONES: <b className="text-white">02</b>
          </span>
          <span>
            AREA: <b className="text-white">SECTOR D-5</b>
          </span>
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.2, 0.7, 0.2] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute right-5 top-5 hidden text-emerald-300/80 md:block"
      >
        <Globe2 size={58} strokeWidth={0.7} />
        <Satellite className="absolute -right-5 -top-2" size={23} />
      </motion.div>
    </section>
  );
}
