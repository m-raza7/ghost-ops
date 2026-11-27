import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

import {
  FileText,
  Folder,
  Music2,
  Play,
  Timer,
  ExternalLink,
  X,
  Pause,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

import { Panel } from "../../components/common/Panel";
import { toast } from "sonner";

const apps = [
  {
    label: "YouTube",
    sub: "VIDEO",
    icon: Play,
    color: "#ff3434",
    action: "external",
    url: "https://www.youtube.com",
  },
  {
    label: "Music",
    sub: "LOCAL",
    icon: Music2,
    color: "#36d987",
    action: "route",
    route: "/media",
  },
  {
    label: "Files",
    sub: "STORAGE",
    icon: Folder,
    color: "#e4b45d",
    action: "route",
    route: "/tools",
  },
  {
    label: "Notes",
    sub: "NOTES",
    icon: FileText,
    color: "#e4b45d",
    action: "route",
    route: "/notes",
  },
  {
    label: "Timer",
    sub: "TOOLS",
    icon: Timer,
    color: "#dce8e4",
    action: "timer",
  },
] as const;

export function QuickApps() {
  const navigate = useNavigate();

  const [timerOpen, setTimerOpen] = useState(false);
  const [seconds, setSeconds] = useState(60);
  const [running, setRunning] = useState(false);
  const initialSeconds = useRef(60);

  // TIMER
  useEffect(() => {
    if (!running) return;

    if (seconds <= 0) {
      setRunning(false);
      toast.success("Timer completed. Mission checkpoint reached.");
      return;
    }

    const interval = window.setInterval(() => {
      setSeconds((value) => Math.max(0, value - 1));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [running, seconds]);

  const handleAppClick = (app: (typeof apps)[number]) => {
    if (app.action === "external") {
      window.open(app.url, "_blank", "noopener,noreferrer");
      return;
    }

    if (app.action === "route") {
      navigate(app.route);
      return;
    }

    if (app.action === "timer") {
      setTimerOpen(true);
    }
  };

  const formatTime = (value: number) => {
    const minutes = Math.floor(value / 60);
    const remainingSeconds = value % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds,
    ).padStart(2, "0")}`;
  };

  const resetTimer = () => {
    setRunning(false);
    setSeconds(initialSeconds.current);
  };

  return (
    <>
      <Panel title="QUICK APPS">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {apps.map(({ label, sub, icon: Icon, color }, index) => (
            <motion.button
              key={label}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              whileHover={{ y: -4, scale: 1.025 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleAppClick(apps[index])}
              className="group relative flex min-h-[100px] flex-col items-center justify-center gap-2 overflow-hidden rounded-lg border border-white/[0.07] bg-white/[0.025] p-3 transition-colors hover:border-emerald-400/30 hover:bg-emerald-400/[0.06]"
            >
              <span
                className="absolute inset-x-4 top-0 h-px opacity-0 transition-opacity group-hover:opacity-100"
                style={{
                  background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
                }}
              />

              <motion.span
                whileHover={{ rotate: 8, scale: 1.15 }}
                className="grid size-10 place-items-center rounded-lg border border-white/[0.07] bg-black/20"
                style={{ color }}
              >
                <Icon size={22} />
              </motion.span>

              <strong className="font-['Rajdhani'] text-sm font-bold tracking-wider text-slate-200">
                {label}
              </strong>

              <small className="font-mono text-[8px] tracking-[1.5px] text-slate-500">
                {sub}
              </small>
            </motion.button>
          ))}
        </div>
      </Panel>

      {/* TIMER MODAL */}
      <AnimatePresence>
        {timerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setTimerOpen(false);
                setRunning(false);
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 20 }}
              className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-emerald-400/25 bg-[#091418] p-6 shadow-[0_0_60px_rgba(16,185,129,0.12)]"
            >
              <div className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />

              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Timer size={19} className="text-emerald-400" />

                  <h3 className="font-['Rajdhani'] text-lg font-bold tracking-[2px] text-white">
                    OPERATION TIMER
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setTimerOpen(false);
                    setRunning(false);
                  }}
                  aria-label="Close timer"
                  className="rounded-lg p-2 text-slate-500 hover:bg-white/5 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mb-6 flex flex-col items-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.03] py-7">
                <ShieldCheck size={25} className="mb-3 text-emerald-400" />

                <span className="font-mono text-5xl font-bold tabular-nums tracking-widest text-emerald-300">
                  {formatTime(seconds)}
                </span>

                <span className="mt-2 font-mono text-[9px] tracking-[2px] text-slate-500">
                  REMAINING TIME
                </span>
              </div>

              <div className="mb-5 flex gap-2">
                <button
                  type="button"
                  disabled={running || seconds === 0}
                  onClick={() => setRunning(true)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-400 py-3 text-sm font-bold text-[#06110c] transition-colors hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Play size={16} />
                  START
                </button>

                <button
                  type="button"
                  onClick={() => setRunning(false)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] py-3 text-sm font-bold text-slate-200 hover:bg-white/[0.08]"
                >
                  <Pause size={16} />
                  PAUSE
                </button>

                <button
                  type="button"
                  onClick={resetTimer}
                  className="grid size-11 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 hover:text-emerald-300"
                  aria-label="Reset timer"
                >
                  <RotateCcw size={16} />
                </button>
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.07] pt-4">
                <span className="font-mono text-[9px] tracking-widest text-slate-500">
                  STATUS
                </span>

                <span className="font-mono text-[9px] font-bold tracking-widest text-emerald-400">
                  {seconds === 0
                    ? "COMPLETED"
                    : running
                      ? "RUNNING"
                      : "STANDBY"}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
