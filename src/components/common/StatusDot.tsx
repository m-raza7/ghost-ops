import { motion } from "motion/react";

interface StatusDotProps {
  label?: string;
  status?: "online" | "warning" | "offline" | "processing";
}

const statusConfig = {
  online: {
    color: "bg-emerald-400",
    text: "text-emerald-400",
    glow: "shadow-[0_0_10px_rgba(52,211,153,0.5)]",
  },
  warning: {
    color: "bg-amber-400",
    text: "text-amber-400",
    glow: "shadow-[0_0_10px_rgba(251,191,36,0.5)]",
  },
  offline: {
    color: "bg-red-400",
    text: "text-red-400",
    glow: "",
  },
  processing: {
    color: "bg-sky-400",
    text: "text-sky-400",
    glow: "shadow-[0_0_10px_rgba(56,189,248,0.5)]",
  },
};

export function StatusDot({
  label = "ONLINE",
  status = "online",
}: StatusDotProps) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center gap-2 font-mono text-[9px] font-semibold tracking-[1.5px] ${config.text}`}
      role="status"
      aria-label={`Status: ${label}`}
    >
      <span className="relative flex size-2 shrink-0">
        {(status === "online" || status === "processing") && (
          <motion.span
            animate={{
              scale: [1, 2.2],
              opacity: [0.5, 0],
            }}
            transition={{
              duration: status === "processing" ? 0.8 : 1.6,
              repeat: Infinity,
              ease: "easeOut",
            }}
            className={`absolute inset-0 rounded-full ${config.color}`}
          />
        )}

        <span
          className={`relative size-2 rounded-full ${config.color} ${config.glow}`}
        />
      </span>

      {label}
    </span>
  );
}
