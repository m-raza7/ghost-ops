import { Component, Suspense, lazy, useEffect } from "react";
import type { ErrorInfo, ReactNode } from "react";

import { Navigate, Route, Routes, useLocation } from "react-router-dom";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { AlertTriangle, RefreshCw } from "lucide-react";

import { useThemeStore } from "./store/themeStore";
import { MainLayout } from "./layouts/MainLayout";

// FULL SCREEN LOADING COMPONENT
import GhostBootScreen from "./components/loading/GhostBootScreen";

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
    console.error("[GHOST OPS] MODULE INITIALIZATION ERROR:", error, info);
  }

  handleRetry = () => {
    this.setState({
      hasError: false,
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 z-[99999] flex min-h-dvh w-screen items-center justify-center overflow-y-auto bg-[#030909] px-4 py-8">
          {/* BACKGROUND */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(127,29,29,.15),transparent_65%)]" />

          <div
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(248,113,113,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(248,113,113,.3) 1px,transparent 1px)",
              backgroundSize: "35px 35px",
            }}
          />

          <div className="relative z-10 w-full max-w-md rounded-xl border border-red-400/20 bg-[#0b1418]/95 p-6 text-center shadow-[0_0_60px_rgba(239,68,68,.08)] backdrop-blur-xl sm:p-8">
            <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full border border-red-400/20 bg-red-400/10">
              <AlertTriangle size={27} className="text-red-400" />
            </div>

            <p className="mb-2 font-mono text-[9px] tracking-[4px] text-red-400">
              SYSTEM FAILURE
            </p>

            <h2 className="font-['Rajdhani'] text-xl font-bold tracking-[2px] text-white sm:text-2xl">
              MODULE INITIALIZATION FAILED
            </h2>

            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Unable to initialize this operation module. Check the application
              and retry the operation.
            </p>

            <button
              type="button"
              onClick={this.handleRetry}
              className="mt-7 inline-flex items-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-5 py-3 text-xs font-bold tracking-widest text-emerald-300 transition hover:border-emerald-300 hover:bg-emerald-400/20"
            >
              <RefreshCw size={14} />
              RETRY MODULE
            </button>

            <div className="mt-7 border-t border-white/[0.06] pt-4">
              <p className="font-mono text-[8px] tracking-[2px] text-slate-600">
                GHOST OPS / SYSTEM RECOVERY
              </p>
            </div>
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

function RouteTransition({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className="relative min-h-full w-full">{children}</div>;
  }

  return (
    <motion.div
      className="route-stage relative min-h-full w-full origin-center"
      initial={{
        opacity: 0,
        y: 14,
        scale: 0.99,
        filter: "blur(4px)",
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      exit={{
        opacity: 0,
        y: -8,
        scale: 0.995,
        filter: "blur(4px)",
      }}
      transition={{
        duration: 0.35,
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
      <Suspense fallback={<GhostBootScreen />}>
        <AnimatePresence mode="wait" initial={false}>
          <RouteTransition key={location.pathname}>
            <Routes location={location}>
              <Route element={<MainLayout />}>
                {/* OPERATIONS DASHBOARD */}
                <Route path="/" element={<DashboardPage />} />

                {/* COMMUNICATION CENTER */}
                <Route path="/comms" element={<CommsPage />} />

                {/* GHOST AI ASSISTANT */}
                <Route path="/ghost-ai" element={<GhostAIPage />} />

                {/* INTELLIGENCE CENTER */}
                <Route path="/intel" element={<IntelCenterPage />} />

                {/* TRAINING CENTER */}
                <Route path="/training" element={<TrainingPage />} />

                {/* MISSION PLANNER */}
                <Route path="/planner" element={<PlannerPage />} />

                {/* MAPS CENTER */}
                <Route path="/maps" element={<MapsPage />} />

                {/* NOTES CENTER */}
                <Route path="/notes" element={<NotesPage />} />

                {/* TEAM COMMAND CENTER */}
                <Route path="/teams" element={<TeamsPage />} />

                {/* OTHER MODULES */}
                <Route path="/:section" element={<PlaceholderPage />} />

                {/* INVALID ROUTES */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </RouteTransition>
        </AnimatePresence>
      </Suspense>
    </TacticalErrorBoundary>
  );
}

// =========================================================
// APPLICATION ROOT
// =========================================================

export default function App() {
  const theme = useThemeStore((state) => state.theme);

  // APPLY GLOBAL THEME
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
