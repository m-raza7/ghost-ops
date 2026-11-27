import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import { AnimatePresence, motion } from "motion/react";

import {
  LockKeyhole,
  BrainCircuit,
  Radio,
  RadioTower,
  X,
  Volume2,
  Mic,
} from "lucide-react";

import { navigation } from "../../config/navigation";

// Include Teams as the ninth dock module.
const items = navigation.slice(0, 9).map((item, index) => ({
  label: item.label.toUpperCase(),
  to: item.path,
  icon: item.icon,
  code: String(index + 1).padStart(2, "0"),
}));

export function BottomDock() {
  const navigate = useNavigate();

  const [showRadio, setShowRadio] = useState(false);

  return (
    <footer className="relative z-50 h-[76px] w-full shrink-0 overflow-visible bg-[#050b0e]/90 text-slate-300">
      {/* =====================================================
          SVG TACTICAL DOCK SHAPE
      ====================================================== */}

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 76"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 size-full"
        fill="none"
      >
        <defs>
          <linearGradient id="dock-border" x1="0" y1="0" x2="1440" y2="0">
            <stop offset="0" stopColor="#263c3b" />
            <stop offset=".25" stopColor="#557a70" />
            <stop offset=".5" stopColor="#34d399" />
            <stop offset=".75" stopColor="#557a70" />
            <stop offset="1" stopColor="#263c3b" />
          </linearGradient>

          <linearGradient id="dock-surface" x1="0" y1="0" x2="0" y2="76">
            <stop offset="0" stopColor="#16221f" stopOpacity=".93" />
            <stop offset="1" stopColor="#07100f" stopOpacity=".96" />
          </linearGradient>
        </defs>

        {/* Main surface */}

        <path
          d="
            M 0 19
            L 260 19
            L 287 19
            L 309 7
            Q 318 1 330 1
            L 1110 1
            Q 1123 1 1134 12
            L 1157 25
            L 1440 25
            L 1440 76
            L 0 76
            Z
          "
          fill="url(#dock-surface)"
        />

        {/* Main upper outline */}

        <path
          d="
            M 0 19
            L 260 19
            L 287 19
            L 309 7
            Q 318 1 330 1
            L 1110 1
            Q 1123 1 1134 12
            L 1157 25
            L 1440 25
          "
          stroke="url(#dock-border)"
          strokeWidth="1"
        />

        {/* Left angular details */}

        <path
          d="M 0 19 L 34 19 L 56 43 L 0 43"
          stroke="#304b46"
          strokeWidth=".8"
        />

        <path
          d="M 260 19 L 287 43 L 260 76"
          stroke="#304b46"
          strokeWidth=".8"
        />

        {/* Right angular details */}

        <path
          d="M 1157 25 L 1190 54 L 1165 76"
          stroke="#304b46"
          strokeWidth=".8"
        />

        <path
          d="M 1385 25 L 1410 48 L 1440 48"
          stroke="#304b46"
          strokeWidth=".8"
        />

        {/* Bottom outline */}

        <path d="M 0 75.5 H 1440" stroke="#173b32" strokeWidth="1" />

        {/* Center highlight */}

        <path
          d="M 309 7 H 1110"
          stroke="#9ce7bc"
          strokeOpacity=".22"
          strokeWidth="1"
        />

        {/* Decorative accents */}

        <path
          d="M 174 19 H 218"
          stroke="#34d399"
          strokeWidth="1.5"
          strokeOpacity=".65"
        />

        <path
          d="M 1220 25 H 1260"
          stroke="#34d399"
          strokeWidth="1"
          strokeOpacity=".45"
        />
      </svg>

      {/* =====================================================
          TOP GLOW
      ====================================================== */}

      <motion.div
        animate={{ opacity: [0.2, 0.65, 0.2] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="pointer-events-none absolute left-0 right-0 top-0 z-[1] h-px bg-gradient-to-r from-transparent via-emerald-300/60 to-transparent"
      />

      {/* =====================================================
          LEFT COMMUNICATION STATUS
      ====================================================== */}

      <div className="absolute inset-y-0 left-0 z-10 hidden w-[18.05%] items-center gap-2 px-3 sm:px-4 lg:flex xl:px-5">
        <LockKeyhole size={14} className="shrink-0 text-slate-400" />

        <span className="font-mono text-[8px] text-slate-400 xl:text-[9px]">
          COMMS:
        </span>

        <span className="whitespace-nowrap font-mono text-[8px] font-bold text-emerald-400 xl:text-[9px]">
          SECURE (LOCAL)
        </span>
      </div>

      {/* =====================================================
          CENTER NAVIGATION
      ====================================================== */}

      <nav
        aria-label="Tactical navigation"
        className="absolute inset-y-0 left-[18.05%] right-[18.05%] z-10 flex items-center justify-center gap-0 overflow-x-auto px-1 sm:gap-1 md:px-2 xl:gap-2"
        style={{
          scrollbarWidth: "none",
        }}
      >
        {items.map(({ label, to, icon: Icon, code }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            title={label}
            aria-label={`Open ${label}`}
            className="group relative flex h-[66px] min-w-[48px] shrink-0 flex-col items-center justify-center gap-1 px-1 outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-emerald-400 sm:min-w-[58px] sm:px-2 md:min-w-[65px] xl:min-w-[70px] xl:px-3"
          >
            {({ isActive }) => (
              <>
                {/* Active background */}

                {isActive && (
                  <motion.div
                    layoutId="hud-dock-active"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 28,
                    }}
                    className="absolute inset-x-0 bottom-0 top-0 border-x border-t border-emerald-400/20 bg-emerald-400/[0.07]"
                    style={{
                      clipPath:
                        "polygon(8% 0, 92% 0, 100% 12%, 100% 100%, 0 100%, 0 12%)",
                    }}
                  />
                )}

                {/* Active light */}

                {isActive && (
                  <motion.span
                    layoutId="hud-dock-line"
                    className="absolute left-1 right-1 top-0 h-[2px] bg-emerald-400 shadow-[0_0_10px_#34d399]"
                  />
                )}

                {/* Navigation icon */}

                <motion.span
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`relative z-10 ${
                    isActive
                      ? "text-emerald-400"
                      : "text-slate-400 group-hover:text-emerald-300"
                  }`}
                >
                  <Icon size={19} strokeWidth={isActive ? 2 : 1.7} />
                </motion.span>

                {/* Navigation label */}

                <span
                  className={`relative z-10 whitespace-nowrap font-['Rajdhani'] text-[8px] font-bold tracking-wider sm:text-[9px] ${
                    isActive
                      ? "text-emerald-300"
                      : "text-slate-400 group-hover:text-white"
                  }`}
                >
                  {label}
                </span>

                {/* Module number */}

                <span className="absolute bottom-0.5 right-1 hidden font-mono text-[6px] text-slate-600 sm:block">
                  {code}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* =====================================================
          RIGHT RADIO CONTROLS
      ====================================================== */}

      <div className="absolute inset-y-0 right-0 z-20 flex w-[18.05%] min-w-[145px] items-center justify-end gap-1 px-2 sm:gap-2 sm:px-3 xl:gap-3 xl:px-4">
        {/* GHOST AI */}

        <motion.button
          type="button"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => navigate("/ghost-ai")}
          aria-label="Open Ghost AI"
          title="Open Ghost AI"
          className="relative grid size-8 shrink-0 place-items-center rounded-md border border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-400 transition hover:bg-emerald-400/15 sm:size-9"
        >
          <BrainCircuit size={18} />

          <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
        </motion.button>

        {/* RADIO */}

        <button
          type="button"
          onClick={() => setShowRadio((value) => !value)}
          aria-label="Toggle radio information"
          aria-expanded={showRadio}
          title="Radio system"
          className="grid size-8 shrink-0 place-items-center rounded-md border border-white/10 bg-white/[0.03] text-slate-400 transition hover:border-emerald-400/40 hover:text-emerald-300 sm:size-9"
        >
          <Radio size={18} />
        </button>

        {/* RADIO INFORMATION POPOVER */}

        <AnimatePresence>
          {showRadio && (
            <motion.div
              initial={{
                opacity: 0,
                y: 12,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 12,
                scale: 0.96,
              }}
              className="absolute bottom-[84px] right-2 z-50 w-[270px] rounded-xl border border-emerald-400/20 bg-[#091419] p-4 shadow-2xl shadow-black/60"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <RadioTower size={17} className="text-emerald-400" />

                  <span className="font-['Rajdhani'] font-bold tracking-wider text-white">
                    GHOST RADIO
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowRadio(false)}
                  aria-label="Close radio information"
                  className="rounded p-1 text-slate-500 hover:bg-white/10 hover:text-white"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-3">
                <div className="flex justify-between text-[10px]">
                  <span className="flex items-center gap-2 text-slate-400">
                    <Mic size={14} />
                    MICROPHONE
                  </span>

                  <span className="text-slate-500">STANDBY</span>
                </div>

                <div className="flex justify-between text-[10px]">
                  <span className="flex items-center gap-2 text-slate-400">
                    <Volume2 size={14} />
                    RADIO AUDIO
                  </span>

                  <span className="text-amber-400">NOT CONNECTED</span>
                </div>

                <p className="text-[9px] leading-relaxed text-slate-500">
                  Connect the local radio ambience controller to enable
                  continuous background communication.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* DECORATIVE RADIO WAVEFORM */}

        <div className="hidden h-9 min-w-0 flex-1 items-center justify-center gap-[2px] overflow-hidden border-l border-white/10 pl-2 sm:flex xl:pl-3">
          {Array.from({ length: 25 }).map((_, index) => (
            <motion.span
              key={index}
              animate={{
                scaleY: [
                  0.2 + (index % 3) * 0.1,
                  0.7 + (index % 5) * 0.12,
                  0.2 + (index % 3) * 0.1,
                ],
              }}
              transition={{
                duration: 0.7 + (index % 5) * 0.15,
                repeat: Infinity,
                delay: index * 0.025,
              }}
              className="h-7 w-[2px] shrink-0 origin-center rounded-full bg-emerald-400 shadow-[0_0_5px_rgba(52,211,153,0.35)]"
            />
          ))}
        </div>
      </div>
    </footer>
  );
}
