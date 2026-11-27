import { Award, CheckCircle2, Clock3, Shield, Target } from "lucide-react";

export function OperatorProfile() {
  return (
    <section className="rounded-xl border border-emerald-400/30 bg-[#071316]/95 p-3">
      <h2 className="mb-3 flex items-center gap-2 font-['Rajdhani'] text-base font-bold tracking-wider text-white">
        <Shield className="text-emerald-400" size={18} />
        OPERATOR TRAINING PROFILE
      </h2>

      <div className="grid gap-4 sm:grid-cols-[185px_1fr]">
        <div className="relative min-h-[190px] overflow-hidden rounded-lg border border-emerald-400/40 bg-[linear-gradient(145deg,#17352f,#071316)]">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500"
            alt="Operator profile"
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061211] via-transparent to-transparent" />
          <div className="absolute bottom-3 left-3">
            <p className="font-['Rajdhani'] text-xl font-bold text-white">
              ALPHA-01
            </p>
            <p className="font-mono text-[9px] tracking-widest text-emerald-300">
              GHOST OPERATOR
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3">
          <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-black/20 p-3">
            <Award className="text-amber-400" size={32} />
            <div>
              <p className="text-[9px] tracking-widest text-slate-500">
                TRAINING LEVEL
              </p>
              <p className="font-['Rajdhani'] text-lg font-bold text-white">
                Operator Tier II
              </p>
            </div>
          </div>

          <div>
            <div className="mb-2 flex justify-between text-xs">
              <span className="font-semibold tracking-wider text-slate-300">
                OVERALL PROGRESS
              </span>
              <strong className="text-xl text-emerald-400">64%</strong>
            </div>
            <div className="h-3 overflow-hidden rounded-full border border-emerald-400/20 bg-black/50">
              <div className="h-full w-[64%] rounded-full bg-gradient-to-r from-emerald-600 to-emerald-300 shadow-[0_0_12px_#10b981]" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: Target, value: "06", label: "Modules" },
              { icon: Shield, value: "18", label: "Drills" },
              { icon: CheckCircle2, value: "06", label: "Completed" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-md border border-white/10 bg-black/20 p-2 text-center"
              >
                <item.icon
                  className="mx-auto mb-1 text-emerald-400"
                  size={16}
                />
                <p className="font-['Rajdhani'] text-lg font-bold text-white">
                  {item.value}
                </p>
                <p className="text-[9px] text-slate-500">{item.label}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 text-[9px] text-slate-500">
            <Clock3 size={12} /> Training profile data is currently sample data
          </div>
        </div>
      </div>
    </section>
  );
}
