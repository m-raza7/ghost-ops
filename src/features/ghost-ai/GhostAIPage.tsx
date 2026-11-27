import { useState } from "react";

import { motion } from "motion/react";

import {
  Activity,
  AppWindow,
  AudioLines,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileText,
  Globe,
  Music2,
  Search,
  Send,
  ShieldCheck,
  Timer,
  Zap,
} from "lucide-react";

import {
  AssistantProfilePanel,
  type AssistantMode,
} from "./components/AssistantProfilePanel";

import { AssistantCapabilities } from "./components/AssistantCapabilities";
import { AssistantRuntimePanel } from "./components/AssistantRuntimePanel";
import { GhostChatPanel } from "./GhostChatPanel";

type QuickCommand = {
  id: string;
  title: string;
  description: string;
  icon: typeof AppWindow;
  command: string;
  color?: string;
};

const quickCommands: QuickCommand[] = [
  {
    id: "open-app",
    title: "Open App",
    description: "YouTube, Instagram",
    icon: AppWindow,
    command: "Open YouTube",
  },
  {
    id: "music",
    title: "Play Music",
    description: "From local library",
    icon: Music2,
    command: "Play music",
  },
  {
    id: "system",
    title: "System Info",
    description: "CPU, RAM, Battery",
    icon: Activity,
    command: "Show system information",
  },
  {
    id: "note",
    title: "Take Note",
    description: "Quick capture",
    icon: FileText,
    command: "Take a note",
    color: "text-amber-400",
  },
  {
    id: "search",
    title: "Web Search",
    description: "Local search",
    icon: Search,
    command: "Search the web",
  },
  {
    id: "timer",
    title: "Set Timer",
    description: "10 minutes",
    icon: Timer,
    command: "Set a timer for 10 minutes",
  },
];

export function GhostAIPage() {
  const [mode, setMode] = useState<AssistantMode>("VOICE");
  const [listening, setListening] = useState(false);
  const [quickFilter, setQuickFilter] = useState("ALL");

  const [commandStatus, setCommandStatus] = useState("LOCAL INTERFACE READY");

  const handleCommand = async (command: string): Promise<string> => {
    setCommandStatus("PROCESSING COMMAND");

    const normalized = command.toLowerCase().trim();

    // UI demonstration responses.
    // Replace this section with your FastAPI command endpoint.
    let response =
      "Command received, sir. Connect the local assistant backend to execute this operation.";

    if (normalized.includes("youtube")) {
      response = "Yes, sir. YouTube command received.";
    } else if (normalized.includes("music") || normalized.includes("song")) {
      response = "Roger that, sir. Music command received.";
    } else if (normalized.includes("system") || normalized.includes("status")) {
      response = "System information request received, sir.";
    } else if (normalized.includes("note")) {
      response = "Ready to capture your note, sir.";
    } else if (normalized.includes("timer")) {
      response = "Timer request received, sir.";
    } else if (normalized.includes("search")) {
      response = "Search request received, sir.";
    }

    setCommandStatus("COMMAND RECEIVED");

    return response;
  };

  const handleQuickCommand = async (command: string) => {
    await handleCommand(command);
  };

  const filteredCommands = quickCommands.filter((command) => {
    if (quickFilter === "ALL") return true;
    if (quickFilter === "SYSTEM") return command.id === "system";
    if (quickFilter === "MEDIA") return command.id === "music";
    if (quickFilter === "TOOLS") {
      return ["note", "search", "timer"].includes(command.id);
    }
    return true;
  });

  return (
    <div className="relative isolate min-h-full overflow-hidden bg-[#061014] text-slate-100">
      {/* BACKGROUND ATMOSPHERE */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 50% 12%, rgba(16,185,129,.13), transparent 45%),
            linear-gradient(180deg, rgba(2,12,15,.95) 0%, rgba(3,16,19,.82) 50%, rgba(2,10,13,.58) 100%)
          `,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(52,211,153,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,.35) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1900px] flex-col gap-3 p-3 sm:gap-4 sm:p-4 xl:p-5">
        {/* ================================================== */}
        {/* GHOST AI HEADER */}
        {/* ================================================== */}
        <section className="relative min-h-[145px] overflow-hidden rounded-xl border border-emerald-400/30 bg-[#07191b]/95 shadow-[0_15px_45px_rgba(0,0,0,.4)] sm:min-h-[165px]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_50%,rgba(16,185,129,.18),transparent_48%)]" />

          {/* Atmospheric graphic */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-[48%] opacity-40"
            style={{
              background:
                "repeating-linear-gradient(120deg, transparent 0 12px, rgba(16,185,129,.12) 13px, transparent 14px 26px)",
              maskImage: "linear-gradient(to left, black, transparent)",
            }}
          />

          <div className="absolute left-0 top-0 h-full w-[3px] bg-emerald-400 shadow-[0_0_18px_#10b981]" />

          <div className="relative flex min-h-[145px] items-center justify-between gap-3 p-4 sm:min-h-[165px] sm:px-6">
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <Zap size={13} className="text-emerald-400" />

                <span className="font-mono text-[8px] font-bold tracking-[2px] text-emerald-400 sm:text-[9px]">
                  TACTICAL AI ASSISTANT
                </span>

                <span className="h-px w-7 bg-emerald-400/30" />

                <span className="font-mono text-[7px] tracking-widest text-slate-500">
                  GHOST SYSTEM v2.8
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <h1 className="font-['Rajdhani'] text-4xl font-bold leading-none tracking-[2px] text-white sm:text-5xl lg:text-6xl">
                  GHOST <span className="text-emerald-400">AI</span>
                </h1>

                <div className="flex flex-wrap gap-1.5">
                  <HeaderBadge label="ONLINE" active />
                  <HeaderBadge label="VOICE ACTIVE" />
                  <HeaderBadge label="LOCAL AI" />
                </div>
              </div>

              <p className="mt-2 max-w-2xl text-[10px] text-slate-400 sm:text-xs">
                Your personal tactical AI agent — voice, command, mission
                support, and real-time assistance.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/[0.08] pt-2">
                <HeaderMeta label="AI MODEL" value="GHOST-LITE (LOCAL)" />
                <HeaderMeta label="MODE" value="TACTICAL" />
                <HeaderMeta label="RESPONSE" value="LOCAL UI" />
                <HeaderMeta label="STATUS" value={commandStatus} green />
              </div>
            </div>

            {/* Ghost graphic */}
            <div className="hidden h-full w-[180px] shrink-0 items-center justify-center lg:flex xl:w-[235px]">
              <motion.div
                animate={{
                  y: [0, -5, 0],
                  filter: [
                    "drop-shadow(0 0 5px rgba(16,185,129,.15))",
                    "drop-shadow(0 0 20px rgba(16,185,129,.35))",
                    "drop-shadow(0 0 5px rgba(16,185,129,.15))",
                  ],
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="relative flex h-full w-full items-center justify-center"
              >
                <div className="absolute inset-0 bg-gradient-to-l from-emerald-400/10 to-transparent" />

                <div className="relative text-center">
                  <div className="text-[88px] leading-none text-emerald-300/80">
                    ☠
                  </div>
                  <span className="font-mono text-[7px] tracking-[3px] text-emerald-400/70">
                    GHOST OPERATIVE
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ================================================== */}
        {/* MAIN AI AREA */}
        {/* ================================================== */}
        <div className="grid min-w-0 grid-cols-1 items-stretch gap-3 xl:grid-cols-[minmax(0,1.25fr)_minmax(340px,0.95fr)]">
          <AssistantProfilePanel
            mode={mode}
            onModeChange={setMode}
            listening={listening}
            onListeningChange={setListening}
          />

          <GhostChatPanel onSendCommand={handleCommand} />
        </div>

        {/* ================================================== */}
        {/* LOWER DASHBOARD */}
        {/* ================================================== */}
        <div className="grid min-w-0 grid-cols-1 items-start gap-3 lg:grid-cols-2 2xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,.9fr)]">
          {/* QUICK COMMANDS */}
          <section className="min-w-0 overflow-hidden rounded-xl border border-emerald-400/30 bg-[#061417]/95 shadow-[0_12px_35px_rgba(0,0,0,.3)]">
            <header className="flex items-center justify-between gap-2 border-b border-emerald-400/15 px-3 py-3">
              <div className="flex items-center gap-2">
                <Zap size={17} className="text-emerald-400" />

                <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-slate-100">
                  QUICK COMMANDS
                </h2>
              </div>

              <label className="relative">
                <select
                  value={quickFilter}
                  onChange={(event) => setQuickFilter(event.target.value)}
                  aria-label="Filter quick commands"
                  className="appearance-none rounded-md border border-white/10 bg-[#0b1a1e] py-1 pl-2 pr-6 font-mono text-[8px] text-slate-300 outline-none focus:border-emerald-400/50"
                >
                  <option value="ALL">ALL</option>
                  <option value="SYSTEM">SYSTEM</option>
                  <option value="MEDIA">MEDIA</option>
                  <option value="TOOLS">TOOLS</option>
                </select>
                <ChevronDown
                  size={11}
                  className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-500"
                />
              </label>
            </header>

            <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-3">
              {filteredCommands.map((command, index) => {
                const Icon = command.icon;

                return (
                  <motion.button
                    key={command.id}
                    type="button"
                    whileHover={{ y: -2, borderColor: "rgba(52,211,153,.5)" }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleQuickCommand(command.command)}
                    className="flex min-h-[82px] min-w-0 flex-col items-center justify-center gap-1 rounded-lg border border-emerald-400/15 bg-black/25 p-2 text-center transition hover:bg-emerald-400/[0.06]"
                  >
                    <Icon
                      size={19}
                      className={command.color ?? "text-emerald-400"}
                    />

                    <span className="font-['Rajdhani'] text-[11px] font-bold text-slate-200">
                      {command.title}
                    </span>

                    <span className="text-[8px] text-slate-500">
                      {command.description}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </section>

          <AssistantCapabilities />

          <AssistantRuntimePanel />
        </div>

        {/* FOOTER STATUS */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-2">
          <span className="flex items-center gap-1.5 font-mono text-[8px] tracking-wider text-slate-500">
            <ShieldCheck size={11} className="text-emerald-400" />
            GHOST OPS · LOCAL ASSISTANT INTERFACE
          </span>

          <span className="flex items-center gap-1.5 font-mono text-[8px] text-slate-500">
            <Clock3 size={10} />
            OFFLINE-CAPABLE UI
          </span>
        </div>
      </div>
    </div>
  );
}

function HeaderBadge({
  label,
  active = false,
}: {
  label: string;
  active?: boolean;
}) {
  return (
    <span
      className={`flex items-center gap-1.5 rounded-md border px-2 py-1.5 font-mono text-[7px] font-bold tracking-wider ${
        active
          ? "border-emerald-400/35 bg-emerald-400/[0.09] text-emerald-300"
          : "border-white/15 bg-black/20 text-slate-300"
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${
          active ? "animate-pulse bg-emerald-400" : "bg-slate-400"
        }`}
      />
      {label}
    </span>
  );
}

function HeaderMeta({
  label,
  value,
  green = false,
}: {
  label: string;
  value: string;
  green?: boolean;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="font-mono text-[7px] text-slate-500">{label}:</span>
      <span
        className={`font-mono text-[7px] font-bold ${
          green ? "text-emerald-400" : "text-slate-300"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
