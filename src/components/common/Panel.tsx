import type { ReactNode } from "react";
import { useState } from "react";
import { motion } from "motion/react";
import { ChevronDown, Crosshair } from "lucide-react";

interface PanelProps {
  title: string;
  icon?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
}

export function Panel({
  title,
  icon,
  action,
  children,
  className = "",
  collapsible = false,
  defaultCollapsed = false,
}: PanelProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`tactical-panel group relative min-w-0 overflow-hidden ${className}`}
    >
      {/* TOP SCANNING ACCENT */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute left-0 right-0 top-0 z-10 h-[2px] origin-left bg-gradient-to-r from-emerald-500 via-emerald-300/70 to-transparent"
      />

      {/* CORNER DECORATIONS */}
      <div className="pointer-events-none absolute left-0 top-0 size-5 border-l border-t border-emerald-400/20" />
      <div className="pointer-events-none absolute right-0 top-0 size-5 border-r border-t border-emerald-400/20" />
      <div className="pointer-events-none absolute bottom-0 left-0 size-5 border-b border-l border-emerald-400/10" />
      <div className="pointer-events-none absolute bottom-0 right-0 size-5 border-b border-r border-emerald-400/10" />

      {/* PANEL HEADER */}
      <header className="panel-heading relative flex min-h-12 items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="grid size-7 shrink-0 place-items-center rounded-md border border-emerald-400/15 bg-emerald-400/[0.06] text-emerald-400">
            {icon ?? <Crosshair size={15} />}
          </div>

          <div className="min-w-0">
            <h2 className="truncate font-mono text-[10px] font-bold tracking-[1.8px] text-slate-200">
              {title}
            </h2>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {action}

          {collapsible && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setCollapsed((current) => !current)}
              aria-label={collapsed ? "Expand panel" : "Collapse panel"}
              aria-expanded={!collapsed}
              className="grid size-7 place-items-center rounded-md border border-white/[0.07] text-slate-500 transition-colors hover:border-emerald-400/30 hover:text-emerald-400"
            >
              <motion.span
                animate={{ rotate: collapsed ? -90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown size={15} />
              </motion.span>
            </motion.button>
          )}
        </div>
      </header>

      {/* PANEL CONTENT */}
      <motion.div
        initial={false}
        animate={{
          height: collapsed ? 0 : "auto",
          opacity: collapsed ? 0 : 1,
        }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="overflow-hidden"
        aria-hidden={collapsed}
      >
        <div className="panel-content relative min-w-0 p-4">{children}</div>
      </motion.div>

      {/* BOTTOM STATUS LINE */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-px w-1/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent" />
    </motion.section>
  );
}
