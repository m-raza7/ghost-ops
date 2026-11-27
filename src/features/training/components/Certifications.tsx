import { Award, ChevronRight, ShieldCheck } from "lucide-react";

export function Certifications() {
  return (
    <section className="rounded-xl border border-emerald-400/30 bg-[#071316]/95 p-3">
      <h2 className="mb-3 font-['Rajdhani'] text-base font-bold tracking-wider text-white">
        <ShieldCheck className="mr-2 inline text-emerald-400" size={17} />
        CERTIFICATIONS
      </h2>

      <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-black/20 p-3">
        <div className="grid size-14 shrink-0 place-items-center rounded-full border-2 border-emerald-400 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,.2)]">
          <Award size={30} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-white">
            Operator Readiness Certificate
          </p>
          <p className="mt-1 text-[9px] text-slate-400">
            Complete all core training modules.
          </p>

          <div className="mt-2 flex items-center gap-2">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full w-[64%] rounded-full bg-emerald-400" />
            </div>
            <span className="font-mono text-xs font-bold text-emerald-400">
              64%
            </span>
          </div>
        </div>

        <ChevronRight size={18} className="shrink-0 text-slate-400" />
      </div>
    </section>
  );
}
