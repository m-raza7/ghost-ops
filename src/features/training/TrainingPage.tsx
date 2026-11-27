import { TrainingHeader } from "./components/TrainingHeader";
import { OperatorProfile } from "./components/OperatorProfile";
import { TrainingStats } from "./components/TrainingStats";
import { TrainingModules } from "./components/TrainingModules";
import { CurrentTraining } from "./components/CurrentTraining";
import { TrainingSchedule } from "./components/TrainingSchedule";
import { Achievements } from "./components/Achievements";
import { Certifications } from "./components/Certifications";

export function TrainingPage() {
  return (
    <main className="relative min-h-full overflow-hidden bg-[#061013] text-slate-100">
      {/* TACTICAL BACKGROUND */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(52,211,153,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(52,211,153,.35) 1px,transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1800px] flex-col gap-4 p-3 sm:p-4 xl:p-5">
        <TrainingHeader />

        <div className="grid grid-cols-1 items-start gap-4 2xl:grid-cols-[1.45fr_.85fr]">
          <OperatorProfile />
          <TrainingStats />
        </div>

        <div className="grid grid-cols-1 items-start gap-4 2xl:grid-cols-[1.65fr_.85fr]">
          <TrainingModules />

          <div className="flex flex-col gap-3">
            <CurrentTraining />
            <TrainingSchedule />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <Achievements />
          <Certifications />
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 py-3 font-mono text-[8px] tracking-widest text-slate-600">
          <span>GHOST OPS // TRAINING DIVISION</span>
          <span>OPERATOR: ALPHA-01 // TRAINING MODE ACTIVE</span>
        </footer>
      </div>
    </main>
  );
}
