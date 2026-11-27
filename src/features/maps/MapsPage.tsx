import { useMemo, useState } from "react";
import { motion } from "motion/react";

import { MapsHeader } from "./components/MapsHeader";
import { MapToolbar, type MapMode } from "./components/MapToolbar";
import { TacticalMap } from "./components/TacticalMap";
import { LiveSatelliteFeed } from "./components/LiveSatelliteFeed";
import { TargetAnalysis } from "./components/TargetAnalysis";
import { EnvironmentWeather } from "./components/EnvironmentWeather";
import { GlobalOperationsMap } from "./components/GlobalOperationsMap";
import { MapLayers, type LayerState } from "./components/MapLayers";
import { MissionTools } from "./components/MissionTools";

export function MapsPage() {
  const [mapMode, setMapMode] = useState<MapMode>("TACTICAL");
  const [search, setSearch] = useState("");
  const [zoom, setZoom] = useState(1);
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  const [layers, setLayers] = useState<LayerState>({
    terrain: true,
    satellite: true,
    heatmap: true,
    enemy: true,
    friendly: true,
    routes: true,
    weather: false,
  });

  const activeLayerCount = useMemo(
    () => Object.values(layers).filter(Boolean).length,
    [layers],
  );

  const toggleLayer = (key: keyof LayerState) => {
    setLayers((current) => ({
      ...current,
      [key]: !current[key],
    }));
  };

  return (
    <main className="relative min-h-full overflow-hidden bg-[#061014] text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(20,184,166,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(20,184,166,.045) 1px,transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative mx-auto max-w-[1900px] space-y-3 p-3 sm:p-4"
      >
        <MapsHeader />

        <MapToolbar
          mode={mapMode}
          onModeChange={setMapMode}
          search={search}
          onSearchChange={setSearch}
          activeLayerCount={activeLayerCount}
        />

        <section className="grid grid-cols-1 gap-3 2xl:grid-cols-[minmax(0,1.8fr)_minmax(280px,.8fr)]">
          <TacticalMap
            mode={mapMode}
            search={search}
            zoom={zoom}
            onZoomChange={setZoom}
            layers={layers}
            selectedTool={selectedTool}
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-1">
            <LiveSatelliteFeed />
            <TargetAnalysis />
            <EnvironmentWeather />
          </div>
        </section>

        <section className="grid grid-cols-1 gap-3 lg:grid-cols-2 2xl:grid-cols-[1.2fr_.9fr_1fr]">
          <GlobalOperationsMap />
          <MapLayers layers={layers} onToggle={toggleLayer} />
          <MissionTools
            selectedTool={selectedTool}
            onSelectTool={setSelectedTool}
          />
        </section>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-emerald-400/15 pt-2 font-mono text-[8px] tracking-widest text-slate-600">
          <span>GHOST OPS / GEO-INTELLIGENCE CENTER</span>
          <span>
            MAP MODE: {mapMode} / ACTIVE LAYERS: {activeLayerCount}
          </span>
        </div>
      </motion.div>
    </main>
  );
}
