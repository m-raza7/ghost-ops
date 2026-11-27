import { useEffect, useRef, useState } from "react";

import { AnimatePresence, motion } from "motion/react";

import {
  Activity,
  Maximize2,
  Mic,
  MicOff,
  Radio,
  Settings,
  Volume2,
  VolumeX,
  Waves,
} from "lucide-react";

export type CommunicationMode = "VOICE" | "TEXT" | "CHANNELS";

interface VoiceProtocolPanelProps {
  mode: CommunicationMode;
  onModeChange: (mode: CommunicationMode) => void;
  onTransmitChange: (active: boolean) => void;
  onMicrophoneChange?: (active: boolean) => void;
  onSpeakerChange?: (active: boolean) => void;
  transmitting: boolean;
}

const bars = Array.from({ length: 55 }, (_, index) => ({
  id: index,
  height: 8 + ((index * 17) % 35),
}));

export function VoiceProtocolPanel({
  mode,
  onModeChange,
  onTransmitChange,
  onMicrophoneChange,
  onSpeakerChange,
  transmitting,
}: VoiceProtocolPanelProps) {
  const [microphoneEnabled, setMicrophoneEnabled] = useState(false);
  const [speakerEnabled, setSpeakerEnabled] = useState(true);
  const [volume, setVolume] = useState(75);
  const [micError, setMicError] = useState("");
  const [showSettings, setShowSettings] = useState(false);

  const streamRef = useRef<MediaStream | null>(null);

  const stopMicrophone = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setMicrophoneEnabled(false);
    onMicrophoneChange?.(false);
  };

  const toggleMicrophone = async () => {
    if (microphoneEnabled) {
      stopMicrophone();
      setMicError("");
      return;
    }

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Microphone access requires HTTPS or localhost.");
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      streamRef.current = stream;
      setMicrophoneEnabled(true);
      setMicError("");
      onMicrophoneChange?.(true);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Microphone permission was not granted.";

      setMicError(message);
    }
  };

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const toggleTransmit = () => {
    if (!microphoneEnabled) {
      setMicError("Enable microphone access before transmitting.");
      return;
    }

    onTransmitChange(!transmitting);
  };

  const toggleSpeaker = () => {
    setSpeakerEnabled((current) => {
      onSpeakerChange?.(!current);
      return !current;
    });
  };

  return (
    <section className="relative min-w-0 overflow-hidden rounded-xl border border-emerald-400/30 bg-[#071317]/95 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
      <div className="absolute left-0 right-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-emerald-300/70 to-transparent" />

      {/* PANEL HEADER */}
      <header className="relative z-10 flex min-h-[48px] flex-wrap items-center justify-between gap-2 border-b border-emerald-400/15 bg-black/20 px-3 py-2 sm:px-4">
        <div className="flex items-center gap-2">
          <Radio size={17} className="text-emerald-400" />

          <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-slate-100">
            LIVE COMMUNICATION
          </h2>
        </div>

        <div className="flex items-center gap-1">
          {(["VOICE", "TEXT", "CHANNELS"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onModeChange(item)}
              className={`rounded-md border px-3 py-1.5 font-mono text-[8px] font-bold tracking-wider transition ${
                mode === item
                  ? "border-emerald-400 bg-emerald-400/15 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.12)]"
                  : "border-white/10 bg-black/20 text-slate-400 hover:border-emerald-400/30 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </header>

      <div className="relative p-3 sm:p-4">
        {/* RADAR / WAVEFORM */}
        <div className="relative flex min-h-[260px] flex-col items-center justify-center overflow-hidden rounded-lg border border-emerald-400/10 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.10),transparent_65%)] sm:min-h-[310px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(52,211,153,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,.3) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          {/* Radar rings */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[210px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-400/10 sm:w-[250px]">
            <div className="absolute inset-[12%] rounded-full border border-emerald-400/15" />
            <div className="absolute inset-[25%] rounded-full border border-emerald-400/20" />
            <div className="absolute inset-[38%] rounded-full border border-emerald-400/20" />

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, rgba(16,185,129,.2) 35deg, transparent 85deg)",
              }}
            />
          </div>

          {/* Waveform */}
          <div className="absolute inset-x-2 top-1/2 flex -translate-y-1/2 items-center justify-between gap-[2px] opacity-90 sm:inset-x-5">
            {bars.map((bar) => (
              <motion.span
                key={bar.id}
                animate={{
                  height: transmitting
                    ? [bar.height * 0.3, bar.height * 1.5, bar.height * 0.4]
                    : [bar.height * 0.35, bar.height, bar.height * 0.35],
                  opacity: transmitting ? [0.6, 1, 0.7] : [0.4, 0.8, 0.4],
                }}
                transition={{
                  duration: transmitting
                    ? 0.3 + (bar.id % 4) * 0.1
                    : 0.9 + (bar.id % 5) * 0.12,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: bar.id * 0.012,
                }}
                className="h-4 w-[2px] rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.55)] sm:w-[3px]"
              />
            ))}
          </div>

          {/* Central microphone */}
          <div className="relative z-10 flex flex-col items-center">
            <motion.button
              type="button"
              onClick={toggleTransmit}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              animate={{
                boxShadow: transmitting
                  ? [
                      "0 0 15px rgba(16,185,129,.35)",
                      "0 0 40px rgba(16,185,129,.7)",
                      "0 0 15px rgba(16,185,129,.35)",
                    ]
                  : "0 0 20px rgba(16,185,129,.18)",
              }}
              transition={{
                duration: 1.2,
                repeat: transmitting ? Infinity : 0,
              }}
              aria-label={transmitting ? "Stop transmitting" : "Push to talk"}
              className={`grid size-24 place-items-center rounded-full border-2 sm:size-32 ${
                transmitting
                  ? "border-emerald-300 bg-emerald-400/20 text-emerald-200"
                  : "border-emerald-400/60 bg-[#09231f]/90 text-emerald-400"
              }`}
            >
              <div className="grid size-[78%] place-items-center rounded-full border border-emerald-400/25">
                <Mic size={34} strokeWidth={1.8} />
              </div>
            </motion.button>

            <p className="mt-5 font-['Rajdhani'] text-sm font-bold tracking-[2px] text-white">
              {transmitting ? "TRANSMITTING" : "PUSH TO TALK"}
            </p>

            <p className="mt-1 font-mono text-[8px] tracking-[1.5px] text-slate-400">
              {microphoneEnabled ? "MICROPHONE READY" : "MICROPHONE STANDBY"}
            </p>
          </div>

          {/* Corner telemetry */}
          <div className="absolute left-3 top-3 flex items-center gap-1.5 font-mono text-[7px] tracking-widest text-emerald-500/70">
            <Activity size={10} />
            VOICE UPLINK
          </div>

          <div className="absolute right-3 top-3 font-mono text-[7px] tracking-widest text-slate-500">
            LOCAL TERMINAL
          </div>

          <div className="absolute bottom-3 left-3 font-mono text-[7px] text-slate-500">
            CH: SECURE
          </div>

          <div className="absolute bottom-3 right-3 font-mono text-[7px] text-slate-500">
            AES-256 UI
          </div>
        </div>

        {/* PUSH TO TALK INSTRUCTIONS */}
        <div className="py-3 text-center">
          <p className="font-['Rajdhani'] text-xs font-bold tracking-[2px] text-slate-200">
            {transmitting ? "VOICE TRANSMISSION ACTIVE" : "HOLD TO TRANSMIT"}
          </p>

          <p className="mt-1 font-mono text-[8px] tracking-[1.5px] text-slate-500">
            ENABLE MICROPHONE · SELECT CHANNEL · TRANSMIT
          </p>
        </div>

        {/* CONTROL BAR */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-y border-emerald-400/10 py-3">
          <button
            type="button"
            onClick={toggleMicrophone}
            title="Enable or disable microphone"
            className={`grid size-11 place-items-center rounded-full border transition ${
              microphoneEnabled
                ? "border-emerald-400 bg-emerald-400/15 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                : "border-white/15 bg-white/[0.03] text-slate-400 hover:border-emerald-400/40"
            }`}
          >
            {microphoneEnabled ? <Mic size={19} /> : <MicOff size={19} />}
          </button>

          <button
            type="button"
            onClick={toggleSpeaker}
            title="Toggle speaker"
            className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/[0.03] text-slate-400 transition hover:border-emerald-400/40 hover:text-emerald-300"
          >
            {speakerEnabled ? <Volume2 size={19} /> : <VolumeX size={19} />}
          </button>

          <div className="flex h-11 min-w-[120px] items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3">
            <Volume2 size={15} className="shrink-0 text-slate-500" />
            <input
              aria-label="Speaker volume"
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(event) => setVolume(Number(event.target.value))}
              className="h-1 w-full cursor-pointer accent-emerald-400"
            />
            <span className="w-7 text-right font-mono text-[8px] text-slate-400">
              {volume}%
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowSettings((value) => !value)}
            title="Voice settings"
            className={`grid size-11 place-items-center rounded-full border transition ${
              showSettings
                ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-300"
                : "border-white/15 bg-white/[0.03] text-slate-400 hover:border-emerald-400/40"
            }`}
          >
            <Settings size={18} />
          </button>
        </div>

        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-400/10 py-3">
                <span className="font-mono text-[9px] text-slate-400">
                  VOICE PROTOCOL
                </span>
                <span className="font-mono text-[9px] text-emerald-400">
                  LOCAL DEVICE INPUT
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* MIC ERROR */}
        {micError && (
          <p
            role="alert"
            className="mt-3 rounded-md border border-amber-400/20 bg-amber-400/[0.06] p-2 text-[10px] text-amber-300"
          >
            {micError}
          </p>
        )}

        {/* LIVE FEED FOOTER */}
        <div className="mt-3 flex items-center gap-3 rounded-lg border border-emerald-400/20 bg-black/30 px-3 py-2">
          <span className="flex shrink-0 items-center gap-1.5 font-mono text-[9px] font-bold tracking-wider text-red-400">
            <span className="size-1.5 animate-pulse rounded-full bg-red-500" />
            LIVE FEED
          </span>

          <div className="flex min-w-0 flex-1 items-center justify-center gap-[2px] overflow-hidden">
            {Array.from({ length: 38 }).map((_, index) => (
              <motion.span
                key={index}
                animate={{
                  height: [4, 8 + ((index * 7) % 12), 4],
                }}
                transition={{
                  duration: 0.45 + (index % 5) * 0.12,
                  repeat: Infinity,
                  delay: index * 0.02,
                }}
                className="w-[2px] shrink-0 rounded-full bg-emerald-400"
              />
            ))}
          </div>

          <span className="shrink-0 font-mono text-[8px] text-slate-500">
            LOCAL
          </span>

          <Maximize2 size={13} className="shrink-0 text-slate-500" />
        </div>
      </div>
    </section>
  );
}
