import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Activity,
  Cpu,
  Crosshair,
  Radio,
  Shield,
  Skull,
  Wifi,
  Zap,
} from "lucide-react";

const bootMessages = [
  "INITIALIZING GHOST CORE",
  "ESTABLISHING SECURE CONNECTION",
  "LOADING TACTICAL INTERFACE",
  "SYNCHRONIZING SYSTEM MODULES",
  "PREPARING OPERATION ENVIRONMENT",
];

const systemModules = [
  { name: "GHOST CORE", icon: Cpu },
  { name: "COMMUNICATION", icon: Radio },
  { name: "TACTICAL SYSTEM", icon: Crosshair },
  { name: "SECURE NETWORK", icon: Shield },
];

export default function GhostBootScreen() {
  const [messageIndex, setMessageIndex] = useState(0);
  const [clock, setClock] = useState("00:00:00");

  useEffect(() => {
    const messageTimer = window.setInterval(() => {
      setMessageIndex((previous) => (previous + 1) % bootMessages.length);
    }, 2400);

    const updateClock = () => {
      setClock(
        new Date().toLocaleTimeString("en-GB", {
          hour12: false,
        }),
      );
    };

    updateClock();

    const clockTimer = window.setInterval(updateClock, 1000);

    return () => {
      window.clearInterval(messageTimer);
      window.clearInterval(clockTimer);
    };
  }, []);

  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="GHOST OPS initializing"
      className="fixed inset-0 z-[99999] flex h-[100dvh] w-screen items-center justify-center overflow-hidden bg-[#030909] text-white"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,110,79,.17),transparent_55%)]" />

      {/* GRID */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(16,185,129,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(16,185,129,.2) 1px,transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      {/* MOVING BACKGROUND GRID */}
      <motion.div
        className="absolute inset-0 opacity-[0.12]"
        animate={{ backgroundPosition: ["0px 0px", "90px 90px"] }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          backgroundImage:
            "linear-gradient(rgba(16,185,129,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(16,185,129,.3) 1px,transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      {/* VIGNETTE */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,.75)_100%)]" />

      {/* TOP BAR */}
      <div className="absolute left-0 right-0 top-0 flex items-center justify-between border-b border-emerald-400/10 px-5 py-4 sm:px-9">
        <div className="flex items-center gap-2">
          <div className="size-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_#10b981]" />
          <span className="font-mono text-[9px] tracking-[3px] text-emerald-400">
            GHOST OPERATIONS SYSTEM
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-[9px] tracking-widest text-slate-500">
          <Wifi size={12} className="text-emerald-500" />
          SECURE CHANNEL
        </div>
      </div>

      {/* LEFT INFORMATION */}
      <div className="absolute left-8 top-1/2 hidden -translate-y-1/2 space-y-7 lg:block">
        <div>
          <p className="mb-2 font-mono text-[8px] tracking-[3px] text-slate-600">
            SYSTEM STATUS
          </p>
          <p className="flex items-center gap-2 font-mono text-[10px] text-emerald-400">
            <Activity size={13} />
            INITIALIZING
          </p>
        </div>

        <div className="space-y-3">
          {systemModules.slice(0, 2).map((module) => {
            const Icon = module.icon;

            return (
              <div key={module.name} className="flex items-center gap-3">
                <Icon size={14} className="text-emerald-500/70" />
                <span className="font-mono text-[8px] tracking-wider text-slate-600">
                  {module.name}
                </span>
                <motion.span
                  className="size-1 rounded-full bg-emerald-400"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT INFORMATION */}
      <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 space-y-7 text-right lg:block">
        <div>
          <p className="mb-2 font-mono text-[8px] tracking-[3px] text-slate-600">
            OPERATION MODE
          </p>
          <p className="font-mono text-[10px] tracking-widest text-emerald-400">
            GHOST / TACTICAL
          </p>
        </div>

        <div className="space-y-3">
          {systemModules.slice(2).map((module) => {
            const Icon = module.icon;

            return (
              <div
                key={module.name}
                className="flex items-center justify-end gap-3"
              >
                <motion.span
                  className="size-1 rounded-full bg-emerald-400"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <span className="font-mono text-[8px] tracking-wider text-slate-600">
                  {module.name}
                </span>
                <Icon size={14} className="text-emerald-500/70" />
              </div>
            );
          })}
        </div>
      </div>

      {/* MAIN BOOT INTERFACE */}
      <div className="relative z-10 flex w-full max-w-xl flex-col items-center px-6">
        {/* RADAR OUTER AREA */}
        <div className="relative mb-8 flex size-64 items-center justify-center sm:size-80">
          {/* OUTER RINGS */}
          <motion.div
            className="absolute inset-0 rounded-full border border-emerald-500/10"
            animate={{ rotate: 360 }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          <motion.div
            className="absolute inset-4 rounded-full border border-dashed border-emerald-400/20"
            animate={{ rotate: -360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          <div className="absolute inset-10 rounded-full border border-emerald-400/10" />
          <div className="absolute inset-16 rounded-full border border-emerald-400/10" />

          {/* CROSSHAIR LINES */}
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-emerald-400/10" />
          <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-emerald-400/10" />

          {/* RADAR SWEEP */}
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{ rotate: 360 }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, transparent 275deg, rgba(16,185,129,.02) 310deg, rgba(16,185,129,.22) 350deg, rgba(16,185,129,.5) 360deg)",
              maskImage: "radial-gradient(circle, transparent 0%, black 100%)",
              WebkitMaskImage:
                "radial-gradient(circle, transparent 0%, black 100%)",
            }}
          />

          {/* RADAR BLIPS */}
          {[
            { top: "22%", left: "62%" },
            { top: "68%", left: "25%" },
            { top: "38%", left: "78%" },
          ].map((point, index) => (
            <motion.div
              key={index}
              className="absolute size-1.5 rounded-full bg-emerald-300 shadow-[0_0_12px_#10b981]"
              style={point}
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [0.7, 1.5, 0.7],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                delay: index * 0.6,
              }}
            />
          ))}

          {/* CENTER EMBLEM */}
          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              className="relative mb-5 grid size-16 place-items-center rounded-2xl border border-emerald-400/40 bg-emerald-400/[0.07] text-emerald-400 shadow-[0_0_35px_rgba(16,185,129,.15)] sm:size-20"
              animate={{
                boxShadow: [
                  "0 0 15px rgba(16,185,129,.08)",
                  "0 0 40px rgba(16,185,129,.3)",
                  "0 0 15px rgba(16,185,129,.08)",
                ],
                borderColor: [
                  "rgba(52,211,153,.25)",
                  "rgba(52,211,153,.8)",
                  "rgba(52,211,153,.25)",
                ],
              }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              <Skull size={35} strokeWidth={1.5} />

              <motion.div
                className="absolute -inset-2 rounded-2xl border border-emerald-400/20"
                animate={{ scale: [1, 1.2], opacity: [0.7, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </motion.div>

            <div className="flex items-center gap-2">
              <span className="text-xl font-black tracking-[7px] text-white sm:text-2xl">
                GHOST
              </span>
              <span className="text-xl font-black tracking-[5px] text-emerald-400 sm:text-2xl">
                OPS
              </span>
            </div>

            <p className="mt-2 font-mono text-[7px] tracking-[4px] text-emerald-500/80">
              ADVANCED OPERATIONS SYSTEM
            </p>
          </div>

          {/* RADAR ROTATION MARKER */}
          <motion.div
            className="absolute inset-0"
            animate={{ rotate: 360 }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-emerald-400 shadow-[0_0_12px_#10b981]" />
          </motion.div>
        </div>

        {/* INITIALIZATION MESSAGE */}
        <div className="mb-6 flex min-h-10 flex-col items-center text-center">
          <p className="mb-2 font-mono text-[8px] tracking-[4px] text-slate-500">
            SYSTEM INITIALIZATION
          </p>

          <AnimatePresence mode="wait">
            <motion.p
              key={messageIndex}
              initial={{ opacity: 0, y: 8, filter: "blur(5px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(5px)" }}
              transition={{ duration: 0.35 }}
              className="font-mono text-[10px] tracking-[2px] text-emerald-300 sm:text-xs"
            >
              {bootMessages[messageIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* INDETERMINATE PROGRESS BAR */}
        <div className="w-full max-w-xs">
          <div className="mb-2 flex items-center justify-between font-mono text-[8px] tracking-widest text-slate-600">
            <span>BOOT SEQUENCE</span>
            <span className="text-emerald-400">IN PROGRESS</span>
          </div>

          <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-emerald-400/10">
            <motion.div
              className="absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_#10b981]"
              animate={{ x: ["-100%", "400%"] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </div>
        </div>

        {/* BOTTOM STATUS */}
        <div className="mt-6 flex items-center gap-3 font-mono text-[7px] tracking-[2px] text-slate-600">
          <Zap size={11} className="text-emerald-500" />
          SECURE SYSTEM BOOT
          <span className="text-emerald-500/40">/</span>
          <span>PLEASE WAIT</span>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-emerald-400/10 px-5 py-4 sm:px-9">
        <div className="font-mono text-[8px] tracking-widest text-slate-600">
          GHOST OPS <span className="text-emerald-500">V 1.0</span>
        </div>

        <div className="flex items-center gap-2 font-mono text-[8px] tracking-widest text-slate-500">
          <span>{clock}</span>
          <span className="text-emerald-500">UTC+05:30</span>
        </div>
      </div>

      {/* SCAN LINE */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-emerald-400/[0.04] to-transparent"
        animate={{ y: ["-100%", "110vh"] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </main>
  );
}
