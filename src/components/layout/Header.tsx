import { useEffect, useRef, useState } from "react";

import { AnimatePresence, motion } from "motion/react";

import {
  Menu,
  Skull,
  UserRound,
  Crosshair,
  Snowflake,
  CloudRain,
  Trees,
  Mountain,
  Monitor,
  ChevronDown,
  Check,
  Clock3,
  CalendarDays,
  Minus,
  Square,
  X,
  Radio,
  RadioTower,
  Minimize,
} from "lucide-react";

import { useEnvironmentStore } from "../../store/environmentStore";
import { environments } from "../../config/environments";
import { useLayoutStore } from "../../store/layoutStore";
import { useAudioStore } from "../../store/audioStore";

export function Header() {
  const [isFullscreen, setIsFullscreen] = useState(
    Boolean(document.fullscreenElement),
  );

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen error:", error);
    }
  };

  const activeEnvironment = useEnvironmentStore(
    (state) => state.activeEnvironment,
  );

  const setEnvironment = useEnvironmentStore((state) => state.setEnvironment);

  const toggleMobileSidebar = useLayoutStore(
    (state) => state.toggleMobileSidebar,
  );

  const interceptEnabled = useAudioStore((state) => state.interceptEnabled);

  const toggleIntercept = useAudioStore((state) => state.toggleIntercept);

  const currentEnvironment =
    environments.find((item) => item.id === activeEnvironment) ??
    environments[0];

  const [now, setNow] = useState(() => new Date());
  const [environmentMenuOpen, setEnvironmentMenuOpen] = useState(false);

  const environmentMenuRef = useRef<HTMLDivElement>(null);

  // LIVE CLOCK
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  // FULLSCREEN ESCAPE ALSO CLOSES ENVIRONMENT MENU
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        environmentMenuRef.current &&
        !environmentMenuRef.current.contains(event.target as Node)
      ) {
        setEnvironmentMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setEnvironmentMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // MOBILE NAVIGATION
  const handleMenuClick = () => {
    toggleMobileSidebar();
  };

  // TIME AND DATE
  const time = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const seconds = now.toLocaleTimeString("en-GB", {
    second: "2-digit",
    hour12: false,
  });

  const date = now
    .toLocaleDateString("en-GB", {
      weekday: "short",
      day: "2-digit",
      month: "short",
    })
    .toUpperCase();

  // ENVIRONMENT ICON
  const EnvironmentIcon =
    currentEnvironment.effect === "snow"
      ? Snowflake
      : currentEnvironment.effect === "sand"
        ? Mountain
        : currentEnvironment.effect === "rain"
          ? CloudRain
          : currentEnvironment.effect === "fog"
            ? Trees
            : Monitor;

  const handleEnvironmentChange = (id: string) => {
    setEnvironment(id);
    setEnvironmentMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative z-[100] flex h-[58px] w-full min-w-0 shrink-0 items-center overflow-visible border-b border-white/10 bg-[#070d12]/95 text-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.4)] backdrop-blur-xl md:h-[66px]"
    >
      {/* HEADER BACKGROUND TEXTURE */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(110deg, transparent 30%, rgba(71,110,130,0.12) 65%, transparent 100%), repeating-linear-gradient(90deg, transparent 0px, transparent 48px, rgba(255,255,255,0.015) 49px)",
        }}
      />

      {/* TOP SCANNING LIGHT */}
      <motion.div
        aria-hidden="true"
        animate={{ x: ["-100%", "500%"] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
        className="pointer-events-none absolute left-0 top-0 h-px w-1/4 bg-gradient-to-r from-transparent via-emerald-300 to-transparent shadow-[0_0_12px_#34d399]"
      />

      {/* MOBILE MENU - HIDDEN ON TABLET AND DESKTOP */}
      <div className="relative flex h-full shrink-0 items-center px-2 md:hidden">
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleMenuClick}
          aria-label="Toggle navigation"
          title="Toggle navigation"
          className="grid size-9 place-items-center rounded-md border border-white/10 bg-white/[0.025] text-slate-400 transition hover:border-emerald-400/30 hover:bg-emerald-400/[0.07] hover:text-emerald-300"
        >
          <Menu size={21} />
        </motion.button>
      </div>

      {/* BRAND */}
      <div className="relative flex h-full min-w-0 shrink items-center gap-2 border-r border-white/15 px-2 sm:gap-3 sm:px-3 md:flex-[0_1_205px] md:px-3 lg:flex-[0_1_225px] lg:px-4 xl:flex-[0_1_235px]">
        <motion.div
          whileHover={{ scale: 1.08, rotate: -4 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="relative grid size-9 shrink-0 place-items-center text-slate-200 sm:size-10 md:size-10"
        >
          <Skull size={32} strokeWidth={1.6} className="sm:hidden" />
          <Skull size={36} strokeWidth={1.6} className="hidden sm:block" />

          <motion.span
            animate={{
              opacity: [0.2, 0.7, 0.2],
              scale: [0.95, 1.08, 0.95],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="absolute inset-0 rounded-full border border-emerald-400/30"
          />
        </motion.div>

        <div className="min-w-0">
          <h1 className="whitespace-nowrap font-['Rajdhani'] text-lg font-extrabold leading-none tracking-[1.2px] text-white sm:text-2xl sm:tracking-[1.5px]">
            GHOST <span className="text-emerald-300">OPS</span>
          </h1>

          <p className="mt-1 hidden whitespace-nowrap text-[8px] font-semibold tracking-[1.5px] text-slate-400 sm:block lg:text-[10px]">
            TACTICAL ASSISTANT
          </p>
        </div>
      </div>

      {/* OPERATOR */}
      <div className="relative hidden h-full min-w-0 flex-[0_1_165px] items-center gap-2 border-r border-white/15 px-3 md:flex lg:flex-[0_1_175px] lg:px-4 xl:flex-[0_1_190px]">
        <UserRound size={23} className="shrink-0 text-slate-400" />

        <div className="min-w-0">
          <p className="text-[9px] tracking-[1px] text-slate-400">OPERATOR</p>

          <p className="mt-0.5 whitespace-nowrap font-['Rajdhani'] text-sm font-bold tracking-wider text-emerald-400">
            ALPHA-01
          </p>
        </div>

        <motion.span
          animate={{
            opacity: [1, 0.3, 1],
            boxShadow: [
              "0 0 4px #34d399",
              "0 0 12px #34d399",
              "0 0 4px #34d399",
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="size-1.5 shrink-0 rounded-full bg-emerald-400"
        />
      </div>

      {/* MISSION */}
      <div className="relative hidden h-full min-w-0 flex-[0_1_175px] items-center gap-2 border-r border-white/15 px-3 lg:flex xl:flex-[0_1_205px] xl:px-4">
        <Crosshair size={22} className="shrink-0 text-slate-400" />

        <div className="min-w-0">
          <p className="text-[9px] tracking-[1px] text-slate-400">MISSION</p>

          <p className="mt-0.5 truncate font-['Rajdhani'] text-sm font-bold tracking-wider text-slate-200">
            TRAINING_MODE
          </p>
        </div>
      </div>

      {/* ENVIRONMENT */}
      <div
        ref={environmentMenuRef}
        className="relative hidden h-full min-w-0 flex-[0_1_190px] items-center border-r border-white/15 px-2 xl:flex 2xl:flex-[0_1_230px]"
      >
        <button
          type="button"
          onClick={() => setEnvironmentMenuOpen((open) => !open)}
          aria-expanded={environmentMenuOpen}
          aria-haspopup="true"
          aria-label="Change environment"
          className="flex h-full w-full min-w-0 items-center gap-2 px-2 text-left transition-colors hover:bg-white/[0.04]"
        >
          <EnvironmentIcon size={24} className="shrink-0 text-slate-400" />

          <div className="min-w-0 flex-1">
            <p className="text-[9px] tracking-[1px] text-slate-400">
              ENVIRONMENT
            </p>

            <p className="mt-0.5 truncate font-['Rajdhani'] text-sm font-bold tracking-wide text-slate-200">
              {currentEnvironment.name.toUpperCase()}
            </p>
          </div>

          <motion.span
            animate={{
              rotate: environmentMenuOpen ? 180 : 0,
            }}
            transition={{ duration: 0.2 }}
            className="shrink-0"
          >
            <ChevronDown size={14} className="text-slate-500" />
          </motion.span>
        </button>

        {/* ENVIRONMENT DROPDOWN */}
        <AnimatePresence>
          {environmentMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="absolute left-2 top-[62px] z-[150] w-[280px] overflow-hidden rounded-lg border border-emerald-400/25 bg-[#0a1419] p-2 shadow-2xl shadow-black/70"
            >
              <div className="border-b border-white/10 px-3 pb-3 pt-2">
                <p className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-white">
                  SELECT OPERATION ENVIRONMENT
                </p>

                <p className="mt-1 text-[9px] text-slate-500">
                  Change tactical terrain and atmosphere
                </p>
              </div>

              <div className="mt-2 space-y-1">
                {environments.map((environment) => {
                  const selected = environment.id === activeEnvironment;

                  return (
                    <button
                      key={environment.id}
                      type="button"
                      onClick={() => handleEnvironmentChange(environment.id)}
                      className={`flex w-full items-center justify-between gap-3 rounded-md border px-3 py-3 text-left transition-all ${
                        selected
                          ? "border-emerald-400/30 bg-emerald-400/[0.09]"
                          : "border-transparent hover:border-white/10 hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-200">
                          {environment.name}
                        </p>

                        <p className="mt-1 truncate text-[9px] text-slate-500">
                          {environment.description}
                        </p>
                      </div>

                      {selected && (
                        <Check
                          size={16}
                          className="shrink-0 text-emerald-400"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* FLEXIBLE SPACER */}
      <div className="min-w-1 flex-1" />

      {/* GHOST RADIO MASTER SWITCH */}
      <motion.button
        type="button"
        onClick={toggleIntercept}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.95 }}
        aria-pressed={interceptEnabled}
        aria-label={
          interceptEnabled
            ? "Turn intercepted radio off"
            : "Turn intercepted radio on"
        }
        title={
          interceptEnabled
            ? "Disable incoming transmissions"
            : "Enable incoming transmissions"
        }
        className={`group relative mr-1 flex shrink-0 items-center gap-2 overflow-hidden rounded-md border px-2 py-1.5 transition-all duration-300 sm:mr-2 sm:px-2.5 lg:gap-2.5 ${
          interceptEnabled
            ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-300 shadow-[0_0_18px_rgba(52,211,153,0.12)]"
            : "border-white/10 bg-white/[0.025] text-slate-500 hover:border-emerald-400/30 hover:text-emerald-300"
        }`}
      >
        {interceptEnabled && (
          <motion.span
            aria-hidden="true"
            initial={{ x: "-100%" }}
            animate={{ x: "200%" }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/[0.08] to-transparent"
          />
        )}

        <span className="relative flex size-5 shrink-0 items-center justify-center">
          {interceptEnabled ? (
            <RadioTower size={17} className="animate-pulse text-emerald-300" />
          ) : (
            <Radio size={17} />
          )}
        </span>

        <span className="relative hidden text-left lg:block">
          <span className="block whitespace-nowrap text-[9px] font-bold tracking-[0.14em]">
            {interceptEnabled ? "RADIO ON" : "RADIO OFF"}
          </span>

          <span
            className={`mt-0.5 block whitespace-nowrap text-[7px] tracking-wider ${
              interceptEnabled ? "text-emerald-400/70" : "text-slate-600"
            }`}
          >
            {interceptEnabled ? "INTERCEPT ACTIVE" : "MONITOR STANDBY"}
          </span>
        </span>

        <span
          className={`relative size-1.5 shrink-0 rounded-full transition-colors ${
            interceptEnabled
              ? "animate-pulse bg-emerald-400 shadow-[0_0_8px_#34d399]"
              : "bg-slate-600"
          }`}
        />
      </motion.button>

      {/* DIGITAL CLOCK */}
      <div className="hidden shrink-0 flex-col items-center justify-center px-2 sm:flex lg:px-3 xl:px-4">
        <div className="flex items-center gap-1.5 lg:gap-2">
          <Clock3 size={13} className="text-emerald-400" />

          <span className="font-mono text-lg font-bold tracking-[1px] text-slate-100 lg:text-xl">
            {time}
          </span>

          <span className="self-end pb-1 font-mono text-[8px] text-slate-500">
            {seconds}
          </span>
        </div>

        <div className="mt-0.5 flex items-center gap-1.5">
          <CalendarDays size={9} className="text-slate-500" />

          <span className="font-mono text-[8px] tracking-widest text-slate-500">
            {date}
          </span>
        </div>
      </div>

      {/* WINDOW STYLE CONTROLS */}
      <div className="relative flex h-full shrink-0 items-center border-l border-white/10 px-0.5 sm:px-1">
        <button
          type="button"
          onClick={toggleFullscreen}
          title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
          aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          className="grid size-8 shrink-0 place-items-center text-slate-400 transition-all duration-300 hover:bg-emerald-400/10 hover:text-emerald-300 sm:size-9"
        >
          {isFullscreen ? <Minimize size={16} /> : <Square size={15} />}
        </button>

        <button
          type="button"
          title="Close is available in desktop packaging"
          aria-label="Close window (desktop app only)"
          disabled
          className="grid size-7 shrink-0 place-items-center text-slate-400 opacity-40 sm:size-8 lg:size-9"
        >
          <X size={17} />
        </button>
      </div>
    </motion.header>
  );
}
