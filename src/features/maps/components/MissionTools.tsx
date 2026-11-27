import { Download, MapPin, Ruler, Scan, Route, Hexagon } from "lucide-react";

interface MissionToolsProps {
  selectedTool: string | null;
  onSelectTool: (tool: string | null) => void;
}

const tools = [
  { id: "Waypoint", icon: MapPin, label: "Add Waypoint" },
  { id: "Measure", icon: Ruler, label: "Measure Distance" },
  { id: "Area Analysis", icon: Scan, label: "Area Analysis" },
  { id: "Route Planner", icon: Route, label: "Route Planner" },
  { id: "Geofence", icon: Hexagon, label: "Geofence" },
  { id: "Export Map", icon: Download, label: "Export Map" },
];

export function MissionTools({
  selectedTool,
  onSelectTool,
}: MissionToolsProps) {
  return (
    <section className="rounded-xl border border-emerald-400/40 bg-[#071719]/95 p-2.5">
      <h2 className="mb-2 flex items-center gap-2 font-['Rajdhani'] text-sm font-bold tracking-wider">
        <Scan size={17} className="text-emerald-400" />
        MISSION TOOLS
      </h2>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {tools.map(({ id, icon: Icon, label }) => {
          const active = selectedTool === id;

          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                if (id === "Export Map") {
                  window.print();
                  return;
                }

                onSelectTool(active ? null : id);
              }}
              className={`flex min-h-[76px] flex-col items-center justify-center gap-2 rounded-lg border p-2 transition ${
                active
                  ? "border-emerald-400 bg-emerald-400/15 text-emerald-300"
                  : "border-emerald-400/20 bg-[#0a1b1e] text-slate-300 hover:border-emerald-400/50 hover:bg-emerald-400/[0.06]"
              }`}
            >
              <Icon size={22} />
              <span className="text-center text-[9px] font-medium">
                {label}
              </span>
              {active && (
                <span className="font-mono text-[7px] text-emerald-400">
                  ACTIVE
                </span>
              )}
            </button>
          );
        })}
      </div>

      {selectedTool && (
        <div className="mt-2 rounded-md border border-emerald-400/20 bg-emerald-400/[0.05] p-2 text-[9px] text-emerald-300">
          {selectedTool} tool selected. Select it again to deactivate.
        </div>
      )}
    </section>
  );
}
