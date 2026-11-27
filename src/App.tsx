import { Component, Suspense, lazy, useEffect } from "react";

import type { ErrorInfo, ReactNode } from "react";

import { Navigate, Route, Routes, useLocation } from "react-router-dom";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { AlertTriangle, RefreshCw, Skull } from "lucide-react";

import { useThemeStore } from "./store/themeStore";
import { MainLayout } from "./layouts/MainLayout";

// =========================================================
// LAZY FEATURE IMPORTS
// =========================================================

const DashboardPage = lazy(() =>
  import("./features/dashboard/DashboardPage").then((module) => ({
    default: module.DashboardPage,
  })),
);

const CommsPage = lazy(() =>
  import("./features/comms/CommsPage").then((module) => ({
    default: module.CommsPage,
  })),
);

const GhostAIPage = lazy(() =>
  import("./features/ghost-ai/GhostAIPage").then((module) => ({
    default: module.GhostAIPage,
  })),
);

const IntelCenterPage = lazy(() =>
  import("./features/intel/IntelCenterPage").then((module) => ({
    default: module.IntelCenterPage,
  })),
);

const TrainingPage = lazy(() =>
  import("./features/training/TrainingPage").then((module) => ({
    default: module.TrainingPage,
  })),
);

const PlannerPage = lazy(() =>
  import("./features/planner/PlannerPage").then((module) => ({
    default: module.PlannerPage,
  })),
);

const MapsPage = lazy(() =>
  import("./features/maps/MapsPage").then((module) => ({
    default: module.MapsPage,
  })),
);

const NotesPage = lazy(() =>
  import("./features/notes/NotesPage").then((module) => ({
    default: module.NotesPage,
  })),
);

const TeamsPage = lazy(() =>
  import("./features/teams/TeamsPage").then((module) => ({
    default: module.TeamsPage,
  })),
);

const PlaceholderPage = lazy(() =>
  import("./pages/PlaceholderPage").then((module) => ({
    default: module.PlaceholderPage,
  })),
);

// =========================================================
// TACTICAL LOADING SCREEN
// =========================================================

function TacticalLoader() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative flex min-h-[300px] w-full flex-1 items-center justify-center overflow-hidden bg-[#070d10] px-4">
      {/* BACKGROUND GRID */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(52,211,153,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,0.3) 1px, transparent 1px)",
          backgroundSize: "35px 35px",
        }}
      />

      {/* RADAR CIRCLE */}
      <div className="absolute size-64 rounded-full border border-emerald-400/10 sm:size-80">
        <motion.div
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, rgba(52,211,153,0.12) 65deg, transparent 90deg)",
          }}
        />

        <div className="absolute inset-[20%] rounded-full border border-emerald-400/10" />
        <div className="absolute inset-[40%] rounded-full border border-emerald-400/10" />
      </div>

      {/* LOADER CONTENT */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  scale: [1, 1.08, 1],
                  opacity: [0.7, 1, 0.7],
                }
          }
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="mb-5 grid size-16 place-items-center rounded-xl border border-emerald-400/30 bg-emerald-400/[0.06] shadow-[0_0_35px_rgba(52,211,153,0.12)]"
        >
          <Skull size={34} className="text-emerald-400" />
        </motion.div>

        <h2 className="font-['Rajdhani'] text-xl font-bold tracking-[0.3em] text-white sm:text-2xl">
          GHOST <span className="text-emerald-400">OPS</span>
        </h2>

        <p className="mt-2 font-mono text-[9px] tracking-[0.25em] text-emerald-400/70">
          INITIALIZING OPERATION MODULE
        </p>

        {/* PROGRESS BAR */}
        <div className="mt-6 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ x: "-100%" }}
            animate={shouldReduceMotion ? { x: 0 } : { x: ["-100%", "200%"] }}
            transition={{
              duration: 1.5,
              repeat: shouldReduceMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
            className="h-full w-1/2 bg-emerald-400 shadow-[0_0_10px_#34d399]"
          />
        </div>

        <motion.p
          animate={shouldReduceMotion ? undefined : { opacity: [0.4, 1, 0.4] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          className="mt-3 font-mono text-[8px] tracking-[0.2em] text-slate-500"
        >
          LOADING TACTICAL INTERFACE...
        </motion.p>
      </div>
    </div>
  );
}

// =========================================================
// ERROR BOUNDARY
// =========================================================

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class TacticalErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("GHOST OPS MODULE ERROR:", error, info);
  }

  handleRetry = () => {
    this.setState({
      hasError: false,
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[400px] w-full flex-1 items-center justify-center bg-[#070d10] px-4">
          <div className="w-full max-w-md rounded-xl border border-red-400/20 bg-[#0b1418] p-6 text-center shadow-2xl">
            <div className="mx-auto mb-4 grid size-14 place-items-center rounded-full border border-red-400/20 bg-red-400/10">
              <AlertTriangle size={25} className="text-red-400" />
            </div>

            <h2 className="font-['Rajdhani'] text-xl font-bold tracking-widest text-white">
              MODULE INITIALIZATION FAILED
            </h2>

            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Unable to initialize this operation module. Check your connection
              and retry.
            </p>

            <button
              type="button"
              onClick={this.handleRetry}
              className="mt-6 inline-flex items-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-5 py-2.5 text-xs font-bold tracking-widest text-emerald-300 transition hover:bg-emerald-400/20"
            >
              <RefreshCw size={14} />
              RETRY MODULE
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// =========================================================
// TACTICAL PAGE TRANSITION
// =========================================================

function PageTransition({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className="route-stage relative block min-h-full w-full">
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className="route-stage relative block min-h-full w-full origin-center"
      initial={{
        opacity: 0,
        y: 16,
        scale: 0.99,
        filter: "blur(5px)",
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      transition={{
        duration: 0.42,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* TACTICAL SCAN EFFECT */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-0 z-50 h-px origin-left bg-gradient-to-r from-transparent via-emerald-300 to-transparent shadow-[0_0_12px_rgba(52,211,153,0.8)]"
        initial={{
          scaleX: 0,
          opacity: 0,
        }}
        animate={{
          scaleX: [0, 1, 1],
          opacity: [0, 0.9, 0],
        }}
        transition={{
          duration: 0.7,
          ease: "easeInOut",
        }}
      />

      {children}
    </motion.div>
  );
}

// =========================================================
// ROUTE CONTENT
// =========================================================

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <TacticalErrorBoundary>
      <AnimatePresence mode="wait">
        <Suspense fallback={<TacticalLoader />}>
          <Routes location={location} key={location.pathname}>
            <Route element={<MainLayout />}>
              {/* OPERATIONS DASHBOARD */}
              <Route
                path="/"
                element={
                  <PageTransition>
                    <DashboardPage />
                  </PageTransition>
                }
              />

              {/* COMMUNICATION CENTER */}
              <Route
                path="/comms"
                element={
                  <PageTransition>
                    <CommsPage />
                  </PageTransition>
                }
              />

              {/* GHOST AI ASSISTANT */}
              <Route
                path="/ghost-ai"
                element={
                  <PageTransition>
                    <GhostAIPage />
                  </PageTransition>
                }
              />

              {/* INTELLIGENCE CENTER */}
              <Route
                path="/intel"
                element={
                  <PageTransition>
                    <IntelCenterPage />
                  </PageTransition>
                }
              />

              {/* TRAINING CENTER */}
              <Route
                path="/training"
                element={
                  <PageTransition>
                    <TrainingPage />
                  </PageTransition>
                }
              />

              {/* MISSION PLANNER */}
              <Route
                path="/planner"
                element={
                  <PageTransition>
                    <PlannerPage />
                  </PageTransition>
                }
              />

              {/* MAPS CENTER */}
              <Route
                path="/maps"
                element={
                  <PageTransition>
                    <MapsPage />
                  </PageTransition>
                }
              />

              {/* NOTES CENTER */}
              <Route
                path="/notes"
                element={
                  <PageTransition>
                    <NotesPage />
                  </PageTransition>
                }
              />

              {/* TEAM COMMAND CENTER */}
              <Route
                path="/teams"
                element={
                  <PageTransition>
                    <TeamsPage />
                  </PageTransition>
                }
              />

              {/* OTHER MODULES */}
              <Route
                path="/:section"
                element={
                  <PageTransition>
                    <PlaceholderPage />
                  </PageTransition>
                }
              />

              {/* INVALID ROUTES */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </Suspense>
      </AnimatePresence>
    </TacticalErrorBoundary>
  );
}

// =========================================================
// APPLICATION ROOT
// =========================================================

export default function App() {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    const root = document.documentElement;

    root.dataset.theme = theme;
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");
    root.style.colorScheme = theme;
  }, [theme]);

  return (
    <div
      className={`min-h-dvh w-full ${
        theme === "dark"
          ? "bg-[#070d10] text-slate-100"
          : "bg-[#edf3ef] text-slate-900"
      }`}
    >
      <AnimatedRoutes />
    </div>
  );
}
