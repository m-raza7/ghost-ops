import { Activity, Crosshair, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

export function TrainingHeader() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-xl border border-emerald-400/30 bg-[#071619]/90 p-5 shadow-[0_0_25px_rgba(16,185,129,0.08)]"
    >
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,20,20,.98),rgba(4,20,20,.72),rgba(4,20,20,.2)),url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600')] bg-cover bg-center opacity-80" />

      <div className="absolute left-0 top-0 h-full w-[3px] bg-emerald-400 shadow-[0_0_18px_#10b981]" />

      <div className="relative z-10">
        <div className="mb-2 flex items-center gap-2 font-mono text-[9px] font-bold tracking-[2px] text-emerald-400">
          <Crosshair size={13} />
          TACTICAL TRAINING CENTER
        </div>

        <h1 className="font-['Rajdhani'] text-4xl font-bold tracking-wider text-white sm:text-5xl">
          TRAINING <span className="text-emerald-400">CENTER</span>
        </h1>

        <p className="mt-1 max-w-xl text-xs text-slate-300">
          Skill development, tactical drills, mission simulations, and operator
          readiness.
        </p>

        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-3 font-mono text-[9px] tracking-wider text-slate-400">
          <span>
            OPERATOR: <b className="text-white">ALPHA-01</b>
          </span>
          <span>
            TRAINING MODE: <b className="text-emerald-400">ACTIVE</b>
          </span>
          <span>
            MODULES: <b className="text-white">06</b>
          </span>
          <span>
            COMPLETION: <b className="text-emerald-400">64%</b>
          </span>
        </div>
      </div>

      <div className="absolute right-5 top-5 hidden items-center gap-2 text-emerald-400/70 lg:flex">
        <Activity size={18} />
        <ShieldCheck size={18} />
      </div>
    </motion.section>
  );
}
