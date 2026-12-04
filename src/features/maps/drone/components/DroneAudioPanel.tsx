import { useState } from "react";

import {
  AudioLines,
  Radio,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Headphones,
  RadioTower,
  Signal,
  SignalHigh,
  ShieldCheck,
  Power,
  Activity,
} from "lucide-react";

import type { DroneAudioPanelProps } from "../../types/drone.types";

// =====================================================
// DRONE AUDIO PANEL
// =====================================================

export function DroneAudioPanel({
  enabled,
  microphoneEnabled,
  voiceLinkActive,
  onToggleAudio,
  onToggleMicrophone,
}: DroneAudioPanelProps) {
  const [speakerVolume, setSpeakerVolume] = useState(80);

  const [micSensitivity, setMicSensitivity] = useState(70);

  // ===================================================
  // COMMUNICATION STATUS
  // ===================================================

  const connectionStatus = !enabled
    ? "OFFLINE"
    : voiceLinkActive
      ? "CONNECTED"
      : "STANDBY";

  const statusColor = !enabled
    ? "text-red-400"
    : voiceLinkActive
      ? "text-emerald-400"
      : "text-amber-400";

  return (
    <section className="w-full min-w-0 rounded-xl border border-emerald-500/20 bg-[#06140f]/95 p-3">
      {/* =========================================
          HEADER
      ========================================= */}

      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="h-3.5 w-[3px] rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />

          <h3 className="text-[11px] font-bold tracking-[0.8px] text-emerald-50">
            AUDIO & COMMUNICATION
          </h3>
        </div>

        <AudioLines size={15} className="text-emerald-400" />
      </div>

      {/* =========================================
          COMMUNICATION STATUS
      ========================================= */}

      <div className="mb-3 flex items-center justify-between rounded-lg border border-emerald-500/15 bg-[#091c15] p-3">
        <div className="flex items-center gap-2">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10">
            <RadioTower size={17} className="text-emerald-400" />

            {enabled && voiceLinkActive && (
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 animate-pulse rounded-full border-2 border-[#091c15] bg-emerald-400" />
            )}
          </div>

          <div>
            <p className="text-[9px] font-bold tracking-wider text-emerald-100/50">
              GHOST VOICE LINK
            </p>

            <p
              className={`mt-1 text-[10px] font-bold tracking-wider ${statusColor}`}
            >
              {connectionStatus}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleAudio}
          aria-pressed={enabled}
          aria-label={enabled ? "Disable audio system" : "Enable audio system"}
          className={`
            flex h-9 w-9 items-center justify-center
            rounded-lg border transition-all duration-200
            ${
              enabled
                ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-400 hover:bg-emerald-400/20"
                : "border-red-400/30 bg-red-400/10 text-red-400 hover:bg-red-400/20"
            }
          `}
        >
          <Power size={16} />
        </button>
      </div>

      {/* =========================================
          MICROPHONE AND SPEAKER
      ========================================= */}

      <div className="mb-4 grid grid-cols-2 gap-2">
        {/* MICROPHONE */}

        <button
          type="button"
          disabled={!enabled}
          onClick={onToggleMicrophone}
          aria-pressed={microphoneEnabled}
          className={`
            flex min-w-0 flex-col items-center
            justify-center gap-2 rounded-xl border
            p-3 transition-all duration-200
            disabled:cursor-not-allowed disabled:opacity-40
            ${
              microphoneEnabled && enabled
                ? "border-emerald-400/60 bg-emerald-400/10 text-emerald-400"
                : "border-emerald-500/15 bg-[#091c15] text-emerald-100/60 hover:border-emerald-400/40"
            }
          `}
        >
          {microphoneEnabled ? <Mic size={21} /> : <MicOff size={21} />}

          <span className="text-[9px] font-bold tracking-wider">
            MICROPHONE
          </span>

          <span className="text-[8px] opacity-70">
            {microphoneEnabled ? "ACTIVE" : "MUTED"}
          </span>
        </button>

        {/* SPEAKER */}

        <button
          type="button"
          disabled={!enabled}
          onClick={() => {
            setSpeakerVolume(speakerVolume > 0 ? 0 : 80);
          }}
          aria-pressed={speakerVolume > 0}
          className={`
            flex min-w-0 flex-col items-center
            justify-center gap-2 rounded-xl border
            p-3 transition-all duration-200
            disabled:cursor-not-allowed disabled:opacity-40
            ${
              speakerVolume > 0 && enabled
                ? "border-emerald-400/60 bg-emerald-400/10 text-emerald-400"
                : "border-emerald-500/15 bg-[#091c15] text-emerald-100/60 hover:border-emerald-400/40"
            }
          `}
        >
          {speakerVolume > 0 ? <Volume2 size={21} /> : <VolumeX size={21} />}

          <span className="text-[9px] font-bold tracking-wider">SPEAKER</span>

          <span className="text-[8px] opacity-70">
            {speakerVolume > 0 ? "ACTIVE" : "MUTED"}
          </span>
        </button>
      </div>

      {/* =========================================
          AUDIO LEVELS
      ========================================= */}

      <div className="space-y-4">
        {/* SPEAKER VOLUME */}

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Volume2 size={12} className="text-emerald-400/70" />

              <span className="text-[9px] font-semibold tracking-wider text-emerald-100/60">
                SPEAKER VOLUME
              </span>
            </div>

            <span className="text-[10px] font-bold text-emerald-400">
              {speakerVolume}%
            </span>
          </div>

          <input
            type="range"
            min={0}
            max={100}
            value={speakerVolume}
            disabled={!enabled}
            onChange={(event) => setSpeakerVolume(Number(event.target.value))}
            aria-label="Speaker volume"
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-emerald-900 accent-emerald-400 disabled:cursor-not-allowed"
          />
        </div>

        {/* MICROPHONE SENSITIVITY */}

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Headphones size={12} className="text-emerald-400/70" />

              <span className="text-[9px] font-semibold tracking-wider text-emerald-100/60">
                MIC SENSITIVITY
              </span>
            </div>

            <span className="text-[10px] font-bold text-emerald-400">
              {micSensitivity}%
            </span>
          </div>

          <input
            type="range"
            min={0}
            max={100}
            value={micSensitivity}
            disabled={!enabled || !microphoneEnabled}
            onChange={(event) => setMicSensitivity(Number(event.target.value))}
            aria-label="Microphone sensitivity"
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-emerald-900 accent-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
          />
        </div>
      </div>

      {/* =========================================
          AUDIO MONITOR
      ========================================= */}

      <div className="mt-4 rounded-lg border border-emerald-500/15 bg-[#091c15] p-2.5">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity size={12} className="text-emerald-400" />

            <span className="text-[9px] font-bold tracking-wider text-emerald-100/70">
              AUDIO MONITOR
            </span>
          </div>

          <span className={`text-[8px] font-bold ${statusColor}`}>
            {enabled && microphoneEnabled ? "LISTENING" : "IDLE"}
          </span>
        </div>

        {/* DECORATIVE AUDIO WAVEFORM */}

        <div className="flex h-8 items-center justify-center gap-[3px] overflow-hidden">
          {Array.from({ length: 35 }).map((_, index) => {
            const heights = [
              20, 35, 55, 30, 75, 45, 25, 65, 90, 40, 55, 30, 70, 45, 85, 35,
              60, 25, 75, 50, 30, 90, 45, 65, 35, 55, 25, 70, 40, 85, 30, 60,
              45, 25, 55,
            ];

            return (
              <span
                key={index}
                className={`
                  w-[3px] rounded-full
                  transition-colors duration-200
                  ${
                    enabled && microphoneEnabled
                      ? "bg-emerald-400/80"
                      : "bg-emerald-500/20"
                  }
                `}
                style={{
                  height: `${heights[index]}%`,
                  opacity: enabled && microphoneEnabled ? 0.9 : 0.3,
                }}
              />
            );
          })}
        </div>

        <p className="mt-1 text-center text-[8px] tracking-wider text-emerald-100/35">
          {enabled && microphoneEnabled
            ? "MICROPHONE INPUT ENABLED"
            : "NO AUDIO INPUT"}
        </p>
      </div>

      {/* =========================================
          CONNECTION FOOTER
      ========================================= */}

      <div className="mt-3 flex items-center justify-between border-t border-emerald-500/15 pt-3">
        <div className="flex items-center gap-1.5">
          {enabled && voiceLinkActive ? (
            <SignalHigh size={12} className="text-emerald-400" />
          ) : (
            <Signal size={12} className="text-emerald-100/40" />
          )}

          <span className="text-[8px] font-semibold tracking-wider text-emerald-100/50">
            LINK STATUS
          </span>
        </div>

        <span className={`text-[8px] font-bold tracking-wider ${statusColor}`}>
          {connectionStatus}
        </span>
      </div>
    </section>
  );
}

export default DroneAudioPanel;
