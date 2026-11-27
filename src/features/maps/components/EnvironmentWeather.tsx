import { CloudSun, Droplets, Eye, Mountain, Wind } from "lucide-react";

export function EnvironmentWeather() {
  return (
    <section className="rounded-xl border border-emerald-400/40 bg-[#071719]/95 p-2.5">
      <h2 className="mb-2 flex items-center gap-2 font-['Rajdhani'] text-sm font-bold tracking-wider">
        <CloudSun size={17} className="text-emerald-400" />
        ENVIRONMENT & WEATHER
      </h2>

      <div className="grid grid-cols-[1fr_1fr] gap-2 rounded-lg border border-white/10 bg-black/20 p-2">
        <div className="flex items-center gap-2">
          <CloudSun size={30} className="text-amber-300" />
          <div>
            <p className="font-['Rajdhani'] text-2xl font-bold">24°C</p>
            <p className="text-[8px] text-slate-400">Partly Cloudy</p>
          </div>
        </div>

        <div className="space-y-2 font-mono text-[8px] text-slate-400">
          <p className="flex items-center gap-2">
            <Wind size={12} className="text-cyan-300" /> WIND: 12 km/h
          </p>
          <p className="flex items-center gap-2">
            <Droplets size={12} className="text-cyan-300" /> HUMID: 48%
          </p>
          <p className="flex items-center gap-2">
            <Eye size={12} className="text-cyan-300" /> VIS: 8.4 km
          </p>
        </div>
      </div>

      <div
        className="mt-2 h-12 rounded-md bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80)",
        }}
      />
      <div className="mt-1 flex items-center gap-1 text-[8px] text-slate-500">
        <Mountain size={11} /> TERRAIN CONDITIONS: NORMAL
      </div>
    </section>
  );
}
