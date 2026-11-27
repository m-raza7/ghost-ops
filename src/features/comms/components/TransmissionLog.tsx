import { Radio, Signal } from "lucide-react";

export interface Transmission {
  id: string;
  channelId: string;
  message: string;
  time: string;
  duration: string;
  status: string;
}

interface TransmissionLogProps {
  transmissions: Transmission[];
}

export function TransmissionLog({ transmissions }: TransmissionLogProps) {
  return (
    <div className="space-y-3">
      {transmissions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <Radio size={26} className="mb-3 text-slate-500" />

          <p className="text-xs font-semibold tracking-widest text-slate-400">
            NO TRANSMISSIONS
          </p>

          <p className="mt-1 text-[10px] text-slate-600">
            Incoming transmissions will appear here
          </p>
        </div>
      ) : (
        transmissions.map((transmission) => (
          <div
            key={transmission.id}
            className="group rounded-md border border-white/10 bg-white/[0.02] p-3 transition-all duration-300 hover:border-emerald-400/30 hover:bg-emerald-400/[0.03]"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2">
                <Signal size={14} className="shrink-0 text-emerald-400" />

                <span className="truncate font-['Rajdhani'] text-sm font-bold tracking-wider text-slate-200">
                  {transmission.channelId}
                </span>
              </div>

              <span className="shrink-0 font-mono text-[9px] text-slate-500">
                {transmission.time}
              </span>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              {transmission.message}
            </p>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-2">
              <span className="font-mono text-[9px] text-slate-500">
                DURATION: {transmission.duration}
              </span>

              <span
                className={`rounded border px-2 py-1 text-[9px] font-semibold tracking-wider ${
                  transmission.status.toLowerCase() === "active"
                    ? "border-emerald-400/30 bg-emerald-400/[0.05] text-emerald-400"
                    : transmission.status.toLowerCase() === "failed"
                      ? "border-red-400/30 bg-red-400/[0.05] text-red-400"
                      : "border-white/10 bg-white/[0.03] text-slate-400"
                }`}
              >
                {transmission.status.toUpperCase()}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
