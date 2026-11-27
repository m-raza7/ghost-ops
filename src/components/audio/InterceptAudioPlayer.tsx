import { useCallback, useEffect, useRef, useState } from "react";

import { AnimatePresence, motion } from "motion/react";

import {
  AudioLines,
  Pause,
  Play,
  Radio,
  RadioTower,
  Shuffle,
  SkipForward,
  Square,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

import { useAudioStore } from "../../store/audioStore";

type Transmission = {
  id: number;
  callsign: string;
  voice: "MALE" | "FEMALE";
  title: string;
  file: string;
};

const TRANSMISSIONS: Transmission[] = [
  {
    id: 1,
    callsign: "ECHO ACTUAL",
    voice: "MALE",
    title: "Signal verification",
    file: "/audio/intercepts/intercept-01.mp3",
  },
  {
    id: 2,
    callsign: "RAVEN",
    voice: "FEMALE",
    title: "Perimeter observation",
    file: "/audio/intercepts/intercept-02.mp3",
  },
  {
    id: 3,
    callsign: "COMMAND RELAY",
    voice: "MALE",
    title: "Communication discipline",
    file: "/audio/intercepts/intercept-03.mp3",
  },
  {
    id: 4,
    callsign: "RAVEN CONTROL",
    voice: "FEMALE",
    title: "Signal interference",
    file: "/audio/intercepts/intercept-04.mp3",
  },
];

const STATIC_FILE = "/audio/intercepts/radio-static.mp3";
const STATIC_GAP_MS = 2500;

type PlaybackStatus = "idle" | "playing" | "static" | "error";

function shuffleQueue(items: Transmission[]) {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

export function InterceptAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const gapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const queueRef = useRef<Transmission[]>([]);
  const currentIndexRef = useRef(0);

  const isPlayingRef = useRef(false);
  const isStaticRef = useRef(false);
  const shuffleRef = useRef(true);

  const volumeRef = useRef(35);
  const mutedRef = useRef(false);

  const onEndedRef = useRef<() => void>(() => {});
  const onErrorRef = useRef<() => void>(() => {});

  const interceptEnabled = useAudioStore((state) => state.interceptEnabled);

  const setInterceptEnabled = useAudioStore(
    (state) => state.setInterceptEnabled,
  );

  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<PlaybackStatus>("idle");
  const [current, setCurrent] = useState<Transmission | null>(null);

  const [volume, setVolume] = useState(35);
  const [muted, setMuted] = useState(false);
  const [shuffle, setShuffle] = useState(true);

  const [completed, setCompleted] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");

  const clearGapTimer = useCallback(() => {
    if (gapTimerRef.current !== null) {
      clearTimeout(gapTimerRef.current);
      gapTimerRef.current = null;
    }
  }, []);

  const getVolume = useCallback((isStatic = false) => {
    if (mutedRef.current) return 0;

    const level = volumeRef.current / 100;

    return isStatic ? Math.min(level, 0.28) : level;
  }, []);

  const createQueue = useCallback((random = true) => {
    queueRef.current = random
      ? shuffleQueue(TRANSMISSIONS)
      : [...TRANSMISSIONS];

    currentIndexRef.current = 0;
  }, []);

  const playCurrent = useCallback(async () => {
    const audio = audioRef.current;

    if (!audio || !isPlayingRef.current) return;

    const item = queueRef.current[currentIndexRef.current];

    if (!item) {
      createQueue(shuffleRef.current);
      return;
    }

    clearGapTimer();

    isStaticRef.current = false;
    audio.loop = false;

    setCurrent(item);
    setStatus("playing");
    setErrorMessage("");

    audio.pause();
    audio.src = item.file;
    audio.volume = getVolume(false);
    audio.currentTime = 0;

    try {
      await audio.play();
    } catch {
      // Ignore errors caused by turning the radio off during playback.
      if (!isPlayingRef.current) return;

      setInterceptEnabled(false);
      setStatus("error");
      setErrorMessage(
        `Unable to play ${item.file}. Check that the audio file exists.`,
      );
    }
  }, [clearGapTimer, createQueue, getVolume, setInterceptEnabled]);

  const playStaticGap = useCallback(() => {
    const audio = audioRef.current;

    if (!audio || !isPlayingRef.current) return;

    clearGapTimer();

    isStaticRef.current = true;
    setStatus("static");

    audio.pause();
    audio.src = STATIC_FILE;
    audio.currentTime = 0;
    audio.volume = getVolume(true);
    audio.loop = true;

    // Play static for 2.5 seconds between transmissions.
    gapTimerRef.current = setTimeout(() => {
      gapTimerRef.current = null;

      if (!isPlayingRef.current) return;

      audio.loop = false;
      audio.pause();

      isStaticRef.current = false;

      const lastIndex = queueRef.current.length - 1;

      if (currentIndexRef.current >= lastIndex) {
        // Create a fresh random order for the next cycle.
        createQueue(shuffleRef.current);
      } else {
        currentIndexRef.current += 1;
      }

      void playCurrent();
    }, STATIC_GAP_MS);

    audio.play().catch(() => {
      // Static is optional. The timer still advances the queue.
    });
  }, [clearGapTimer, createQueue, getVolume, playCurrent]);

  const handleEnded = useCallback(() => {
    if (!isPlayingRef.current || isStaticRef.current) return;

    setCompleted((value) => value + 1);
    playStaticGap();
  }, [playStaticGap]);

  const handleError = useCallback(() => {
    if (!isPlayingRef.current || isStaticRef.current) return;

    const audio = audioRef.current;
    const failedFile = audio?.src.split("/").pop() ?? "unknown file";

    isPlayingRef.current = false;

    clearGapTimer();

    setInterceptEnabled(false);
    setStatus("error");

    setErrorMessage(`Could not load ${failedFile}. Check your audio folder.`);
  }, [clearGapTimer, setInterceptEnabled]);

  // Keep event handlers current without recreating the audio element.
  onEndedRef.current = handleEnded;
  onErrorRef.current = handleError;

  // Create and maintain one audio element for the lifetime of this component.
  useEffect(() => {
    const audio = new Audio();

    audio.preload = "auto";
    audioRef.current = audio;

    const onEnded = () => onEndedRef.current();
    const onError = () => onErrorRef.current();

    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);

    return () => {
      isPlayingRef.current = false;

      clearTimeout(gapTimerRef.current ?? undefined);
      gapTimerRef.current = null;

      audio.pause();
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);

      audioRef.current = null;
    };
  }, []);

  // Header radio switch controls the entire audio subsystem.
  useEffect(() => {
    if (interceptEnabled) {
      clearGapTimer();

      createQueue(shuffleRef.current);

      isPlayingRef.current = true;
      isStaticRef.current = false;

      void playCurrent();

      return;
    }

    // RADIO OFF: stop all playback immediately.
    isPlayingRef.current = false;

    clearGapTimer();

    const audio = audioRef.current;

    if (audio) {
      audio.pause();
      audio.loop = false;
      audio.currentTime = 0;
    }

    isStaticRef.current = false;

    setCurrent(null);
    setStatus("idle");
    setErrorMessage("");
  }, [interceptEnabled, clearGapTimer, createQueue, playCurrent]);

  // Update volume without restarting the current recording.
  useEffect(() => {
    volumeRef.current = volume;
    mutedRef.current = muted;

    if (audioRef.current) {
      audioRef.current.volume = getVolume(isStaticRef.current);
    }
  }, [volume, muted, getVolume]);

  const stopPlayback = useCallback(() => {
    setInterceptEnabled(false);
  }, [setInterceptEnabled]);

  const pausePlayback = useCallback(() => {
    // The global radio switch also controls playback.
    setInterceptEnabled(false);
  }, [setInterceptEnabled]);

  const startPlayback = useCallback(() => {
    setInterceptEnabled(true);
  }, [setInterceptEnabled]);

  const skipTransmission = useCallback(() => {
    if (!isPlayingRef.current || queueRef.current.length === 0) return;

    clearGapTimer();

    const audio = audioRef.current;

    if (audio) {
      audio.pause();
      audio.loop = false;
    }

    isStaticRef.current = false;

    const lastIndex = queueRef.current.length - 1;

    if (currentIndexRef.current >= lastIndex) {
      createQueue(shuffleRef.current);
    } else {
      currentIndexRef.current += 1;
    }

    void playCurrent();
  }, [clearGapTimer, createQueue, playCurrent]);

  const toggleShuffle = useCallback(() => {
    const next = !shuffleRef.current;

    shuffleRef.current = next;
    setShuffle(next);

    if (!isPlayingRef.current) {
      createQueue(next);
      return;
    }

    const remaining = queueRef.current.filter(
      (item) => item.id !== current?.id,
    );

    queueRef.current = [
      ...(current ? [current] : []),
      ...(next
        ? shuffleQueue(remaining)
        : [...remaining].sort((a, b) => a.id - b.id)),
    ];

    currentIndexRef.current = 0;
  }, [createQueue, current]);

  const isActive = status === "playing" || status === "static";

  return (
    <>
      <div className="fixed bottom-[88px] right-4 z-[80] sm:bottom-[94px] sm:right-6">
        <AnimatePresence>
          {isOpen && (
            <motion.section
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              className="mb-3 w-[min(350px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-emerald-400/20 bg-[#08110f]/95 text-slate-100 shadow-[0_20px_70px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            >
              {/* PLAYER HEADER */}
              <div className="flex items-center justify-between border-b border-white/10 bg-emerald-400/[0.04] px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-400/10">
                    <RadioTower size={16} className="text-emerald-300" />

                    {isActive && (
                      <span className="absolute -right-1 -top-1 h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    )}
                  </div>

                  <div>
                    <p className="text-[11px] font-bold tracking-[0.2em] text-emerald-300">
                      GHOST // INTERCEPT
                    </p>

                    <p className="text-[9px] tracking-[0.16em] text-slate-500">
                      CINEMATIC RADIO MONITOR
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close radio monitor"
                  className="rounded-md p-1.5 text-slate-500 transition hover:bg-white/10 hover:text-white"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-4 p-4">
                {/* FREQUENCY DISPLAY */}
                <div className="rounded-lg border border-white/[0.07] bg-black/30 p-3">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[9px] font-semibold tracking-[0.18em] text-slate-500">
                      INCOMING FREQUENCY
                    </span>

                    <span className="font-mono text-[9px] text-emerald-400">
                      CH-07 / 148.650
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300">
                      {status === "static" ? (
                        <AudioLines size={20} className="animate-pulse" />
                      ) : (
                        <Radio size={20} />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold tracking-wider">
                        {status === "static"
                          ? "SIGNAL INTERFERENCE"
                          : (current?.callsign ?? "NO ACTIVE TRANSMISSION")}
                      </p>

                      <p className="mt-1 truncate text-[10px] text-slate-500">
                        {status === "static"
                          ? "Re-establishing incoming signal..."
                          : (current?.title ?? "Monitoring standby")}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 text-[9px] font-bold tracking-widest ${
                        isActive ? "text-emerald-400" : "text-slate-600"
                      }`}
                    >
                      {status === "static"
                        ? "STATIC"
                        : status === "playing"
                          ? "LIVE"
                          : status === "error"
                            ? "ERROR"
                            : "STANDBY"}
                    </span>
                  </div>

                  {/* ANIMATED SIGNAL WAVEFORM */}
                  <div className="mt-3 flex h-8 items-center gap-[3px] overflow-hidden">
                    {Array.from({ length: 44 }).map((_, index) => (
                      <motion.span
                        key={index}
                        className="min-w-[2px] flex-1 rounded-full bg-emerald-400/70"
                        animate={
                          isActive
                            ? {
                                height: [
                                  `${15 + ((index * 17) % 65)}%`,
                                  `${20 + ((index * 29) % 80)}%`,
                                  `${12 + ((index * 13) % 60)}%`,
                                ],
                                opacity: [0.35, 0.9, 0.45],
                              }
                            : {
                                height: "12%",
                                opacity: 0.25,
                              }
                        }
                        transition={{
                          duration: 0.65 + (index % 5) * 0.12,
                          repeat: isActive ? Infinity : 0,
                          ease: "easeInOut",
                          delay: index * 0.012,
                        }}
                      />
                    ))}
                  </div>
                </div>

                {current && (
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-slate-500">
                      VOICE:{" "}
                      <span className="text-slate-300">{current.voice}</span>
                    </span>

                    <span className="font-mono text-slate-500">
                      INTERCEPT {String(current.id).padStart(2, "0")} /{" "}
                      {String(TRANSMISSIONS.length).padStart(2, "0")}
                    </span>
                  </div>
                )}

                {errorMessage && (
                  <p className="rounded-md border border-red-400/20 bg-red-400/5 p-2 text-[10px] leading-relaxed text-red-300">
                    {errorMessage}
                  </p>
                )}

                {/* PLAYBACK CONTROLS */}
                <div className="flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={toggleShuffle}
                    aria-label="Toggle shuffle"
                    title="Toggle shuffle"
                    className={`rounded-lg border p-2.5 transition ${
                      shuffle
                        ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-300"
                        : "border-white/10 text-slate-500 hover:text-white"
                    }`}
                  >
                    <Shuffle size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={stopPlayback}
                    aria-label="Stop transmissions"
                    title="Stop"
                    className="rounded-lg border border-white/10 p-2.5 text-slate-400 transition hover:border-red-400/30 hover:text-red-300"
                  >
                    <Square size={14} />
                  </button>

                  <button
                    type="button"
                    onClick={isActive ? pausePlayback : startPlayback}
                    aria-label={isActive ? "Turn radio off" : "Turn radio on"}
                    className="flex h-11 w-14 items-center justify-center rounded-lg border border-emerald-300/30 bg-emerald-400 text-[#06100c] shadow-[0_0_24px_rgba(52,211,153,0.16)] transition hover:bg-emerald-300"
                  >
                    {isActive ? <Pause size={18} /> : <Play size={18} />}
                  </button>

                  <button
                    type="button"
                    onClick={skipTransmission}
                    disabled={!isActive}
                    aria-label="Skip transmission"
                    title="Skip"
                    className="rounded-lg border border-white/10 p-2.5 text-slate-400 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <SkipForward size={15} />
                  </button>
                </div>

                {/* VOLUME CONTROL */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[10px] tracking-wider text-slate-400">
                      {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                      AUDIO LEVEL
                    </span>

                    <span className="font-mono text-[10px] text-emerald-300">
                      {muted ? 0 : volume}%
                    </span>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(event) => setVolume(Number(event.target.value))}
                    aria-label="Radio volume"
                    className="h-1.5 w-full cursor-pointer accent-emerald-400"
                  />

                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setMuted((value) => !value)}
                      className="text-[9px] font-semibold tracking-widest text-slate-500 transition hover:text-emerald-300"
                    >
                      {muted ? "UNMUTE AUDIO" : "MUTE AUDIO"}
                    </button>

                    <span className="font-mono text-[9px] text-slate-600">
                      {completed} TRANSMISSIONS RECEIVED
                    </span>
                  </div>
                </div>

                {/* TRANSMISSION QUEUE */}
                <div className="border-t border-white/[0.07] pt-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[9px] font-bold tracking-[0.17em] text-slate-500">
                      SIGNAL QUEUE
                    </span>

                    <span className="text-[9px] text-emerald-400">
                      {shuffle ? "RANDOM ORDER" : "SEQUENTIAL"}
                    </span>
                  </div>

                  <div className="space-y-1">
                    {TRANSMISSIONS.map((item) => {
                      const isCurrent = current?.id === item.id;

                      return (
                        <div
                          key={item.id}
                          className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${
                            isCurrent ? "bg-emerald-400/[0.08]" : "opacity-60"
                          }`}
                        >
                          <span className="font-mono text-[9px] text-slate-600">
                            {String(item.id).padStart(2, "0")}
                          </span>

                          <span className="min-w-0 flex-1 truncate text-[10px] text-slate-300">
                            {item.callsign}
                          </span>

                          <span className="text-[8px] tracking-wider text-slate-600">
                            {item.voice}
                          </span>

                          {isCurrent && (
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2">
                <span className="text-[8px] tracking-[0.18em] text-slate-600">
                  GHOST OPS // AUDIO SUBSYSTEM
                </span>

                <span className="text-[8px] text-emerald-500/70">
                  LOCAL PLAYBACK
                </span>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* FLOATING RADIO MONITOR BUTTON */}
        <motion.button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Open intercepted radio monitor"
          className="ml-auto flex items-center gap-2 rounded-lg border border-emerald-400/25 bg-[#09130f]/95 px-3 py-2.5 text-emerald-300 shadow-lg shadow-black/30 backdrop-blur-xl transition hover:border-emerald-400/50"
        >
          <span className="relative flex h-2 w-2">
            {isActive && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            )}

            <span
              className={`relative inline-flex h-2 w-2 rounded-full ${
                isActive ? "bg-emerald-400" : "bg-slate-600"
              }`}
            />
          </span>

          <RadioTower size={15} />

          <span className="text-[9px] font-bold tracking-[0.16em]">
            {isActive ? "INTERCEPT LIVE" : "RADIO MONITOR"}
          </span>
        </motion.button>
      </div>
    </>
  );
}
