import { Activity, Crosshair, Radar } from "lucide-react";

export function TargetAnalysis() {
  return (
    <section className="rounded-xl border border-emerald-400/40 bg-[#071719]/95 p-2.5">
      <h2 className="mb-2 flex items-center gap-2 font-['Rajdhani'] text-sm font-bold tracking-wider">
        <Crosshair size={17} className="text-emerald-400" />
        TARGET ANALYSIS
      </h2>

      <div className="grid grid-cols-[1fr_1fr] gap-2 rounded-lg border border-white/10 bg-black/20 p-2">
        <div
          className="min-h-[76px] rounded-md bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=500&q=80)",
          }}
        />

        <div className="space-y-2 font-mono text-[8px]">
          <p className="text-slate-400">
            TYPE : <b className="text-white">VEHICLE CONVOY</b>
          </p>
          <p className="text-slate-400">
            COUNT : <b className="text-white">03</b>
          </p>
          <p className="text-slate-400">
            STATUS : <b className="text-red-400">ACTIVE</b>
          </p>
          <p className="text-slate-400">
            THREAT : <b className="text-red-400">HIGH</b>
          </p>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between text-[9px] text-slate-400">
        <span className="flex items-center gap-1">
          <Radar size={13} className="text-emerald-400" />
          TRACKING SIGNAL
        </span>
        <span className="flex items-center gap-1 text-emerald-400">
          <Activity size={14} /> STRONG
        </span>
      </div>
    </section>
  );
}
