import { useMemo, useState } from "react";

import { motion } from "motion/react";

import {
  Activity,
  CheckCircle2,
  ChevronDown,
  Crosshair,
  LockKeyhole,
  MessageSquare,
  Network,
  Radio,
  RadioTower,
  Send,
  ShieldCheck,
  Signal,
  Video,
  Phone,
  Users,
  Wifi,
} from "lucide-react";

import {
  ChannelStatusPanel,
  type ChannelActivity,
  type CommsChannel,
} from "./components/ChannelStatusPanel";

import {
  TransmissionLog,
  type Transmission,
} from "./components/TransmissionLog";

import {
  VoiceProtocolPanel,
  type CommunicationMode,
} from "./components/VoiceProtocolPanel";

const initialChannels: CommsChannel[] = [
  {
    id: "OP-01",
    name: "Command Net",
    description: "Primary command channel",
    signal: 98,
    status: "live",
  },
  {
    id: "OP-02",
    name: "Field Team",
    description: "Ground unit coordination",
    signal: 91,
    status: "standby",
  },
  {
    id: "OP-03",
    name: "Air Support",
    description: "Air operations channel",
    signal: 88,
    status: "standby",
  },
  {
    id: "OP-04",
    name: "Recon Unit",
    description: "Reconnaissance channel",
    signal: 78,
    status: "weak",
  },
  {
    id: "OP-05",
    name: "Logistics",
    description: "Support and supply channel",
    signal: 95,
    status: "standby",
  },
];

const initialActivities: ChannelActivity[] = [
  {
    id: "a1",
    channelId: "OP-01",
    message: "Voice transmission active",
    time: "12:19:04",
    status: "success",
  },
  {
    id: "a2",
    channelId: "OP-02",
    message: "Team sync complete",
    time: "12:17:52",
    status: "success",
  },
  {
    id: "a3",
    channelId: "OP-03",
    message: "Channel joined (3 units)",
    time: "12:15:33",
    status: "success",
  },
  {
    id: "a4",
    channelId: "OP-04",
    message: "Signal weak (78%)",
    time: "12:14:07",
    status: "warning",
  },
  {
    id: "a5",
    channelId: "OP-05",
    message: "Encrypted link established",
    time: "12:12:41",
    status: "success",
  },
];

const initialTransmissions: Transmission[] = [
  {
    id: "t1",
    channelId: "OP-01",
    message: "Commander: Proceed to waypoint Bravo.",
    time: "12:18",
    duration: "00:08",
    status: "received",
  },
  {
    id: "t2",
    channelId: "OP-02",
    message: "Unit-2: Area clear, no hostiles.",
    time: "12:16",
    duration: "00:05",
    status: "received",
  },
  {
    id: "t3",
    channelId: "OP-03",
    message: "Air Support: In position, ready for tasking.",
    time: "12:14",
    duration: "00:07",
    status: "received",
  },
];

export function CommsPage() {
  const [channels, setChannels] = useState(initialChannels);
  const [activeChannelId, setActiveChannelId] = useState("OP-01");

  const [activities, setActivities] = useState(initialActivities);
  const [transmissions, setTransmissions] = useState(initialTransmissions);

  const [activityFilter, setActivityFilter] = useState<
    "ALL" | "SUCCESS" | "WARNING"
  >("ALL");

  const [mode, setMode] = useState<CommunicationMode>("VOICE");
  const [transmitting, setTransmitting] = useState(false);
  const [microphoneActive, setMicrophoneActive] = useState(false);

  const [message, setMessage] = useState("");
  const [currentTime, setCurrentTime] = useState(() => new Date());

  const activeChannel = useMemo(
    () =>
      channels.find((channel) => channel.id === activeChannelId) ?? channels[0],
    [channels, activeChannelId],
  );

  const addActivity = (
    channelId: string,
    text: string,
    status: "success" | "warning" = "success",
  ) => {
    const now = new Date();

    const time = now.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    setActivities((previous) =>
      [
        {
          id: crypto.randomUUID(),
          channelId,
          message: text,
          time,
          status,
        },
        ...previous,
      ].slice(0, 8),
    );
  };

  const handleSelectChannel = (id: string) => {
    setActiveChannelId(id);
    setTransmitting(false);

    const selected = channels.find((channel) => channel.id === id);

    if (selected) {
      addActivity(id, `Joined ${selected.name}`);
    }
  };

  const handleAddChannel = () => {
    const nextNumber = channels.length + 1;
    const id = `OP-${String(nextNumber).padStart(2, "0")}`;

    const newChannel: CommsChannel = {
      id,
      name: `New Unit ${nextNumber}`,
      description: "New local channel",
      signal: 90,
      status: "standby",
    };

    setChannels((previous) => [...previous, newChannel]);
    setActiveChannelId(id);
    addActivity(id, "Local channel created");
  };

  const handleSendMessage = () => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage || !activeChannel) return;

    const now = new Date();

    const time = now.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    });

    setTransmissions((previous) => [
      {
        id: crypto.randomUUID(),
        channelId: activeChannel.id,
        message: `ALPHA-01: ${trimmedMessage}`,
        time,
        duration: "TEXT",
        status: "sent",
      },
      ...previous,
    ]);

    addActivity(activeChannel.id, "Outgoing text message sent");
    setMessage("");
  };

  const handleTransmitChange = (active: boolean) => {
    setTransmitting(active);

    addActivity(
      activeChannelId,
      active ? "Local push-to-talk activated" : "Push-to-talk released",
    );
  };

  const handleMicrophoneChange = (active: boolean) => {
    setMicrophoneActive(active);

    addActivity(
      activeChannelId,
      active ? "Microphone permission enabled" : "Microphone disabled",
    );
  };

  const handleAddQuickAction = (action: string) => {
    addActivity(activeChannelId, `${action} requested`);
  };

  return (
    <div className="relative isolate min-h-full overflow-hidden bg-[#071014] text-slate-100">
      {/* BACKGROUND */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(100,180,150,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(100,180,150,.08) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1900px] flex-col gap-5 p-3 sm:gap-6 sm:p-5 xl:p-7">
        {/* PAGE HEADER */}
        <section className="relative overflow-hidden rounded-xl border border-emerald-400/25 bg-[#08171b]/90 p-4 shadow-[0_15px_45px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:p-5">
          <div className="absolute left-0 top-0 h-full w-[3px] bg-emerald-400 shadow-[0_0_15px_#34d399]" />

          <div className="absolute right-0 top-0 h-28 w-64 bg-gradient-to-bl from-emerald-400/[0.07] to-transparent" />

          <div className="relative">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <RadioTower size={14} className="text-emerald-400" />

              <span className="font-mono text-[8px] font-bold tracking-[2px] text-emerald-400 sm:text-[9px]">
                TACTICAL COMMUNICATIONS CENTER
              </span>

              <span className="h-px w-8 bg-emerald-400/30" />

              <span className="font-mono text-[8px] tracking-widest text-slate-500">
                GHOST COMMS v2.8
              </span>
            </div>

            <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
              <div>
                <h1 className="font-['Rajdhani'] text-3xl font-bold leading-none tracking-[1.5px] text-white sm:text-4xl lg:text-5xl">
                  COMMS <span className="text-emerald-400">CENTER</span>
                </h1>

                <p className="mt-2 max-w-2xl text-[11px] leading-relaxed text-slate-400 sm:text-xs">
                  Secure communications hub for team coordination, field units,
                  and mission channels.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge
                  icon={<CheckCircle2 size={12} />}
                  label="ENCRYPTED UI"
                />
                <StatusBadge
                  icon={<LockKeyhole size={12} />}
                  label="SECURE LINK"
                />
                <StatusBadge icon={<Network size={12} />} label="COMMS GRID" />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.08] pt-3">
              <Metadata label="OPERATOR" value="ALPHA-01" />
              <Metadata label="CHANNELS" value={`${channels.length} ACTIVE`} />
              <Metadata label="NETWORK" value="GHOST-NET" />
              <Metadata label="ENCRYPTION" value="AES-256 UI" />

              <div className="ml-auto flex items-center gap-2">
                <span className="font-mono text-[8px] text-slate-500">
                  SIGNAL:
                </span>

                <Signal size={14} className="text-emerald-400" />

                <span className="font-mono text-[9px] font-bold text-emerald-300">
                  {activeChannel?.signal ?? 0}%
                </span>

                <span className="ml-2 font-mono text-[8px] text-slate-500">
                  LATENCY:
                </span>

                <span className="font-mono text-[9px] font-bold text-slate-300">
                  32 ms
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* MAIN COMMUNICATION GRID */}
        <div className="grid min-w-0 grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.95fr)]">
          <VoiceProtocolPanel
            mode={mode}
            onModeChange={setMode}
            transmitting={transmitting}
            onTransmitChange={handleTransmitChange}
            onMicrophoneChange={handleMicrophoneChange}
          />

          <ChannelStatusPanel
            channels={channels}
            activeChannelId={activeChannelId}
            onSelectChannel={handleSelectChannel}
            activities={activities}
            activityFilter={activityFilter}
            onActivityFilterChange={setActivityFilter}
            onAddChannel={handleAddChannel}
          />
        </div>

        {/* RECENT TRANSMISSIONS AND NETWORK */}
        <div className="grid min-w-0 grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.95fr)]">
          <TransmissionLog transmissions={transmissions} />

          <NetworkStatus signal={activeChannel?.signal ?? 0} />
        </div>

        {/* SECURE MESSAGE COMPOSER */}
        <section className="relative rounded-xl border border-emerald-400/30 bg-[#071317]/95 p-3 shadow-[0_12px_35px_rgba(0,0,0,0.35)] sm:p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <label className="relative flex shrink-0 items-center">
              <select
                value={activeChannelId}
                onChange={(event) => handleSelectChannel(event.target.value)}
                aria-label="Select message channel"
                className="h-10 w-full appearance-none rounded-lg border border-emerald-400/20 bg-[#0b1a1e] pl-3 pr-8 font-mono text-[9px] text-slate-200 outline-none focus:border-emerald-400/60 sm:w-[165px]"
              >
                {channels.map((channel) => (
                  <option key={channel.id} value={channel.id}>
                    {channel.id} | {channel.name}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={13}
                className="pointer-events-none absolute right-2 text-slate-500"
              />
            </label>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                handleSendMessage();
              }}
              className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-emerald-400/30 bg-black/30 p-1.5 focus-within:border-emerald-400/70"
            >
              <MessageSquare
                size={15}
                className="ml-2 shrink-0 text-emerald-400"
              />

              <input
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Type a secure message..."
                aria-label="Secure message"
                className="h-8 min-w-0 flex-1 bg-transparent text-xs text-slate-200 outline-none placeholder:text-slate-500"
              />

              <button
                type="submit"
                disabled={!message.trim()}
                aria-label="Send secure message"
                className="grid size-8 shrink-0 place-items-center rounded-md bg-emerald-400 text-[#04110d] transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={15} />
              </button>
            </form>

            <div className="flex shrink-0 items-center justify-end gap-2">
              <QuickAction
                icon={<Video size={17} />}
                label="Video call"
                onClick={() => handleAddQuickAction("Video call")}
              />

              <QuickAction
                icon={<Phone size={17} />}
                label="Voice call"
                danger
                onClick={() => handleAddQuickAction("Voice call")}
              />

              <QuickAction
                icon={<Users size={17} />}
                label="Team"
                onClick={() => handleAddQuickAction("Team coordination")}
              />

              <QuickAction
                icon={<Radio size={17} />}
                label="Radio"
                onClick={() => handleAddQuickAction("Radio link")}
              />
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-2">
            <span className="flex items-center gap-1.5 font-mono text-[8px] text-slate-500">
              <LockKeyhole size={10} />
              LOCAL MESSAGE DEMO · NOT END-TO-END ENCRYPTED
            </span>

            <span className="font-mono text-[8px] text-emerald-400">
              TARGET: {activeChannel?.id ?? "NO CHANNEL"}
            </span>
          </div>
        </section>

        {/* PAGE FOOTER */}
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3">
          <span className="font-mono text-[8px] tracking-widest text-slate-600">
            GHOST OPS · COMMUNICATION MODULE
          </span>

          <span className="font-mono text-[8px] tracking-widest text-slate-600">
            LOCAL INTERFACE · BUILD 02.08
          </span>
        </footer>
      </div>
    </div>
  );
}

function StatusBadge({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-md border border-emerald-400/20 bg-emerald-400/[0.05] px-3 py-2">
      <span className="text-emerald-400">{icon}</span>

      <span className="font-mono text-[8px] font-bold tracking-wider text-emerald-300">
        {label}
      </span>
    </div>
  );
}

function Metadata({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="font-mono text-[8px] text-slate-500">{label}:</span>

      <span className="font-mono text-[8px] font-bold text-slate-300">
        {value}
      </span>
    </div>
  );
}

function NetworkStatus({ signal }: { signal: number }) {
  const circumference = 2 * Math.PI * 51;
  const offset = circumference - (signal / 100) * circumference;

  const services = [
    ["Command Link", "Online"],
    ["Voice Grid", "Standby"],
    ["Data Sync", "Online"],
    ["Encryption UI", "Visual only"],
  ];

  return (
    <section className="relative overflow-hidden rounded-xl border border-emerald-400/25 bg-[#071317]/95 p-3 shadow-[0_12px_35px_rgba(0,0,0,0.3)]">
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />

      <div className="mb-3 flex items-center gap-2 border-b border-white/[0.07] pb-3">
        <ShieldCheck size={17} className="text-emerald-400" />

        <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-slate-100">
          NETWORK STATUS
        </h2>
      </div>

      <div className="flex flex-col items-center gap-4 py-2 sm:flex-row">
        <div className="relative grid size-40 shrink-0 place-items-center">
          <svg viewBox="0 0 120 120" className="size-full -rotate-90">
            <circle
              cx="60"
              cy="60"
              r="51"
              fill="none"
              stroke="rgba(148,163,184,.12)"
              strokeWidth="7"
            />

            <motion.circle
              cx="60"
              cy="60"
              r="51"
              fill="none"
              stroke="#10b981"
              strokeWidth="7"
              strokeLinecap="square"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 0.8 }}
              style={{
                filter: "drop-shadow(0 0 5px rgba(16,185,129,.6))",
              }}
            />
          </svg>

          <div className="absolute text-center">
            <p className="font-['Rajdhani'] text-3xl font-bold text-white">
              {signal}%
            </p>

            <p className="font-mono text-[7px] tracking-widest text-slate-400">
              LINK SIGNAL
            </p>
          </div>
        </div>

        <div className="w-full min-w-0 flex-1 space-y-2">
          {services.map(([name, status]) => (
            <div
              key={name}
              className="flex items-center justify-between gap-2 rounded-md border border-white/[0.08] bg-black/20 px-2.5 py-2"
            >
              <span className="flex min-w-0 items-center gap-2 text-[9px] text-slate-300">
                <CheckCircle2 size={11} className="shrink-0 text-emerald-400" />
                <span className="truncate">{name}</span>
              </span>

              <span
                className={`shrink-0 font-mono text-[8px] ${
                  status === "Online"
                    ? "text-emerald-400"
                    : status === "Standby"
                      ? "text-amber-400"
                      : "text-slate-500"
                }`}
              >
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between border-t border-white/[0.06] pt-2">
        <span className="flex items-center gap-1.5 font-mono text-[8px] text-slate-500">
          <Wifi size={10} />
          LOCAL UI STATUS
        </span>

        <span className="font-mono text-[8px] text-emerald-400">
          MONITORING
        </span>
      </div>
    </section>
  );
}

function QuickAction({
  icon,
  label,
  danger = false,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  danger?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`grid size-10 shrink-0 place-items-center rounded-lg border transition ${
        danger
          ? "border-red-400/30 bg-red-500/15 text-red-400 hover:bg-red-500/25"
          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-emerald-400/40 hover:text-emerald-300"
      }`}
    >
      {icon}
    </button>
  );
}
