import { Outlet } from "react-router-dom";

import { Header } from "../components/layout/Header";
import { Sidebar } from "../components/layout/Sidebar";
import { BottomDock } from "../components/layout/BottomDock";
import { InterceptAudioPlayer } from "../components/audio/InterceptAudioPlayer";

export function MainLayout() {
  return (
    <div className="app-shell relative isolate flex h-dvh min-h-0 w-full flex-col overflow-hidden bg-[#070d10] text-slate-100 selection:bg-emerald-400/30">
      {/* BACKGROUND ATMOSPHERE */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(24,91,74,0.13),transparent_45%)]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(100,160,140,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(100,160,140,0.025)_1px,transparent_1px)] bg-[size:40px_40px]" />

        <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-emerald-500/[0.04] blur-[120px]" />

        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/[0.035] blur-[120px]" />
      </div>

      {/* HEADER */}

      <header className="relative z-50 shrink-0">
        <Header />
      </header>

      {/* APPLICATION WORKSPACE */}

      <div className="app-body relative flex min-h-0 min-w-0 flex-1 overflow-hidden">
        {/* SIDEBAR */}

        <div className="relative z-40 shrink-0">
          <Sidebar />
        </div>

        {/* PAGE SCROLL CONTAINER */}

        <main
          aria-label="Operations workspace"
          className="main-content relative z-10 min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-y-contain"
        >
          <Outlet />
        </main>
      </div>

      {/* BOTTOM DOCK */}

      <footer className="relative z-50 shrink-0">
        <BottomDock />
      </footer>

      {/* GLOBAL INTERCEPT AUDIO PLAYER */}

      <InterceptAudioPlayer />

      {/* SCANLINE OVERLAY */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[70] opacity-[0.035]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0px, transparent 3px, rgba(255,255,255,0.18) 4px)",
        }}
      />
    </div>
  );
}
