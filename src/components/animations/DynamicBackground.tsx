import { AnimatePresence, motion } from "motion/react";

interface Props {
  background: string;
  overlay: number;
}

export function DynamicBackground({ background, overlay }: Props) {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 isolate overflow-hidden bg-[#050b0c]"
      aria-hidden="true"
    >
      {/* ENVIRONMENT BACKGROUND */}
      <AnimatePresence mode="sync">
        <motion.div
          key={background}
          initial={{ opacity: 0, scale: 1.12, filter: "blur(8px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 1.04, filter: "blur(4px)" }}
          transition={{
            opacity: { duration: 1.2 },
            scale: { duration: 5, ease: "linear" },
            filter: { duration: 1.2 },
          }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${background}")` }}
        />
      </AnimatePresence>

      {/* DARK ENVIRONMENT OVERLAY */}
      <motion.div
        className="absolute inset-0 bg-[#06100e]"
        animate={{ opacity: overlay }}
        transition={{ duration: 0.8 }}
      />

      {/* COLOR AMBIENCE */}
      <motion.div
        animate={{
          opacity: [0.12, 0.22, 0.12],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-1/4 top-0 size-[70%] rounded-full bg-emerald-500/10 blur-[130px]"
      />

      <motion.div
        animate={{
          opacity: [0.08, 0.16, 0.08],
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-1/3 -right-1/4 size-[65%] rounded-full bg-cyan-500/[0.08] blur-[140px]"
      />

      {/* HUD GRID */}
      <div
        className="absolute inset-0 opacity-[0.075]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(110,231,183,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(110,231,183,0.35) 1px, transparent 1px)",
          backgroundSize: "45px 45px",
          maskImage: "linear-gradient(to bottom, black, transparent 90%)",
        }}
      />

      {/* MOVING SCAN LINE */}
      <motion.div
        animate={{ y: ["-10vh", "110vh"] }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent shadow-[0_0_15px_rgba(52,211,153,0.25)]"
      />

      {/* SCANLINE TEXTURE */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0px, transparent 3px, rgba(255,255,255,0.12) 4px)",
        }}
      />

      {/* EDGE VIGNETTE */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(0,0,0,0.45)_100%)]" />

      {/* BOTTOM FADE */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050b0c] to-transparent" />

      {/* TOP FADE */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#050b0c]/50 to-transparent" />
    </div>
  );
}
