import {
  Crosshair,
  Satellite,
  Mountain,
  Flame,
  Route,
  ScanSearch,
  Search,
  SlidersHorizontal,
} from "lucide-react";

export type MapMode =
  | "TACTICAL"
  | "SATELLITE"
  | "TERRAIN 3D"
  | "HEATMAP"
  | "ROUTES"
  | "RECON";

interface MapToolbarProps {
  mode: MapMode;
  onModeChange: (mode: MapMode) => void;
  search: string;
  onSearchChange: (value: string) => void;
  activeLayerCount: number;
}

const modes = [
  { id: "TACTICAL", label: "TACTICAL VIEW", icon: Crosshair },
  { id: "SATELLITE", label: "SATELLITE", icon: Satellite },
  { id: "TERRAIN 3D", label: "TERRAIN 3D", icon: Mountain },
  { id: "HEATMAP", label: "HEATMAP", icon: Flame },
  { id: "ROUTES", label: "ROUTES", icon: Route },
  { id: "RECON", label: "RECON", icon: ScanSearch },
] as const;

export function MapToolbar({
  mode,
  onModeChange,
  search,
  onSearchChange,
  activeLayerCount,
}: MapToolbarProps) {
  return (
    <section className="flex flex-col gap-2 xl:flex-row xl:items-center">
      <div className="flex min-w-0 flex-1 gap-1 overflow-x-auto pb-1">
        {modes.map(({ id, label, icon: Icon }) => {
          const active = mode === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onModeChange(id)}
              className={`flex shrink-0 items-center gap-2 rounded-md border px-3 py-2 font-['Rajdhani'] text-[9px] font-bold tracking-wider transition ${
                active
                  ? "border-emerald-400 bg-emerald-400/15 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,.15)]"
                  : "border-emerald-400/15 bg-[#091619] text-slate-400 hover:border-emerald-400/40 hover:text-white"
              }`}
            >
              <Icon size={14} />
              {label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-emerald-400/20 bg-[#081619] px-3 py-2 xl:w-64 xl:flex-none">
          <Search size={14} className="shrink-0 text-emerald-400" />
          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search location, grid, or target..."
            className="w-full min-w-0 bg-transparent text-[10px] text-white outline-none placeholder:text-slate-500"
          />
        </label>

        <div
          title={`${activeLayerCount} map layers enabled`}
          className="flex shrink-0 items-center gap-2 rounded-md border border-emerald-400/20 bg-[#081619] px-3 py-2 text-slate-400"
        >
          <SlidersHorizontal size={15} />
          <span className="font-mono text-[9px]">{activeLayerCount}</span>
        </div>
      </div>
    </section>
  );
}
