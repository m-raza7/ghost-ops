import { useState } from "react";
import { NavLink } from "react-router-dom";

import { AnimatePresence, motion } from "motion/react";

import {
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Radio,
  Activity,
  LockKeyhole,
  Command,
  Radar,
  X,
} from "lucide-react";

import { navigation } from "../../config/navigation";
import { useLayoutStore } from "../../store/layoutStore";

export function Sidebar() {
  const collapsed = useLayoutStore((state) => state.sidebarCollapsed);
  const mobileOpen = useLayoutStore((state) => state.mobileSidebarOpen);

  const closeMobileSidebar = useLayoutStore(
    (state) => state.closeMobileSidebar,
  );

  const toggleSidebar = useLayoutStore((state) => state.toggleSidebar);

  const [hoveredPath, setHoveredPath] = useState<string | null>(null);

  // Mobile navigation is always expanded.
  const isCollapsed = collapsed && !mobileOpen;

  return (
    <>
      {/* MOBILE BACKDROP */}

      <AnimatePresence>
        {mobileOpen && (
          <motion.button
            type="button"
            aria-label="Close navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMobileSidebar}
            className="fixed inset-x-0 top-[58px] bottom-[76px] z-[30] cursor-default bg-black/70 backdrop-blur-sm md:hidden"
          />
        )}
      </AnimatePresence>

      {/* TACTICAL SIDEBAR */}

      <motion.aside
        initial={false}
        animate={{
          width: isCollapsed ? 76 : 250,
          x: mobileOpen ? 0 : undefined,
        }}
        transition={{
          width: {
            duration: 0.35,
            ease: [0.22, 1, 0.36, 1],
          },
          x: {
            duration: 0.3,
            ease: [0.22, 1, 0.36, 1],
          },
        }}
        className={`
          sidebar
          fixed left-0 top-[58px] bottom-[76px] z-[40]
          flex flex-col overflow-hidden
          border-r border-emerald-400/15
          bg-[#071014]/95
          shadow-[10px_0_35px_rgba(0,0,0,0.4)]
          backdrop-blur-2xl
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          md:relative md:inset-auto md:z-10
          md:bottom-auto md:h-full md:translate-x-0
          md:shrink-0
        `}
      >
        {/* BACKGROUND EFFECTS */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -left-24 top-20 size-52 rounded-full bg-emerald-500/[0.04] blur-[90px]" />

          <div className="absolute bottom-20 right-0 size-32 rounded-full bg-emerald-400/[0.04] blur-[70px]" />

          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(120,220,150,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(120,220,150,.3) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />
        </div>

        {/* SIDEBAR HEADER */}

        <div className="relative flex h-16 shrink-0 items-center justify-between border-b border-white/[0.07] px-4">
          <AnimatePresence mode="wait">
            {!isCollapsed && (
              <motion.div
                key="navigation-title"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                className="flex items-center gap-2.5"
              >
                <Radar size={20} className="text-emerald-400" />

                <div>
                  <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[2px] text-slate-100">
                    OPERATIONS
                  </h2>

                  <p className="font-mono text-[8px] tracking-[1.5px] text-slate-500">
                    COMMAND INTERFACE
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mx-auto"
            >
              <Radar size={22} className="text-emerald-400" />
            </motion.div>
          )}

          {/* MOBILE CLOSE */}

          <button
            type="button"
            onClick={closeMobileSidebar}
            aria-label="Close sidebar"
            className="grid size-8 shrink-0 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-white/5 hover:text-emerald-300 md:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* NAVIGATION */}

        <nav
          aria-label="Main navigation"
          className="relative flex-1 space-y-2 overflow-x-hidden overflow-y-auto px-3 py-5"
        >
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-4 flex items-center justify-between px-2"
            >
              <span className="font-mono text-[9px] tracking-[2px] text-slate-500">
                MAIN MODULES
              </span>

              <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            </motion.div>
          )}

          {navigation.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              title={isCollapsed ? label : undefined}
              onClick={closeMobileSidebar}
              onMouseEnter={() => setHoveredPath(path)}
              onMouseLeave={() => setHoveredPath(null)}
              className={({ isActive }) => `
                group relative flex min-h-[48px]
                items-center gap-3 overflow-hidden
                rounded-lg border px-3
                transition-colors duration-200
                ${
                  isActive
                    ? "border-emerald-400/25 bg-emerald-400/[0.10] text-emerald-300 shadow-[inset_0_0_20px_rgba(52,211,153,0.035)]"
                    : "border-transparent text-slate-400 hover:border-white/[0.08] hover:bg-white/[0.04] hover:text-slate-100"
                }
                ${isCollapsed ? "justify-center px-0" : ""}
              `}
            >
              {({ isActive }) => (
                <>
                  {/* ACTIVE INDICATOR */}

                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                      className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-emerald-400 shadow-[0_0_12px_#34d399]"
                    />
                  )}

                  {/* HOVER LIGHT */}

                  <motion.div
                    initial={false}
                    animate={{
                      opacity: hoveredPath === path && !isActive ? 1 : 0,
                    }}
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-emerald-400/[0.08] to-transparent"
                  />

                  {/* ICON */}

                  <motion.div
                    animate={isActive ? { scale: 1.05 } : { scale: 1 }}
                    whileHover={{ scale: 1.13 }}
                    transition={{ duration: 0.2 }}
                    className="relative z-10 shrink-0"
                  >
                    <Icon
                      size={21}
                      strokeWidth={isActive ? 2.1 : 1.7}
                      className={
                        isActive
                          ? "text-emerald-400"
                          : "transition-colors group-hover:text-emerald-300"
                      }
                    />
                  </motion.div>

                  {/* NAVIGATION LABEL */}

                  <AnimatePresence mode="wait">
                    {!isCollapsed && (
                      <motion.span
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -8 }}
                        transition={{ duration: 0.2 }}
                        className="relative z-10 flex-1 truncate font-['Rajdhani'] text-[14px] font-semibold tracking-[0.7px]"
                      >
                        {label}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {/* ACTIVE STATUS */}

                  {isActive && !isCollapsed && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="relative z-10 size-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]"
                    />
                  )}

                  {/* COLLAPSED TOOLTIP */}

                  {isCollapsed && hoveredPath === path && (
                    <span className="pointer-events-none absolute left-[calc(100%+12px)] z-50 whitespace-nowrap rounded-md border border-emerald-400/20 bg-[#0b171b] px-3 py-2 font-mono text-[10px] tracking-wider text-emerald-300 shadow-xl">
                      {label}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* SYSTEM STATUS */}

        <div className="relative shrink-0 border-t border-white/[0.08] p-3">
          {!isCollapsed ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] tracking-[1.5px] text-slate-500">
                  SYSTEM STATUS
                </span>

                <Activity size={15} className="text-emerald-400" />
              </div>

              <div className="rounded-lg border border-emerald-400/15 bg-emerald-400/[0.04] p-3">
                <div className="mb-2 flex items-center gap-2">
                  <motion.span
                    animate={{ opacity: [1, 0.35, 1] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                    className="size-2 rounded-full bg-emerald-400 shadow-[0_0_9px_#34d399]"
                  />

                  <span className="font-mono text-[10px] font-bold tracking-wider text-emerald-300">
                    INTERFACE READY
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[9px] text-slate-500">
                    <LockKeyhole size={11} />
                    LOCAL INTERFACE
                  </div>

                  <ShieldCheck size={15} className="text-emerald-400" />
                </div>
              </div>

              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-1.5">
                  <Command size={12} className="text-slate-600" />

                  <span className="font-mono text-[8px] text-slate-600">
                    GHOST OPS
                  </span>
                </div>

                <span className="font-mono text-[8px] text-slate-600">
                  v1.0.0
                </span>
              </div>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center gap-4 py-2">
              <motion.div
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <Radio size={19} className="text-emerald-400" />
              </motion.div>

              <ShieldCheck size={18} className="text-slate-500" />
            </div>
          )}
        </div>

        {/* DESKTOP COLLAPSE CONTROL */}

        <div className="relative hidden shrink-0 justify-end border-t border-white/[0.06] p-2 md:flex">
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="grid size-9 place-items-center rounded-lg text-slate-500 transition-all hover:bg-emerald-400/10 hover:text-emerald-300"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>
      </motion.aside>
    </>
  );
}
