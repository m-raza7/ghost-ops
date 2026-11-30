import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { Crosshair, Plane, RadioTower } from "lucide-react";

import { MapsHeader } from "./components/MapsHeader";
import { MapToolbar, type MapMode } from "./components/MapToolbar";

import { TacticalMap } from "./components/TacticalMap";
import { LiveSatelliteFeed } from "./components/LiveSatelliteFeed";
import { TargetAnalysis } from "./components/TargetAnalysis";
import { EnvironmentWeather } from "./components/EnvironmentWeather";
import { GlobalOperationsMap } from "./components/GlobalOperationsMap";

import { MapLayers, type LayerState } from "./components/MapLayers";

import { MissionTools } from "./components/MissionTools";

// MapLibre-powered drone simulation
import { DroneView } from "./drone/DroneView";

// =====================================================
// MAPS PAGE
// =====================================================

export function MapsPage() {
  // ===================================================
  // MAP STATE
  // ===================================================

  const [mapMode, setMapMode] = useState<MapMode>("TACTICAL");

  const [search, setSearch] = useState("");

  const [zoom, setZoom] = useState(1);

  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  // ===================================================
  // DRONE VIEW STATE
  // ===================================================

  const [droneViewActive, setDroneViewActive] = useState(false);

  // ===================================================
  // MAP LAYERS
  // ===================================================

  const [layers, setLayers] = useState<LayerState>({
    terrain: true,
    satellite: true,
    heatmap: true,
    enemy: true,
    friendly: true,
    routes: true,
    weather: false,
  });

  // ===================================================
  // ACTIVE LAYER COUNT
  // ===================================================

  const activeLayerCount = useMemo(
    () => Object.values(layers).filter(Boolean).length,
    [layers],
  );

  // ===================================================
  // LAYER CONTROLS
  // ===================================================

  const toggleLayer = (key: keyof LayerState) => {
    setLayers((current) => ({
      ...current,
      [key]: !current[key],
    }));
  };

  // ===================================================
  // VIEW CONTROLS
  // ===================================================

  const openDroneView = () => {
    setDroneViewActive(true);
  };

  const closeDroneView = () => {
    setDroneViewActive(false);
  };

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <main className="relative min-h-full overflow-hidden bg-[#061014] text-slate-100">
      {/* ============================================= */}
      {/* BACKGROUND TACTICAL GRID */}
      {/* ============================================= */}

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
        {/* =========================================== */}
        {/* MAP HEADER */}
        {/* =========================================== */}

        <MapsHeader />

        {/* =========================================== */}
        {/* MAP TOOLBAR */}
        {/* =========================================== */}

        <MapToolbar
          mode={mapMode}
          onModeChange={setMapMode}
          search={search}
          onSearchChange={setSearch}
          activeLayerCount={activeLayerCount}
        />

        {/* =========================================== */}
        {/* AERIAL SYSTEM SELECTOR */}
        {/* =========================================== */}

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-400/15 bg-[#091619]/90 p-2">
          <div className="flex items-center gap-2">
            <RadioTower size={15} className="text-emerald-400" />

            <div>
              <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-emerald-300">
                AERIAL SYSTEM
              </p>

              <p className="font-mono text-[8px] tracking-widest text-slate-500">
                GEO-INTELLIGENCE CAMERA CONTROL
              </p>
            </div>
          </div>

          {/* VIEW SELECTOR */}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={closeDroneView}
              aria-pressed={!droneViewActive}
              className={`flex items-center gap-2 rounded-lg border px-3 py-2 font-mono text-[9px] tracking-widest transition-all duration-300 ${
                !droneViewActive
                  ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.12)]"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-emerald-400/30 hover:text-emerald-300"
              }`}
            >
              <Crosshair size={13} />
              TACTICAL VIEW
            </button>

            <button
              type="button"
              onClick={openDroneView}
              aria-pressed={droneViewActive}
              className={`flex items-center gap-2 rounded-lg border px-3 py-2 font-mono text-[9px] tracking-widest transition-all duration-300 ${
                droneViewActive
                  ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.15)]"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-cyan-400/30 hover:text-cyan-300"
              }`}
            >
              <Plane size={13} />
              DRONE VIEW
            </button>
          </div>
        </div>

        {/* =========================================== */}
        {/* MAIN MAP AND INTELLIGENCE PANELS */}
        {/* =========================================== */}

        <section className="grid grid-cols-1 gap-3 2xl:grid-cols-[minmax(0,1.8fr)_minmax(280px,.8fr)]">
          {/* MAP VIEW */}

          <div className="relative min-w-0 overflow-hidden rounded-xl">
            <AnimatePresence mode="wait" initial={false}>
              {droneViewActive ? (
                <motion.div
                  key="drone-view"
                  initial={{
                    opacity: 0,
                    scale: 0.97,
                    filter: "blur(8px)",
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    filter: "blur(0px)",
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.97,
                    filter: "blur(8px)",
                  }}
                  transition={{ duration: 0.45 }}
                  className="min-w-0"
                >
                  <DroneView onClose={closeDroneView} />
                </motion.div>
              ) : (
                <motion.div
                  key="tactical-view"
                  initial={{
                    opacity: 0,
                    scale: 0.98,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.98,
                  }}
                  transition={{ duration: 0.35 }}
                  className="min-w-0"
                >
                  <TacticalMap
                    mode={mapMode}
                    search={search}
                    zoom={zoom}
                    onZoomChange={setZoom}
                    layers={layers}
                    selectedTool={selectedTool}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* INTELLIGENCE PANELS */}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-1">
            <LiveSatelliteFeed />
            <TargetAnalysis />
            <EnvironmentWeather />
          </div>
        </section>

        {/* =========================================== */}
        {/* LOWER INTELLIGENCE PANELS */}
        {/* =========================================== */}

        <section className="grid grid-cols-1 gap-3 lg:grid-cols-2 2xl:grid-cols-[1.2fr_.9fr_1fr]">
          <GlobalOperationsMap />

          <MapLayers layers={layers} onToggle={toggleLayer} />

          <MissionTools
            selectedTool={selectedTool}
            onSelectTool={setSelectedTool}
          />
        </section>

        {/* =========================================== */}
        {/* SYSTEM FOOTER */}
        {/* =========================================== */}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-emerald-400/15 pt-2 font-mono text-[8px] tracking-widest text-slate-600">
          <span>GHOST OPS / GEO-INTELLIGENCE CENTER</span>

          <span>
            MAP MODE: {droneViewActive ? "DRONE CAMERA" : mapMode}
            {" / "}
            ACTIVE LAYERS: {activeLayerCount}
          </span>
        </div>
      </motion.div>
    </main>
  );
}
