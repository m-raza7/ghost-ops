import { useEffect, useRef, useState } from "react";

import { motion } from "motion/react";

import {
  CheckCircle2,
  Mic,
  MoreHorizontal,
  Send,
  ShieldCheck,
  Skull,
  Volume2,
} from "lucide-react";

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

const initialMessages: ChatMessage[] = [
  {
    id: "m1",
    role: "user",
    text: "Open YouTube",
    time: "12:18",
  },
  {
    id: "m2",
    role: "assistant",
    text: "Yes, sir. Opening YouTube now...",
    time: "12:18",
    action: "Action completed",
  },
  {
    id: "m3",
    role: "user",
    text: "Play some music",
    time: "12:19",
  },
  {
    id: "m4",
    role: "assistant",
    text: "Roger that. Playing your music playlist.",
    time: "12:19",
    action: "Local demo response",
  },
];

function getTime() {
  return new Date().toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function GhostChatPanel({ onSendCommand }: GhostChatPanelProps) {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  const sendMessage = async (event?: React.FormEvent) => {
    event?.preventDefault();

    const command = input.trim();

    if (!command || sending) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      text: command,
      time: getTime(),
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    setSending(true);

    try {
      const response = await onSendCommand?.(command);

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        text:
          typeof response === "string" && response.trim()
            ? response
            : "Command received by the local interface. Connect the Ghost backend to execute this action.",
        time: getTime(),
      };

      setMessages((previous) => [...previous, assistantMessage]);
    } catch {
      setMessages((previous) => [
        ...previous,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          text: "Unable to reach the assistant service. Check the local backend connection.",
          time: getTime(),
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="flex min-h-[440px] min-w-0 flex-col overflow-hidden rounded-xl border border-emerald-400/30 bg-[#061417]/95 shadow-[0_15px_45px_rgba(0,0,0,.35)] sm:min-h-[500px]">
      {/* HEADER */}
      <header className="flex items-center justify-between gap-2 border-b border-emerald-400/20 px-3 py-3">
        <div className="flex items-center gap-2">
          <div className="grid size-7 place-items-center rounded-md border border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-400">
            <MoreHorizontal size={17} />
          </div>

          <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-slate-100">
            CONVERSATION LOG
          </h2>
        </div>

        <span className="flex items-center gap-1.5 rounded border border-emerald-400/20 bg-emerald-400/[0.06] px-2 py-1 font-mono text-[7px] text-emerald-300">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
          LOCAL SESSION
        </span>
      </header>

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
                  <p className="text-[10px] leading-relaxed text-slate-200 sm:text-[11px]">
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

        {sending && (
          <div className="flex items-center gap-2 text-emerald-400">
            <Skull size={17} />
            <span className="font-mono text-[9px] tracking-widest">
              GHOST IS PROCESSING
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
          </div>
        )}
      </div>

      {/* COMPOSER */}
      <form
        onSubmit={sendMessage}
        className="border-t border-emerald-400/20 bg-black/20 p-3"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            title="Microphone controls are in the voice panel"
            aria-label="Microphone controls are in the voice panel"
            className="grid size-10 shrink-0 place-items-center rounded-lg border border-white/15 bg-white/[0.03] text-slate-300"
          >
            <Mic size={17} />
          </button>

          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-emerald-400/30 bg-black/30 px-3 focus-within:border-emerald-400/70">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type a command..."
              aria-label="Type a command"
              className="h-10 min-w-0 flex-1 bg-transparent text-[11px] text-slate-200 outline-none placeholder:text-slate-500"
            />

            <button
              type="submit"
              disabled={!input.trim() || sending}
              aria-label="Send command"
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
            ENTER TO TRANSMIT
          </span>
        </div>
      </form>
    </section>
  );
}
