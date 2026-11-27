import { useState } from "react";
import {
  Backpack,
  Box,
  BriefcaseMedical,
  Check,
  Crosshair,
  Headphones,
  Radio,
  Shield,
  Target,
  Users,
  Plane,
} from "lucide-react";

import type { LoadoutTab } from "../../../types/planner";
import { usePlannerStore } from "../../../store/plannerStore";

const equipmentIcons = {
  rifle: Crosshair,
  pistol: Target,
  armor: Shield,
  helmet: Headphones,
  drone: Plane,
  medical: BriefcaseMedical,
  radio: Radio,
  backpack: Backpack,
};

export function ResourcesLoadout() {
  const [tab, setTab] = useState<LoadoutTab>("Loadout");
  const loadout = usePlannerStore((state) => state.loadout);
  const toggleItem = usePlannerStore((state) => state.toggleLoadoutItem);

  const tabs: LoadoutTab[] = ["Loadout", "Team", "Assets"];

  return (
    <section className="rounded-xl border border-emerald-400/40 bg-[#061315]/95">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-400/20 px-4 py-3">
        <div className="flex items-center gap-2">
          <Box size={19} className="text-emerald-400" />
          <h2 className="font-['Rajdhani'] text-base font-bold tracking-wider text-white">
            RESOURCES & LOADOUT
          </h2>
        </div>

        <div className="flex rounded-md border border-white/10 p-0.5">
          {tabs.map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setTab(item)}
              className={`rounded px-2 py-1 text-[9px] ${
                tab === item
                  ? "bg-emerald-400 text-black"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-4">
        {tab === "Loadout" &&
          loadout.map((item) => {
            const Icon =
              equipmentIcons[item.icon as keyof typeof equipmentIcons] ?? Box;

            return (
              <button
                type="button"
                key={item.id}
                onClick={() => toggleItem(item.id)}
                aria-pressed={item.selected}
                className={`relative flex min-h-24 flex-col items-center justify-center gap-2 rounded-lg border p-2 transition ${
                  item.selected
                    ? "border-emerald-400/50 bg-emerald-400/[0.07]"
                    : "border-white/10 bg-white/[0.02] opacity-60 hover:opacity-100"
                }`}
              >
                {item.selected && (
                  <span className="absolute right-2 top-2 text-emerald-400">
                    <Check size={12} />
                  </span>
                )}
                <Icon size={25} className="text-slate-300" />
                <span className="text-[10px] text-slate-200">{item.name}</span>
                <span className="font-mono text-[8px] text-slate-500">
                  {item.category.toUpperCase()}
                </span>
              </button>
            );
          })}

        {tab === "Team" && (
          <>
            {[
              "ALPHA-01 / Commander",
              "ALPHA-02 / Recon",
              "ALPHA-03 / Support",
              "ALPHA-04 / Medic",
            ].map((member) => (
              <div
                key={member}
                className="flex min-h-20 items-center gap-2 rounded-lg border border-emerald-400/20 bg-white/[0.025] p-3"
              >
                <Users size={20} className="text-emerald-400" />
                <span className="text-[10px] text-slate-200">{member}</span>
              </div>
            ))}
          </>
        )}

        {tab === "Assets" && (
          <>
            {[
              ["Vehicles", "02 AVAILABLE"],
              ["Communication kits", "04 READY"],
              ["Medical supplies", "08 UNITS"],
              ["Field equipment", "12 ITEMS"],
            ].map(([name, status]) => (
              <div
                key={name}
                className="flex min-h-20 flex-col justify-center gap-2 rounded-lg border border-emerald-400/20 bg-white/[0.025] p-3"
              >
                <div className="flex items-center gap-2">
                  <BriefcaseMedical size={18} className="text-emerald-400" />
                  <span className="text-[10px] text-slate-200">{name}</span>
                </div>
                <span className="font-mono text-[8px] text-emerald-400">
                  {status}
                </span>
              </div>
            ))}
          </>
        )}
      </div>

      <p className="px-3 pb-3 font-mono text-[8px] text-slate-500">
        {tab === "Loadout"
          ? `${loadout.filter((item) => item.selected).length} EQUIPMENT ITEMS SELECTED`
          : `${tab.toUpperCase()} / LOCAL PLANNER DATA`}
      </p>
    </section>
  );
}
