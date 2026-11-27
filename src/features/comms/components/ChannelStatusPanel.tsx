import { Activity, Headphones, LockKeyhole, Plus, Signal } from "lucide-react";

import { motion } from "motion/react";

export interface CommsChannel {
  id: string;
  name: string;
  description: string;
  signal: number;
  status: "live" | "standby" | "weak";
}

export interface ChannelActivity {
  id: string;
  channelId: string;
  message: string;
  time: string;
  status: "success" | "warning";
}

interface ChannelStatusPanelProps {
  channels: CommsChannel[];
  activeChannelId: string;
  onSelectChannel: (id: string) => void;
  activities: ChannelActivity[];
  activityFilter: "ALL" | "SUCCESS" | "WARNING";
  onActivityFilterChange: (value: "ALL" | "SUCCESS" | "WARNING") => void;
  onAddChannel?: () => void;
}

export function ChannelStatusPanel({
  channels,
  activeChannelId,
  onSelectChannel,
  activities,
  activityFilter,
  onActivityFilterChange,
  onAddChannel,
}: ChannelStatusPanelProps) {
  const filteredActivities = activities.filter((activity) => {
    if (activityFilter === "ALL") return true;
    return activity.status === activityFilter.toLowerCase();
  });

  return (
    <div className="flex min-w-0 flex-col gap-3">
      {/* CHANNELS */}
      <section className="relative overflow-hidden rounded-xl border border-emerald-400/30 bg-[#071317]/95 p-3 shadow-[0_12px_35px_rgba(0,0,0,0.3)]">
        <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent" />

        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="grid size-7 place-items-center rounded-md border border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-400">
              <Headphones size={15} />
            </div>

            <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-slate-100">
              COMMS CHANNELS
            </h2>
          </div>

          <button
            type="button"
            onClick={onAddChannel}
            title="Add channel"
            aria-label="Add channel"
            className="grid size-7 place-items-center rounded-md border border-emerald-400/30 text-emerald-400 transition hover:bg-emerald-400/10"
          >
            <Plus size={16} />
          </button>
        </div>

        <div className="space-y-1.5">
          {channels.map((channel) => {
            const active = channel.id === activeChannelId;

            return (
              <motion.button
                key={channel.id}
                type="button"
                whileTap={{ scale: 0.985 }}
                onClick={() => onSelectChannel(channel.id)}
                className={`relative flex w-full items-center gap-2 overflow-hidden rounded-lg border px-2.5 py-2 text-left transition-all ${
                  active
                    ? "border-emerald-400/70 bg-emerald-400/[0.12] shadow-[inset_0_0_18px_rgba(16,185,129,0.06)]"
                    : "border-white/[0.08] bg-black/20 hover:border-emerald-400/30 hover:bg-emerald-400/[0.04]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="active-channel"
                    className="absolute inset-y-0 left-0 w-[2px] bg-emerald-400 shadow-[0_0_10px_#34d399]"
                  />
                )}

                <Headphones
                  size={16}
                  className={active ? "text-emerald-300" : "text-slate-400"}
                />

                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold text-slate-100">
                      {channel.id}
                    </span>

                    <span className="text-[10px] text-slate-500">|</span>

                    <span className="truncate text-[10px] text-slate-300">
                      {channel.name}
                    </span>
                  </span>
                </span>

                <div className="flex shrink-0 items-center gap-[2px]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span
                      key={index}
                      className={`h-3 w-[3px] rounded-sm ${
                        index < Math.ceil(channel.signal / 20)
                          ? channel.status === "weak"
                            ? "bg-amber-400"
                            : "bg-emerald-400"
                          : "bg-slate-700"
                      }`}
                    />
                  ))}
                </div>

                {active && (
                  <span className="rounded border border-emerald-400/30 bg-emerald-400/10 px-1.5 py-0.5 font-mono text-[8px] font-bold text-emerald-300">
                    LIVE
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* CHANNEL ACTIVITY */}
      <section className="relative overflow-hidden rounded-xl border border-emerald-400/25 bg-[#071317]/95 p-3 shadow-[0_12px_35px_rgba(0,0,0,0.3)]">
        <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />

        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Activity size={16} className="text-emerald-400" />

            <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.4px] text-slate-100">
              CHANNEL ACTIVITY
            </h2>
          </div>

          <select
            value={activityFilter}
            onChange={(event) =>
              onActivityFilterChange(
                event.target.value as "ALL" | "SUCCESS" | "WARNING",
              )
            }
            aria-label="Filter channel activity"
            className="rounded-md border border-white/10 bg-[#0a191d] px-2 py-1 font-mono text-[8px] text-slate-300 outline-none focus:border-emerald-400/50"
          >
            <option value="ALL">ALL</option>
            <option value="SUCCESS">SUCCESS</option>
            <option value="WARNING">WARNING</option>
          </select>
        </div>

        <div className="space-y-0.5">
          {filteredActivities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center gap-2 border-t border-white/[0.05] py-2"
            >
              <span
                className={`size-1.5 shrink-0 rounded-full ${
                  activity.status === "warning"
                    ? "bg-amber-400 shadow-[0_0_7px_#fbbf24]"
                    : "bg-emerald-400 shadow-[0_0_7px_#34d399]"
                }`}
              />

              <span className="w-10 shrink-0 font-mono text-[9px] font-bold text-slate-300">
                {activity.channelId}
              </span>

              <span className="min-w-0 flex-1 truncate text-[9px] text-slate-400">
                {activity.message}
              </span>

              <span className="shrink-0 font-mono text-[8px] text-slate-500">
                {activity.time}
              </span>
            </div>
          ))}

          {filteredActivities.length === 0 && (
            <p className="py-4 text-center font-mono text-[9px] text-slate-500">
              NO ACTIVITY RECORDS
            </p>
          )}
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-white/[0.06] pt-2">
          <span className="flex items-center gap-1.5 font-mono text-[8px] tracking-wider text-slate-500">
            <LockKeyhole size={10} />
            LOCAL ACTIVITY LOG
          </span>

          <span className="flex items-center gap-1 font-mono text-[8px] text-emerald-400">
            <Signal size={10} />
            MONITORING
          </span>
        </div>
      </section>
    </div>
  );
}
