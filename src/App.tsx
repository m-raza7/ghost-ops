import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { useThemeStore } from "./store/themeStore";
import { MainLayout } from "./layouts/MainLayout";

// FEATURE PAGES
import { DashboardPage } from "./features/dashboard/DashboardPage";
import { CommsPage } from "./features/comms/CommsPage";
import { GhostAIPage } from "./features/ghost-ai/GhostAIPage";
import { IntelCenterPage } from "./features/intel/IntelCenterPage";
import { TrainingPage } from "./features/training/TrainingPage";
import { PlannerPage } from "./features/planner/PlannerPage";
import { MapsPage } from "./features/maps/MapsPage";
import { NotesPage } from "./features/notes/NotesPage";
import { TeamsPage } from "./features/teams/TeamsPage";

// FALLBACK PAGE
import { PlaceholderPage } from "./pages/PlaceholderPage";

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
    <Routes location={location}>
      <Route element={<MainLayout />}>
        {/* OPERATIONS DASHBOARD */}
        <Route
          path="/"
          element={
            <PageTransition key={location.pathname}>
              <DashboardPage />
            </PageTransition>
          }
        />

        {/* COMMUNICATION CENTER */}
        <Route
          path="/comms"
          element={
            <PageTransition key={location.pathname}>
              <CommsPage />
            </PageTransition>
          }
        />

        {/* GHOST AI ASSISTANT */}
        <Route
          path="/ghost-ai"
          element={
            <PageTransition key={location.pathname}>
              <GhostAIPage />
            </PageTransition>
          }
        />

        {/* INTELLIGENCE CENTER */}
        <Route
          path="/intel"
          element={
            <PageTransition key={location.pathname}>
              <IntelCenterPage />
            </PageTransition>
          }
        />

        {/* TRAINING CENTER */}
        <Route
          path="/training"
          element={
            <PageTransition key={location.pathname}>
              <TrainingPage />
            </PageTransition>
          }
        />

        {/* MISSION PLANNER */}
        <Route
          path="/planner"
          element={
            <PageTransition key={location.pathname}>
              <PlannerPage />
            </PageTransition>
          }
        />

        {/* MAPS CENTER */}
        <Route
          path="/maps"
          element={
            <PageTransition key={location.pathname}>
              <MapsPage />
            </PageTransition>
          }
        />

        {/* NOTES CENTER */}
        <Route
          path="/notes"
          element={
            <PageTransition key={location.pathname}>
              <NotesPage />
            </PageTransition>
          }
        />

        {/* TEAM COMMAND CENTER */}
        <Route
          path="/teams"
          element={
            <PageTransition key={location.pathname}>
              <TeamsPage />
            </PageTransition>
          }
        />

        {/* OTHER MODULES */}
        <Route
          path="/:section"
          element={
            <PageTransition key={location.pathname}>
              <PlaceholderPage />
            </PageTransition>
          }
        />

        {/* INVALID ROUTES */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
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
