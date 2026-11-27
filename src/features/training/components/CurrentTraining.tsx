import { Play, CalendarDays } from "lucide-react";

export function CurrentTraining() {
  return (
    <section className="rounded-xl border border-emerald-400/30 bg-[#071316]/95 p-3">
      <h2 className="mb-3 font-['Rajdhani'] text-base font-bold tracking-wider text-white">
        <CalendarDays className="mr-2 inline text-emerald-400" size={17} />
        CURRENT TRAINING
      </h2>

      <div className="relative h-20 overflow-hidden rounded-lg border border-white/10">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
          alt="Training session"
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 grid place-items-center">
          <button
            type="button"
            aria-label="Preview training session"
            className="grid size-10 place-items-center rounded-full border border-emerald-300 bg-emerald-400/20 text-emerald-300 backdrop-blur"
          >
            <Play size={19} fill="currentColor" />
          </button>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <p className="font-['Rajdhani'] font-bold text-white">
          Urban Tactics – CQB
        </p>
        <span className="text-[9px] text-emerald-400">34%</span>
      </div>
      <p className="text-[9px] text-slate-500">
        Module: Tactical Combat · Duration: 12:30
      </p>

      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
        <div className="h-full w-[34%] rounded-full bg-emerald-400" />
      </div>

      <button
        type="button"
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-md border border-emerald-400/40 bg-emerald-400/10 py-2 text-[10px] font-bold tracking-wider text-emerald-300 transition hover:bg-emerald-400/20"
      >
        <Play size={13} fill="currentColor" />
        CONTINUE TRAINING
      </button>
    </section>
  );
}
