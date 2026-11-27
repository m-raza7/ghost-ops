import {
  Cloud,
  Crosshair,
  Flame,
  Mountain,
  Radio,
  Route,
  Satellite,
  Users,
} from "lucide-react";

export interface LayerState {
  terrain: boolean;
  satellite: boolean;
  heatmap: boolean;
  enemy: boolean;
  friendly: boolean;
  routes: boolean;
  weather: boolean;
}

interface MapLayersProps {
  layers: LayerState;
  onToggle: (key: keyof LayerState) => void;
}

const layerItems: {
  key: keyof LayerState;
  label: string;
  icon: typeof Mountain;
}[] = [
  { key: "terrain", label: "Terrain (3D)", icon: Mountain },
  { key: "satellite", label: "Satellite Imagery", icon: Satellite },
  { key: "heatmap", label: "Heatmap (Threat)", icon: Flame },
  { key: "enemy", label: "Enemy Activity", icon: Crosshair },
  { key: "friendly", label: "Friendly Units", icon: Users },
  { key: "routes", label: "Routes & Waypoints", icon: Route },
  { key: "weather", label: "Weather Overlay", icon: Cloud },
];

export function MapLayers({ layers, onToggle }: MapLayersProps) {
  return (
    <section className="rounded-xl border border-emerald-400/40 bg-[#071719]/95 p-2.5">
      <h2 className="mb-2 flex items-center gap-2 font-['Rajdhani'] text-sm font-bold tracking-wider">
        <Satellite size={17} className="text-emerald-400" />
        MAP LAYERS
      </h2>

      <div className="space-y-1 rounded-lg border border-white/10 bg-black/20 p-2">
        {layerItems.map(({ key, label, icon: Icon }) => {
          const enabled = layers[key];

          return (
            <button
              key={key}
              type="button"
              onClick={() => onToggle(key)}
              aria-pressed={enabled}
              className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left transition hover:bg-white/[0.04]"
            >
              <span className="flex items-center gap-2 text-[10px] text-slate-300">
                <Icon
                  size={14}
                  className={enabled ? "text-emerald-400" : "text-slate-500"}
                />
                {label}
              </span>

              <span
                className={`relative h-4 w-7 shrink-0 rounded-full transition ${
                  enabled ? "bg-emerald-500/70" : "bg-slate-700"
                }`}
              >
                <span
                  className={`absolute top-0.5 size-3 rounded-full bg-white transition-all ${
                    enabled ? "left-[14px]" : "left-0.5"
                  }`}
                />
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-2 flex items-center gap-1 font-mono text-[8px] text-slate-500">
        <Radio size={11} />
        LAYER CONFIGURATION / LOCAL PREVIEW
      </div>
    </section>
  );
}
