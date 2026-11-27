import { Award, Crosshair, Mountain, Shield, Lock } from "lucide-react";
import { achievements } from "../data/trainingData";

const icons = {
  shield: Shield,
  target: Crosshair,
  mountain: Mountain,
  lock: Lock,
};

export function Achievements() {
  return (
    <section className="rounded-xl border border-emerald-400/30 bg-[#071316]/95 p-3">
      <h2 className="mb-3 font-['Rajdhani'] text-base font-bold tracking-wider text-white">
        <Award className="mr-2 inline text-emerald-400" size={17} />
        ACHIEVEMENTS
      </h2>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {achievements.map((achievement) => {
          const Icon = icons[achievement.icon];
          return (
            <div
              key={achievement.id}
              className="rounded-lg border border-white/10 bg-black/20 p-3 text-center"
            >
              <Icon
                size={28}
                className={`mx-auto mb-2 ${achievement.unlocked ? "text-emerald-400" : "text-slate-600"}`}
              />
              <p className="text-[10px] font-bold text-slate-200">
                {achievement.title}
              </p>
              <p className="mt-1 text-[9px] text-slate-500">
                {achievement.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
