import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

import { motion } from "motion/react";

import {
  CheckCircle2,
  Mic,
  MicOff,
  MoreHorizontal,
  Send,
  ShieldCheck,
  Skull,
  Volume2,
  VolumeX,
  Wifi,
  WifiOff,
  Loader2,
} from "lucide-react";

import {
  executeGhostCommand,
  getGhostStatus,
  sendGhostMessage,
} from "../../services/ghostApi";

import { createGhostVoice } from "../../services/ghostVoice";

import type {
  VoiceStatus,
  VoiceRecordingResult,
} from "../../services/ghostVoice";

// ---------------------------------------------
// TYPES
// ---------------------------------------------

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  time: string;
  action?: string;
}

interface GhostChatPanelProps {
  onSendCommand?: (command: string) => Promise<string | void> | string | void;
}

type CommunicationState = "idle" | "listening" | "processing" | "responding";

// ---------------------------------------------
// HELPERS
// ---------------------------------------------

function getTime() {
  return new Date().toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function createMessage(
  role: ChatMessage["role"],
  text: string,
  action?: string,
): ChatMessage {
  return {
    id: crypto.randomUUID(),
    role,
    text,
    time: getTime(),
    action,
  };
}

// ---------------------------------------------
// COMPONENT
// ---------------------------------------------

export function GhostChatPanel({ onSendCommand }: GhostChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    createMessage(
      "assistant",
      "Ghost system online, sir. How can I assist you?",
      "LOCAL ASSISTANT READY",
    ),
  ]);

  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [backendOnline, setBackendOnline] = useState(false);

  const [voiceStatus, setVoiceStatus] = useState<VoiceStatus>("idle");

  const [communicationState, setCommunicationState] =
    useState<CommunicationState>("idle");

  const [voiceError, setVoiceError] = useState("");
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const voiceRef = useRef<ReturnType<typeof createGhostVoice> | null>(null);
  const processingVoiceRef = useRef(false);

  // -------------------------------------------
  // BACKEND CONNECTION
  // -------------------------------------------

  useEffect(() => {
    let active = true;

    const checkBackend = async () => {
      try {
        const result = await getGhostStatus();

        if (active) {
          setBackendOnline(result.status === "ONLINE");
        }
      } catch {
        if (active) {
          setBackendOnline(false);
        }
      }
    };

    void checkBackend();

    const interval = window.setInterval(checkBackend, 10000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  // -------------------------------------------
  // AUTO SCROLL
  // -------------------------------------------

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, sending, voiceStatus]);

  // -------------------------------------------
  // SPEAK GHOST RESPONSE
  // -------------------------------------------

  const speakResponse = useCallback(
    (text: string) => {
      if (!voiceEnabled || !("speechSynthesis" in window)) {
        return;
      }

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);

      utterance.lang = "en-US";
      utterance.rate = 0.95;
      utterance.pitch = 0.85;
      utterance.volume = 1;

      window.speechSynthesis.speak(utterance);
    },
    [voiceEnabled],
  );

  // -------------------------------------------
  // COMMUNICATE WITH GHOST
  // -------------------------------------------

  const communicateWithGhost = async (
    command: string,
  ): Promise<{ text: string; action: string }> => {
    // Optional existing parent callback
    if (onSendCommand) {
      const customResponse = await onSendCommand(command);

      if (typeof customResponse === "string" && customResponse.trim()) {
        return {
          text: customResponse,
          action: "CUSTOM INTERFACE RESPONSE",
        };
      }
    }

    // Check desktop commands first
    const commandResult = await executeGhostCommand(command);

    if (commandResult.success && commandResult.message) {
      return {
        text: commandResult.message,
        action: "COMMAND RESPONSE",
      };
    }

    // Unknown command: send to local Ollama
    const chatResult = await sendGhostMessage(command);

    // FIX: GhostChatResponse does not contain a "message" property.
    // Use a fallback instead of accessing chatResult.message.
    if (!chatResult.success) {
      throw new Error("GHOST could not process the message.");
    }

    return {
      text: chatResult.response || "I couldn't generate a response, sir.",
      action: "LOCAL AI RESPONSE",
    };
  };

  // -------------------------------------------
  // ADD ASSISTANT RESPONSE
  // -------------------------------------------

  const addAssistantResponse = useCallback(
    (text: string, action: string) => {
      setMessages((previous) => [
        ...previous,
        createMessage("assistant", text, action),
      ]);

      speakResponse(text);
    },
    [speakResponse],
  );

  // -------------------------------------------
  // SEND TEXT MESSAGE
  // -------------------------------------------

  const sendMessage = async (event?: FormEvent) => {
    event?.preventDefault();

    const command = input.trim();

    if (!command || sending || !backendOnline) {
      return;
    }

    setMessages((previous) => [...previous, createMessage("user", command)]);

    setInput("");
    setSending(true);
    setCommunicationState("processing");

    try {
      const result = await communicateWithGhost(command);

      addAssistantResponse(result.text, result.action);
    } catch (error) {
      console.error("[GHOST API ERROR]", error);

      const errorMessage =
        error instanceof Error ? error.message : "Unknown backend error.";

      setMessages((previous) => [
        ...previous,
        createMessage(
          "assistant",
          `Unable to complete your request, sir. ${errorMessage}`,
          "SYSTEM ERROR",
        ),
      ]);
    } finally {
      setSending(false);
      setCommunicationState("idle");
      inputRef.current?.focus();
    }
  };

  // -------------------------------------------
  // PROCESS RECORDED VOICE
  // -------------------------------------------

  const processVoiceRecording = useCallback(
    async (recording: VoiceRecordingResult) => {
      if (processingVoiceRef.current) {
        return;
      }

      processingVoiceRef.current = true;

      setSending(true);
      setCommunicationState("processing");
      setVoiceError("");

      try {
        const voice = voiceRef.current;

        if (!voice) {
          throw new Error("GHOST voice service is unavailable.");
        }

        // Convert recorded audio into text
        const result = await voice.transcribeAudio(recording);

        const transcript = result.transcript.trim();

        if (!transcript) {
          throw new Error("No speech detected. Please try speaking again.");
        }

        // Display recognized speech
        setMessages((previous) => [
          ...previous,
          createMessage("user", transcript, "VOICE INPUT"),
        ]);

        // Send transcript to the command engine / Ollama
        setCommunicationState("processing");

        const ghostResponse = await communicateWithGhost(transcript);

        setCommunicationState("responding");

        addAssistantResponse(ghostResponse.text, ghostResponse.action);
      } catch (error) {
        console.error("[GHOST VOICE ERROR]", error);

        const errorMessage =
          error instanceof Error ? error.message : "Voice processing failed.";

        setVoiceError(errorMessage);

        setMessages((previous) => [
          ...previous,
          createMessage(
            "assistant",
            `Voice communication failed, sir. ${errorMessage}`,
            "VOICE SYSTEM ERROR",
          ),
        ]);
      } finally {
        processingVoiceRef.current = false;

        setSending(false);
        setCommunicationState("idle");
        setVoiceStatus("idle");
      }
    },
    [addAssistantResponse, onSendCommand],
  );

  // -------------------------------------------
  // INITIALIZE VOICE SERVICE
  // -------------------------------------------

  useEffect(() => {
    const voice = createGhostVoice({
      maxDuration: 15000,

      onStatusChange: (status) => {
        setVoiceStatus(status);

        if (status === "listening") {
          setCommunicationState("listening");
          setVoiceError("");
        }

        if (status === "processing") {
          setCommunicationState("processing");
        }

        if (status === "idle") {
          setCommunicationState((previous) =>
            previous === "listening" ? "idle" : previous,
          );
        }
      },

      onError: (message) => {
        setVoiceError(message);
        setCommunicationState("idle");
      },

      // Automatically processes recordings when stopped,
      // including recordings stopped by the 15-second limit.
      onRecordingComplete: (recording) => {
        void processVoiceRecording(recording);
      },
    });

    voiceRef.current = voice;

    return () => {
      voice.dispose();
      voiceRef.current = null;

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [processVoiceRecording]);

  // -------------------------------------------
  // MICROPHONE BUTTON
  // -------------------------------------------

  const toggleMicrophone = async () => {
    const voice = voiceRef.current;

    if (!voice) {
      setVoiceError("Voice service is not initialized.");
      return;
    }

    if (!backendOnline) {
      setVoiceError("GHOST backend is offline.");
      return;
    }

    if (sending || processingVoiceRef.current) {
      return;
    }

    setVoiceError("");

    // Stop current recording
    if (voice.isRecording()) {
      try {
        await voice.stopRecording();
      } catch (error) {
        console.error("[GHOST RECORDING ERROR]", error);

        setVoiceError(
          error instanceof Error ? error.message : "Unable to stop recording.",
        );

        setVoiceStatus("idle");
        setCommunicationState("idle");
      }

      return;
    }

    // Start a new recording
    try {
      await voice.startRecording();
    } catch (error) {
      console.error("[GHOST MICROPHONE ERROR]", error);

      setVoiceError(
        error instanceof Error ? error.message : "Unable to access microphone.",
      );

      setVoiceStatus("error");
      setCommunicationState("idle");
    }
  };

  // -------------------------------------------
  // VOICE STATUS LABEL
  // -------------------------------------------

  const getVoiceLabel = () => {
    if (voiceStatus === "requesting") {
      return "REQUESTING MICROPHONE...";
    }

    if (voiceStatus === "listening") {
      return "LISTENING... SPEAK NOW";
    }

    if (voiceStatus === "processing" || communicationState === "processing") {
      return "ANALYZING VOICE...";
    }

    if (communicationState === "responding") {
      return "GHOST RESPONDING...";
    }

    if (voiceStatus === "error") {
      return "MICROPHONE ERROR";
    }

    return "MICROPHONE READY";
  };

  const isListening = voiceStatus === "listening";

  const isVoiceBusy =
    voiceStatus === "requesting" ||
    voiceStatus === "processing" ||
    communicationState === "processing" ||
    communicationState === "responding";

  // -------------------------------------------
  // UI
  // -------------------------------------------

  return (
    <section className="flex min-h-[440px] min-w-0 flex-col overflow-hidden rounded-xl border border-emerald-400/30 bg-[#061417]/95 shadow-[0_15px_45px_rgba(0,0,0,.35)] sm:min-h-[500px]">
      {/* HEADER */}
      <header className="flex items-center justify-between gap-2 border-b border-emerald-400/20 px-3 py-3">
        <div className="flex items-center gap-2">
          <div className="grid size-7 place-items-center rounded-md border border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-400">
            <MoreHorizontal size={17} />
          </div>

          <div>
            <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-slate-100">
              CONVERSATION LOG
            </h2>

            <p className="font-mono text-[7px] tracking-wider text-slate-500">
              GHOST AI COMMUNICATION CHANNEL
            </p>
          </div>
        </div>

        <div
          className={`flex items-center gap-1.5 rounded border px-2 py-1 font-mono text-[7px] ${
            backendOnline
              ? "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-300"
              : "border-red-400/20 bg-red-400/[0.06] text-red-300"
          }`}
        >
          {backendOnline ? <Wifi size={10} /> : <WifiOff size={10} />}

          <span>{backendOnline ? "BACKEND ONLINE" : "BACKEND OFFLINE"}</span>

          <span
            className={`size-1.5 animate-pulse rounded-full ${
              backendOnline ? "bg-emerald-400" : "bg-red-400"
            }`}
          />
        </div>
      </header>

      {/* VOICE STATUS */}
      <div className="flex items-center justify-between border-b border-white/[0.05] bg-black/20 px-3 py-2">
        <div className="flex items-center gap-2">
          <span
            className={`size-1.5 rounded-full ${
              isListening
                ? "animate-pulse bg-red-400"
                : voiceStatus === "error"
                  ? "bg-red-500"
                  : "bg-emerald-400"
            }`}
          />

          <span
            className={`font-mono text-[8px] tracking-widest ${
              isListening
                ? "text-red-300"
                : voiceStatus === "error"
                  ? "text-red-400"
                  : "text-emerald-400"
            }`}
          >
            {getVoiceLabel()}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setVoiceEnabled((previous) => {
              if (previous && "speechSynthesis" in window) {
                window.speechSynthesis.cancel();
              }

              return !previous;
            });
          }}
          title={
            voiceEnabled
              ? "Disable spoken responses"
              : "Enable spoken responses"
          }
          aria-label="Toggle spoken responses"
          className="flex items-center gap-1 text-slate-500 transition hover:text-emerald-400"
        >
          {voiceEnabled ? <Volume2 size={12} /> : <VolumeX size={12} />}

          <span className="font-mono text-[7px]">
            {voiceEnabled ? "VOICE ON" : "VOICE OFF"}
          </span>
        </button>
      </div>

      {/* LISTENING ANIMATION */}
      {isListening && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="flex items-center justify-center gap-1 border-b border-red-400/20 bg-red-400/[0.04] py-3"
        >
          {Array.from({ length: 23 }).map((_, index) => (
            <motion.span
              key={index}
              animate={{
                height: [4, 8 + Math.random() * 22, 5],
              }}
              transition={{
                duration: 0.55,
                repeat: Infinity,
                delay: index * 0.035,
                ease: "easeInOut",
              }}
              className="w-[3px] rounded-full bg-emerald-400"
            />
          ))}

          <span className="ml-2 font-mono text-[8px] tracking-widest text-red-300">
            LIVE AUDIO CAPTURE
          </span>
        </motion.div>
      )}

      {/* MESSAGES */}
      <div
        ref={scrollRef}
        className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-3"
      >
        {messages.map((message, index) => {
          const isUser = message.role === "user";

          return (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex items-end gap-2 ${
                isUser ? "justify-end" : "justify-start"
              }`}
            >
              {!isUser && (
                <div className="grid size-8 shrink-0 place-items-center rounded-lg border border-emerald-400/40 bg-emerald-400/[0.08] text-emerald-300">
                  <Skull size={18} />
                </div>
              )}

              <div
                className={`max-w-[88%] rounded-xl border px-3 py-2 ${
                  isUser
                    ? "rounded-br-sm border-emerald-400/25 bg-emerald-400/[0.10]"
                    : "rounded-bl-sm border-white/10 bg-[#0b1c20]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="whitespace-pre-wrap break-words text-[10px] leading-relaxed text-slate-200 sm:text-[11px]">
                    {message.text}
                  </p>

                  <span className="shrink-0 font-mono text-[7px] text-slate-500">
                    {message.time}
                  </span>
                </div>

                {message.action && (
                  <div className="mt-2 flex items-center gap-1.5 border-t border-white/[0.07] pt-2">
                    <CheckCircle2 size={11} className="text-emerald-400" />

                    <span className="font-mono text-[8px] text-emerald-400">
                      {message.action}
                    </span>
                  </div>
                )}

                {!isUser && index === messages.length - 1 && (
                  <div className="mt-2 flex items-center gap-1 text-slate-500">
                    <Volume2 size={10} />

                    <span className="font-mono text-[7px]">
                      RESPONSE DISPLAY
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}

        {/* PROCESSING INDICATOR */}
        {sending && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 text-emerald-400"
          >
            <Skull size={17} />

            <span className="font-mono text-[9px] tracking-widest">
              {communicationState === "responding"
                ? "GHOST IS RESPONDING"
                : "GHOST IS PROCESSING"}
            </span>

            <span className="flex gap-1">
              {[0, 1, 2].map((dot) => (
                <motion.span
                  key={dot}
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    delay: dot * 0.2,
                  }}
                  className="size-1 rounded-full bg-emerald-400"
                />
              ))}
            </span>
          </motion.div>
        )}
      </div>

      {/* VOICE ERROR */}
      {voiceError && (
        <div className="border-t border-red-400/20 bg-red-400/[0.05] px-3 py-2">
          <p className="font-mono text-[8px] text-red-300">
            <MicOff size={10} className="mr-1 inline" />
            {voiceError}
          </p>
        </div>
      )}

      {/* COMPOSER */}
      <form
        onSubmit={sendMessage}
        className="border-t border-emerald-400/20 bg-black/20 p-3"
      >
        <div className="flex items-center gap-2">
          {/* MICROPHONE BUTTON */}
          <motion.button
            type="button"
            title={
              isListening
                ? "Stop microphone recording"
                : "Start microphone recording"
            }
            aria-label={
              isListening
                ? "Stop microphone recording"
                : "Start microphone recording"
            }
            onClick={toggleMicrophone}
            disabled={!backendOnline || sending || isVoiceBusy}
            whileTap={{ scale: 0.92 }}
            animate={
              isListening
                ? {
                    boxShadow: [
                      "0 0 0px rgba(248,113,113,0.2)",
                      "0 0 18px rgba(248,113,113,0.6)",
                      "0 0 0px rgba(248,113,113,0.2)",
                    ],
                  }
                : {}
            }
            transition={{
              duration: 1.2,
              repeat: isListening ? Infinity : 0,
            }}
            className={`grid size-10 shrink-0 place-items-center rounded-lg border transition ${
              isListening
                ? "border-red-400/60 bg-red-400/20 text-red-300"
                : "border-emerald-400/30 bg-emerald-400/[0.06] text-emerald-400 hover:bg-emerald-400/15"
            } disabled:cursor-not-allowed disabled:opacity-40`}
          >
            {voiceStatus === "requesting" ? (
              <Loader2 size={17} className="animate-spin" />
            ) : isListening ? (
              <MicOff size={17} />
            ) : (
              <Mic size={17} />
            )}
          </motion.button>

          {/* TEXT INPUT */}
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-emerald-400/30 bg-black/30 px-3 focus-within:border-emerald-400/70">
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={
                !backendOnline
                  ? "Waiting for backend connection..."
                  : isListening
                    ? "GHOST is listening..."
                    : "Type a command or ask GHOST..."
              }
              aria-label="Type a command or message"
              disabled={!backendOnline || sending}
              className="h-10 min-w-0 flex-1 bg-transparent text-[11px] text-slate-200 outline-none placeholder:text-slate-500 disabled:cursor-not-allowed"
            />

            <button
              type="submit"
              disabled={!input.trim() || sending || !backendOnline}
              aria-label="Send message"
              className="grid size-8 shrink-0 place-items-center rounded-md bg-emerald-400 text-[#04110d] transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send size={15} />
            </button>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <span className="flex items-center gap-1 font-mono text-[7px] text-slate-500">
            <ShieldCheck size={10} />
            LOCAL COMMAND INTERFACE
          </span>

          <span className="font-mono text-[7px] text-slate-600">
            {isListening ? "CLICK MIC TO STOP" : "ENTER TO TRANSMIT"}
          </span>
        </div>
      </form>
    </section>
  );
}
