import { useEffect, useRef } from "react";
import type { ReactNode, KeyboardEvent } from "react";

import { AnimatePresence, motion } from "motion/react";

import { Activity, Crosshair, ScanLine, Shield, X } from "lucide-react";

interface Props {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function TacticalModal({ open, title, onClose, children }: Props) {
  const modalRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // ESCAPE KEY + INITIAL FOCUS
  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement as HTMLElement | null;

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }

      // BASIC FOCUS TRAP
      if (event.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        );

        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(focusTimer);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  function handleBackdropClick(event: React.MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="tactical-modal-backdrop"
          initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
          animate={{ opacity: 1, backdropFilter: "blur(8px)" }}
          exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
          transition={{ duration: 0.25 }}
          onMouseDown={handleBackdropClick}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#020807]/85 p-3 sm:p-6"
        >
          {/* BACKDROP RADAR EFFECT */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute left-1/2 top-1/2 size-[min(90vw,700px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-400/[0.07]"
            >
              <div className="absolute left-1/2 top-0 h-1/2 w-px origin-bottom bg-gradient-to-t from-emerald-400/20 to-transparent" />
            </motion.div>

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.07),transparent_65%)]" />
          </div>

          {/* MODAL CARD */}
          <motion.section
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="tactical-modal-title"
            tabIndex={-1}
            initial={{
              opacity: 0,
              scale: 0.88,
              y: 35,
              filter: "blur(12px)",
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              filter: "blur(0px)",
            }}
            exit={{
              opacity: 0,
              scale: 0.94,
              y: 20,
              filter: "blur(8px)",
            }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative my-auto w-full max-w-lg overflow-hidden rounded-xl border border-emerald-400/25 bg-[#091311] shadow-[0_0_70px_rgba(16,185,129,0.12)]"
          >
            {/* ANIMATED TOP BORDER */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="absolute left-0 right-0 top-0 z-20 h-[2px] origin-left bg-gradient-to-r from-emerald-500 via-emerald-200 to-transparent"
            />

            {/* CORNER MARKERS */}
            <div className="pointer-events-none absolute left-0 top-0 z-10 size-6 border-l border-t border-emerald-300/40" />
            <div className="pointer-events-none absolute right-0 top-0 z-10 size-6 border-r border-t border-emerald-300/40" />
            <div className="pointer-events-none absolute bottom-0 left-0 z-10 size-6 border-b border-l border-emerald-300/25" />
            <div className="pointer-events-none absolute bottom-0 right-0 z-10 size-6 border-b border-r border-emerald-300/25" />

            {/* MODAL HEADER */}
            <header className="relative flex items-center justify-between gap-3 border-b border-emerald-400/15 bg-emerald-400/[0.035] px-4 py-4 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="grid size-10 shrink-0 place-items-center rounded-lg border border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-400">
                  <Shield size={21} />
                </div>

                <div className="min-w-0">
                  <div className="mb-1 flex items-center gap-2">
                    <span className="font-mono text-[8px] tracking-[2px] text-emerald-400">
                      GHOST OPS / COMMAND
                    </span>

                    <Activity size={11} className="text-emerald-400" />
                  </div>

                  <h2
                    id="tactical-modal-title"
                    className="truncate font-mono text-xs font-bold tracking-[1.5px] text-white sm:text-sm"
                  >
                    {title}
                  </h2>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-all hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <X size={17} />
              </button>
            </header>

            {/* SCANNING BEAM */}
            <div className="relative h-px overflow-hidden bg-white/[0.04]">
              <motion.div
                animate={{ x: ["-100%", "400%"] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent"
              />
            </div>

            {/* MODAL CONTENT */}
            <div className="relative max-h-[75dvh] overflow-y-auto p-4 sm:p-5">
              <div className="pointer-events-none absolute right-4 top-4 text-emerald-400/[0.06]">
                <Crosshair size={65} strokeWidth={0.8} />
              </div>

              <div className="relative z-[1]">{children}</div>
            </div>

            {/* MODAL FOOTER */}
            <footer className="flex items-center justify-between gap-2 border-t border-white/[0.06] bg-black/20 px-4 py-3">
              <div className="flex items-center gap-2">
                <ScanLine size={12} className="text-emerald-400/70" />

                <span className="font-mono text-[8px] tracking-[1.5px] text-slate-500">
                  SECURE COMMAND INTERFACE
                </span>
              </div>

              <span className="font-mono text-[8px] tracking-widest text-emerald-400/70">
                LOCAL UI
              </span>
            </footer>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
