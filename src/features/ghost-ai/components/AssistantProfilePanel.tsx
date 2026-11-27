import { useEffect, useRef, useState } from "react";

import { AnimatePresence, motion } from "motion/react";

import {
  AudioLines,
  Bot,
  Mic,
  MicOff,
  Settings,
  Shield,
  Sparkles,
  Target,
  Volume2,
} from "lucide-react";

export type AssistantMode = "VOICE" | "TEXT";

interface AssistantProfilePanelProps {
  mode: AssistantMode;
  onModeChange: (mode: AssistantMode) => void;
  listening: boolean;
  onListeningChange: (active: boolean) => void;
}

const waveform = Array.from({ length: 47 }, (_, index) => ({
  id: index,
  height: 8 + ((index * 17) % 34),
}));

export function AssistantProfilePanel({
  mode,
  onModeChange,
  listening,
  onListeningChange,
}: AssistantProfilePanelProps) {
  const [microphoneReady, setMicrophoneReady] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [autoExecute, setAutoExecute] = useState(false);
  const [micError, setMicError] = useState("");
  const streamRef = useRef<MediaStream | null>(null);

  const enableMicrophone = async () => {
    if (microphoneReady) {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      setMicrophoneReady(false);
      onListeningChange(false);
      return;
    }

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Microphone requires HTTPS or localhost.");
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      streamRef.current = stream;
      setMicrophoneReady(true);
      setMicError("");
    } catch (error) {
      setMicError(
        error instanceof Error ? error.message : "Unable to access microphone.",
      );
    }
  };

  const toggleListening = () => {
    if (!microphoneReady) {
      setMicError("Enable microphone access first.");
      return;
    }

    onListeningChange(!listening);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.code === "Space" &&
        !event.repeat &&
        !["INPUT", "TEXTAREA", "BUTTON"].includes(
          (event.target as HTMLElement)?.tagName,
        )
      ) {
        event.preventDefault();

        if (microphoneReady) {
          onListeningChange(true);
        }
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.code === "Space") {
        onListeningChange(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [microphoneReady, onListeningChange]);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  return (
    <section className="relative min-w-0 overflow-hidden rounded-xl border border-emerald-400/35 bg-[#041316]/95 shadow-[0_15px_50px_rgba(0,0,0,.45)]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,.13),transparent_65%)]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(52,211,153,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,.35) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="relative flex min-h-[440px] flex-col items-center justify-between p-3 sm:min-h-[500px] sm:p-4">
        {/* GHOST RADAR */}
        <div className="relative flex min-h-[285px] w-full flex-1 flex-col items-center justify-center overflow-hidden">
          <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[230px] -translate-x-1/2 -translate-y-1/2 sm:w-[285px]">
            {[100, 78, 58, 38].map((size, index) => (
              <motion.div
                key={size}
                animate={{
                  rotate: index % 2 === 0 ? 360 : -360,
                }}
                transition={{
                  duration: 20 + index * 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute rounded-full border border-emerald-400/20"
                style={{
                  inset: `${(100 - size) / 2}%`,
                  borderStyle: index === 1 ? "dashed" : "solid",
                }}
              />
            ))}

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[9%] rounded-full"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent, rgba(16,185,129,.35), transparent 80deg)",
              }}
            />

            <motion.div
              animate={{
                opacity: [0.4, 1, 0.4],
                scale: [0.98, 1.03, 0.98],
              }}
              transition={{ duration: 2.4, repeat: Infinity }}
              className="absolute inset-[17%] rounded-full border-2 border-emerald-400/70 shadow-[0_0_25px_rgba(16,185,129,.35),inset_0_0_25px_rgba(16,185,129,.12)]"
            />

            <div className="absolute inset-[25%] grid place-items-center rounded-full border border-emerald-300/30 bg-[#061d1d]/95 shadow-[0_0_45px_rgba(16,185,129,.2)]">
              <div className="flex flex-col items-center">
                <motion.div
                  animate={{
                    y: [0, -3, 0],
                    filter: [
                      "drop-shadow(0 0 5px rgba(16,185,129,.4))",
                      "drop-shadow(0 0 15px rgba(16,185,129,.8))",
                      "drop-shadow(0 0 5px rgba(16,185,129,.4))",
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Bot
                    size={68}
                    strokeWidth={1.2}
                    className="text-emerald-300 sm:size-[82px]"
                  />
                </motion.div>

                <span className="mt-1 font-['Rajdhani'] text-2xl font-bold tracking-[2px] text-white">
                  GHOST
                </span>

                <span className="font-mono text-[8px] tracking-[2px] text-emerald-400">
                  AI ASSISTANT
                </span>
              </div>
            </div>

            {[0, 1, 2, 3].map((point) => (
              <motion.span
                key={point}
                animate={{ opacity: [0.2, 1, 0.2], scale: [0.7, 1.3, 0.7] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  delay: point * 0.45,
                }}
                className="absolute size-2 rounded-full bg-emerald-300 shadow-[0_0_10px_#34d399]"
                style={{
                  top: point < 2 ? "5%" : "93%",
                  left: point % 2 === 0 ? "49%" : "49%",
                }}
              />
            ))}
          </div>

          {/* LEFT AND RIGHT WAVEFORMS */}
          <div className="pointer-events-none absolute inset-x-2 top-1/2 flex -translate-y-1/2 items-center justify-between gap-[2px] sm:inset-x-4">
            {waveform.map((bar) => (
              <motion.span
                key={bar.id}
                animate={{
                  height: listening
                    ? [bar.height * 0.3, bar.height * 1.5, bar.height * 0.3]
                    : [bar.height * 0.25, bar.height, bar.height * 0.25],
                }}
                transition={{
                  duration: listening ? 0.3 : 0.9 + (bar.id % 5) * 0.1,
                  repeat: Infinity,
                  delay: bar.id * 0.015,
                }}
                className="h-4 w-[2px] rounded-full bg-emerald-400/80 shadow-[0_0_7px_rgba(16,185,129,.45)]"
              />
            ))}
          </div>

          <div className="absolute left-2 top-2 flex items-center gap-1.5 font-mono text-[7px] tracking-widest text-emerald-500/70">
            <Target size={10} />
            NEURAL INTERFACE
          </div>
          <div className="absolute right-2 top-2 font-mono text-[7px] tracking-widest text-slate-500">
            LOCAL AGENT
          </div>
        </div>

        {/* VOICE / TEXT SWITCH */}
        <div className="flex w-full items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onModeChange("VOICE")}
            className={`flex items-center gap-2 rounded-lg border px-4 py-2 font-mono text-[9px] font-bold tracking-widest transition ${
              mode === "VOICE"
                ? "border-emerald-400 bg-emerald-400/15 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,.15)]"
                : "border-white/10 text-slate-400 hover:border-emerald-400/40"
            }`}
          >
            <Mic size={13} />
            VOICE
          </button>

          <button
            type="button"
            onClick={() => onModeChange("TEXT")}
            className={`flex items-center gap-2 rounded-lg border px-4 py-2 font-mono text-[9px] font-bold tracking-widest transition ${
              mode === "TEXT"
                ? "border-emerald-400 bg-emerald-400/15 text-emerald-300"
                : "border-white/10 text-slate-400 hover:border-emerald-400/40"
            }`}
          >
            <AudioLines size={13} />
            TEXT
          </button>
        </div>

        {/* MAIN MIC CONTROL */}
        <div className="flex w-full flex-col items-center py-3">
          <div className="relative">
            <motion.div
              animate={{
                scale: listening ? [1, 1.22, 1] : [1, 1.08, 1],
                opacity: listening ? [0.3, 0.7, 0.3] : [0.15, 0.3, 0.15],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute -inset-3 rounded-full border border-emerald-400"
            />

            <motion.button
              type="button"
              onClick={toggleListening}
              whileTap={{ scale: 0.92 }}
              aria-label={listening ? "Stop listening" : "Start listening"}
              className={`relative grid size-[76px] place-items-center rounded-full border-2 transition sm:size-[88px] ${
                listening
                  ? "border-emerald-200 bg-emerald-400/25 text-emerald-200 shadow-[0_0_35px_rgba(16,185,129,.55)]"
                  : "border-emerald-400/70 bg-[#06221e] text-emerald-400 shadow-[0_0_25px_rgba(16,185,129,.2)]"
              }`}
            >
              {listening ? <AudioLines size={30} /> : <Mic size={31} />}
            </motion.button>
          </div>

          <p className="mt-3 font-mono text-[10px] font-bold tracking-[2px] text-emerald-400">
            {listening ? "LISTENING..." : "STANDBY"}
          </p>

          <p className="mt-1 text-[10px] text-slate-400">
            Press{" "}
            <kbd className="rounded border border-emerald-400/50 bg-emerald-400/10 px-2 py-1 font-mono text-[9px] text-emerald-300">
              SPACE
            </kbd>{" "}
            or click to talk
          </p>

          {micError && (
            <p
              role="alert"
              className="mt-2 max-w-full text-center text-[9px] text-amber-300"
            >
              {micError}
            </p>
          )}
        </div>

        {/* SETTINGS TILES */}
        <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4">
          <SettingTile
            icon={<Target size={18} />}
            label="WAKE WORD"
            value="Ghost"
          />

          <SettingTile
            icon={<Mic size={18} />}
            label="VOICE MODE"
            value={microphoneReady ? "Active" : "Standby"}
            active={microphoneReady}
            onClick={enableMicrophone}
          />

          <SettingTile
            icon={<Sparkles size={18} />}
            label="AUTO EXECUTE"
            value={autoExecute ? "On" : "Off"}
            active={autoExecute}
            onClick={() => setAutoExecute((value) => !value)}
          />

          <SettingTile
            icon={<Settings size={18} />}
            label="SETTINGS"
            value="Configure"
            onClick={() => setSettingsOpen((value) => !value)}
          />
        </div>

        <AnimatePresence>
          {settingsOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="w-full overflow-hidden"
            >
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-400/20 bg-black/25 p-3">
                <span className="flex items-center gap-2 text-[9px] text-slate-300">
                  <Shield size={13} className="text-emerald-400" />
                  AUTO EXECUTE COMMANDS
                </span>

                <button
                  type="button"
                  onClick={() => setAutoExecute((value) => !value)}
                  className={`rounded-md border px-3 py-1 font-mono text-[8px] ${
                    autoExecute
                      ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-300"
                      : "border-white/10 text-slate-400"
                  }`}
                >
                  {autoExecute ? "ENABLED" : "DISABLED"}
                </button>

                <span className="flex items-center gap-1 text-[8px] text-slate-500">
                  <Volume2 size={11} />
                  Voice output requires TTS connection
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function SettingTile({
  icon,
  label,
  value,
  active = false,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-[66px] min-w-0 flex-col items-center justify-center gap-1 rounded-lg border px-1 py-2 transition ${
        active
          ? "border-emerald-400/40 bg-emerald-400/[0.08] text-emerald-300"
          : "border-emerald-400/15 bg-black/20 text-slate-400 hover:border-emerald-400/35 hover:text-emerald-300"
      }`}
    >
      {icon}
      <span className="text-center font-mono text-[7px] tracking-wider">
        {label}
      </span>
      <span className="font-['Rajdhani'] text-[10px] font-bold text-emerald-300">
        {value}
      </span>
    </button>
  );
}
