import { Clock3, Radio, Terminal, Activity } from "lucide-react";

export function TransmissionLog() {
  return (
    <div className="overflow-hidden rounded-xl border border-emerald-400/20 bg-[#081317]/90 shadow-xl">
      <div className="flex items-center justify-between border-b border-white/[0.07] p-3">
        <div className="flex items-center gap-2">
          <Terminal size={13} className="text-emerald-400" />

          <span className="font-mono text-[9px] font-bold tracking-widest text-slate-300">
            COMMAND HISTORY
          </span>
        </div>

        <span className="font-mono text-[8px] text-slate-600">00 RECORDS</span>
      </div>

      <div className="flex min-h-[155px] flex-col items-center justify-center gap-3 p-5 text-center">
        <div className="relative grid size-12 place-items-center rounded-full border border-emerald-400/15 bg-emerald-400/[0.04]">
          <Radio size={20} className="text-emerald-400/70" />

          <span className="absolute inset-0 animate-ping rounded-full border border-emerald-400/10" />
        </div>

        <div>
          <p className="font-mono text-[9px] font-bold tracking-widest text-slate-300">
            NO TRANSMISSIONS RECORDED
          </p>

          <p className="mt-2 max-w-[220px] text-[9px] leading-relaxed text-slate-500">
            Operator commands and Ghost responses will appear here when command
            history storage is connected.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.07] bg-black/20 px-3 py-2.5">
        <div className="flex items-center gap-2">
          <Clock3 size={11} className="text-slate-600" />

          <span className="font-mono text-[8px] tracking-widest text-slate-500">
            SESSION HISTORY
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <Activity size={11} className="text-slate-600" />

          <span className="font-mono text-[8px] text-slate-600">WAITING</span>
        </div>
      </div>
    </div>
  );
}
