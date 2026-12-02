import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

import gsap from "gsap";

import {
  Activity,
  Crosshair,
  Radio,
  ShieldCheck,
  Target,
  Radar,
  ChevronRight,
  Command,
  Wifi,
  WifiOff,
} from "lucide-react";

import { DynamicBackground } from "../../components/animations/DynamicBackground";
import { WeatherEffects } from "../../components/animations/WeatherEffects";

import { useEnvironmentStore } from "../../store/environmentStore";
import { environments } from "../../config/environments";

import { getGhostStatus } from "../../services/ghostApi";

import { GhostChatPanel } from "../ghost-ai/GhostChatPanel";
import { MissionBoard } from "../missions/MissionBoard";
import { EnvironmentSelector } from "../environment/EnvironmentSelector";
import { QuickApps } from "./QuickApps";

type DashboardStyles = CSSProperties & {
  "--environment-accent": string;
};

export function DashboardPage() {
  const activeEnvironment = useEnvironmentStore(
    (state) => state.activeEnvironment,
  );

  const environment =
    environments.find((item) => item.id === activeEnvironment) ??
    environments[0];

  const pageRef = useRef<HTMLDivElement>(null);

  // BACKEND CONNECTION STATE
  const [backendOnline, setBackendOnline] = useState(false);
  const [checkingBackend, setCheckingBackend] = useState(true);

  /* =====================================================
     BACKEND CONNECTION MONITOR
  ====================================================== */

  useEffect(() => {
    let active = true;

    const checkBackend = async () => {
      try {
        const result = await getGhostStatus();

        if (active) {
          setBackendOnline(result.status === "ONLINE");
        }
      } catch (error) {
        if (active) {
          setBackendOnline(false);
        }
      } finally {
        if (active) {
          setCheckingBackend(false);
        }
      }
    };

    checkBackend();

    const interval = window.setInterval(checkBackend, 10000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  /* =====================================================
     GSAP DASHBOARD ENTRANCE
  ====================================================== */

  useEffect(() => {
    if (!pageRef.current) return;

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>(
        "[data-dashboard-reveal]",
      );

      if (!elements.length) return;

      gsap.fromTo(
        elements,
        {
          autoAlpha: 0,
          y: 22,
          filter: "blur(5px)",
        },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.1,
          clearProps: "filter,transform",
        },
      );
    }, pageRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={pageRef}
      style={
        {
          "--environment-accent": environment.accent,
        } as DashboardStyles
      }
      className="relative isolate min-h-full w-full overflow-x-clip bg-[#071014] text-slate-100"
    >
      {/* =====================================================
          BACKGROUND LAYERS
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <DynamicBackground
          background={environment.background}
          overlay={environment.overlay}
        />
      </div>

      <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
        <WeatherEffects effect={environment.effect} />
      </div>

      {/* ENVIRONMENT LIGHTING */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 z-[2] size-[420px] rounded-full opacity-[0.08] blur-[120px]"
        style={{
          backgroundColor: "var(--environment-accent)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 z-[2] size-[380px] rounded-full bg-emerald-500/[0.07] blur-[110px]"
      />

      {/* HUD GRID */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(130,220,160,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(130,220,160,.35) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />

      {/* SCAN LINE */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[4] h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
      />

      {/* =====================================================
          MAIN DASHBOARD CONTENT
      ====================================================== */}

      <div className="relative z-10 mx-auto flex w-full max-w-[1900px] flex-col gap-5 p-3 sm:gap-6 sm:p-5 xl:p-7">
        {/* COMMAND OVERVIEW HEADER */}

        <section
          data-dashboard-reveal
          className="relative overflow-hidden rounded-xl border border-emerald-400/20 bg-[#071114]/75 p-4 shadow-[0_15px_45px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-5"
        >
          <div className="absolute left-0 top-0 h-full w-[3px] bg-emerald-400 shadow-[0_0_15px_#34d399]" />

          <div className="absolute right-0 top-0 h-24 w-48 bg-gradient-to-bl from-emerald-400/[0.07] to-transparent" />

          <div className="relative flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <Crosshair size={15} className="text-emerald-400" />

                <span className="font-mono text-[9px] font-bold tracking-[2.5px] text-emerald-400">
                  TACTICAL OPERATIONS CENTER
                </span>

                <span className="h-px w-8 bg-emerald-400/30" />

                <span className="font-mono text-[8px] tracking-widest text-slate-500">
                  GHOST COMMAND / 01
                </span>
              </div>

              <h1 className="font-['Rajdhani'] text-3xl font-bold leading-none tracking-[1.5px] text-white sm:text-4xl lg:text-5xl">
                COMMAND <span className="text-emerald-400">OVERVIEW</span>
              </h1>

              <p className="mt-2 max-w-xl text-[11px] leading-relaxed tracking-wide text-slate-400 sm:text-xs">
                Centralized mission intelligence, tactical environment control
                and Ghost AI communication.
              </p>
            </div>

            {/* STATUS INDICATORS */}

            <div className="flex flex-wrap items-center gap-2">
              {/* BACKEND STATUS */}

              <div
                className={`flex items-center gap-2 rounded-md border px-3 py-2 transition-all duration-300 ${
                  checkingBackend
                    ? "border-amber-400/20 bg-amber-400/[0.06]"
                    : backendOnline
                      ? "border-emerald-400/20 bg-emerald-400/[0.06]"
                      : "border-red-400/20 bg-red-400/[0.06]"
                }`}
              >
                {checkingBackend ? (
                  <Activity
                    size={13}
                    className="animate-pulse text-amber-400"
                  />
                ) : backendOnline ? (
                  <MotionIndicator />
                ) : (
                  <WifiOff size={13} className="text-red-400" />
                )}

                <span
                  className={`font-mono text-[9px] font-bold tracking-widest ${
                    checkingBackend
                      ? "text-amber-300"
                      : backendOnline
                        ? "text-emerald-300"
                        : "text-red-300"
                  }`}
                >
                  {checkingBackend
                    ? "CONNECTING..."
                    : backendOnline
                      ? "GHOST ONLINE"
                      : "BACKEND OFFLINE"}
                </span>
              </div>

              {/* ENVIRONMENT STATUS */}

              <div className="flex items-center gap-2 rounded-md border border-white/10 bg-black/20 px-3 py-2">
                <Activity size={13} className="text-emerald-400" />

                <span className="max-w-[145px] truncate font-mono text-[9px] tracking-widest text-slate-300">
                  {environment.name.toUpperCase()}
                </span>
              </div>

              {/* CONNECTION MODE */}

              <div className="flex items-center gap-2 rounded-md border border-white/10 bg-black/20 px-3 py-2">
                {backendOnline ? (
                  <Wifi size={13} className="text-emerald-400" />
                ) : (
                  <WifiOff size={13} className="text-slate-400" />
                )}

                <span className="font-mono text-[9px] tracking-widest text-slate-400">
                  LOCAL MODE
                </span>
              </div>
            </div>
          </div>

          {/* BOTTOM METADATA */}

          <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-3">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <MetadataItem
                icon={<Command size={12} />}
                label="OPERATOR"
                value="ALPHA-01"
              />

              <MetadataItem
                icon={<Target size={12} />}
                label="MISSION"
                value="TRAINING MODE"
              />

              <MetadataItem
                icon={<Radar size={12} />}
                label="ENVIRONMENT"
                value={environment.name.toUpperCase()}
              />

              <MetadataItem
                icon={
                  backendOnline ? <Wifi size={12} /> : <WifiOff size={12} />
                }
                label="BACKEND"
                value={
                  checkingBackend
                    ? "CHECKING"
                    : backendOnline
                      ? "CONNECTED"
                      : "DISCONNECTED"
                }
              />
            </div>

            <div className="flex items-center gap-1 font-mono text-[8px] tracking-widest text-slate-500">
              SYSTEM BUILD 01.00
              <ChevronRight size={11} />
              DASHBOARD
            </div>
          </div>
        </section>

        {/* MAIN OPERATIONS GRID */}

        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(320px,0.85fr)]">
          {/* LEFT COLUMN - GHOST AI */}

          <section data-dashboard-reveal className="relative min-w-0">
            <ModuleHeading
              icon={<Radio size={16} />}
              title="GHOST COMMUNICATION TERMINAL"
              module="MODULE 01"
              status="AI COMMUNICATION"
            />

            <div className="relative min-w-0 overflow-hidden rounded-xl border border-emerald-400/20 bg-[#081317]/90 shadow-[0_20px_55px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
              <div className="absolute left-0 right-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />

              <div className="pointer-events-none absolute left-0 top-0 z-10 h-8 w-8 border-l border-t border-emerald-400/30" />

              <div className="pointer-events-none absolute right-0 top-0 z-10 h-8 w-8 border-r border-t border-emerald-400/30" />

              <GhostChatPanel />
            </div>
          </section>

          {/* RIGHT COLUMN - OPERATIONS MODULES */}

          <aside className="flex min-w-0 flex-col gap-5">
            {/* MISSION CONTROL */}

            <section data-dashboard-reveal>
              <ModuleHeading
                icon={<Crosshair size={16} />}
                title="MISSION CONTROL"
                module="MODULE 02"
                status="OBJECTIVES"
              />

              <div className="relative overflow-hidden rounded-xl border border-emerald-400/20 bg-[#081317]/90 p-1 shadow-[0_15px_45px_rgba(0,0,0,0.3)] backdrop-blur-xl">
                <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />

                <MissionBoard />
              </div>
            </section>

            {/* ENVIRONMENT CONTROL */}

            <section data-dashboard-reveal>
              <ModuleHeading
                icon={<Activity size={16} />}
                title="ENVIRONMENT CONTROL"
                module="MODULE 03"
                status="TERRAIN SELECTOR"
              />

              <div className="relative overflow-hidden rounded-xl border border-emerald-400/20 bg-[#081317]/90 p-1 shadow-[0_15px_45px_rgba(0,0,0,0.3)] backdrop-blur-xl">
                <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />

                <EnvironmentSelector />
              </div>
            </section>

            {/* QUICK DEPLOYMENT */}

            <section data-dashboard-reveal>
              <ModuleHeading
                icon={<ShieldCheck size={16} />}
                title="QUICK DEPLOYMENT"
                module="MODULE 04"
                status="APPLICATIONS"
              />

              <div className="relative overflow-hidden rounded-xl border border-emerald-400/20 bg-[#081317]/90 p-1 shadow-[0_15px_45px_rgba(0,0,0,0.3)] backdrop-blur-xl">
                <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />

                <QuickApps />
              </div>
            </section>
          </aside>
        </div>

        {/* BOTTOM SYSTEM FOOTER */}

        <footer
          data-dashboard-reveal
          className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[8px] tracking-[1.5px] text-slate-500">
              GHOST OPS
            </span>

            <span className="size-1 rounded-full bg-emerald-400/50" />

            <span className="font-mono text-[8px] tracking-[1.5px] text-slate-600">
              LOCAL COMMAND INTERFACE
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[8px] tracking-[1.5px] text-slate-600">
              ENVIRONMENT: {environment.name.toUpperCase()}
            </span>

            <span
              className={`font-mono text-[8px] tracking-[1.5px] ${
                backendOnline ? "text-emerald-500/70" : "text-red-400/70"
              }`}
            >
              {backendOnline ? "SYSTEM ONLINE" : "SYSTEM OFFLINE"}
            </span>

            <span className="font-mono text-[8px] tracking-[1.5px] text-slate-600">
              BUILD 01.00
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}

/* =========================================================
   REUSABLE MODULE HEADING
========================================================= */

interface ModuleHeadingProps {
  icon: ReactNode;
  title: string;
  module: string;
  status: string;
}

function ModuleHeading({ icon, title, module, status }: ModuleHeadingProps) {
  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <div className="flex min-w-0 items-center gap-2">
        <span className="shrink-0 text-emerald-400">{icon}</span>

        <h2 className="truncate font-['Rajdhani'] text-sm font-bold tracking-[1.6px] text-slate-200 sm:text-base">
          {title}
        </h2>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <span className="hidden font-mono text-[8px] tracking-widest text-slate-600 sm:block">
          {status}
        </span>

        <span className="rounded border border-emerald-400/15 bg-emerald-400/[0.04] px-2 py-1 font-mono text-[8px] tracking-widest text-emerald-400/70">
          {module}
        </span>
      </div>
    </div>
  );
}

/* =========================================================
   REUSABLE METADATA ITEM
========================================================= */

interface MetadataItemProps {
  icon: ReactNode;
  label: string;
  value: string;
}

function MetadataItem({ icon, label, value }: MetadataItemProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-emerald-400/70">{icon}</span>

      <span className="font-mono text-[8px] tracking-wider text-slate-500">
        {label}:
      </span>

      <span className="font-mono text-[8px] font-bold tracking-wider text-slate-300">
        {value}
      </span>
    </div>
  );
}

/* =========================================================
   ANIMATED STATUS INDICATOR
========================================================= */

function MotionIndicator() {
  return (
    <span className="relative flex size-2">
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-40" />

      <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
    </span>
  );
}
