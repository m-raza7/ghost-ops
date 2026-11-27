import { create } from "zustand";
import { persist } from "zustand/middleware";

import type {
  PlannerGoal,
  PlannerTask,
  TimelineEvent,
  LoadoutItem,
  PlannerMission,
} from "../types/planner";

interface PlannerState {
  mission: PlannerMission;
  tasks: PlannerTask[];
  goals: PlannerGoal[];
  timeline: TimelineEvent[];
  loadout: LoadoutItem[];

  addTask: (title: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;

  addGoal: (title: string) => void;
  updateGoal: (id: string, progress: number) => void;

  addTimelineEvent: (time: string, title: string) => void;
  toggleLoadoutItem: (id: string) => void;
}

const initialTasks: PlannerTask[] = [
  { id: "t1", title: "Analyze intel reports", status: "completed" },
  { id: "t2", title: "Prepare mission loadout", status: "completed" },
  { id: "t3", title: "Plan route & extraction", status: "in-progress" },
  {
    id: "t4",
    title: "Team briefing",
    status: "pending",
    dueLabel: "Today, 18:00",
  },
  {
    id: "t5",
    title: "Final equipment check",
    status: "pending",
    dueLabel: "Tomorrow, 09:00",
  },
];

const initialGoals: PlannerGoal[] = [
  { id: "g1", title: "Complete Tactical Training", progress: 80 },
  { id: "g2", title: "Improve Physical Endurance", progress: 60 },
  { id: "g3", title: "Build Cyber Ops Skills", progress: 45 },
  { id: "g4", title: "Prepare for Next Mission", progress: 75 },
];

const initialTimeline: TimelineEvent[] = [
  {
    id: "e1",
    time: "08:00",
    title: "Team Assemble & Briefing",
    status: "completed",
  },
  {
    id: "e2",
    time: "09:00",
    title: "Recon & Route Confirmation",
    status: "completed",
  },
  {
    id: "e3",
    time: "11:00",
    title: "Move to Operation Zone",
    status: "in-progress",
  },
  {
    id: "e4",
    time: "14:00",
    title: "Execute Primary Objective",
    status: "pending",
  },
  { id: "e5", time: "16:00", title: "Extraction & Debrief", status: "pending" },
];

const initialLoadout: LoadoutItem[] = [
  {
    id: "l1",
    name: "M4A1",
    category: "Primary",
    icon: "rifle",
    selected: true,
  },
  {
    id: "l2",
    name: "Glock 19",
    category: "Secondary",
    icon: "pistol",
    selected: true,
  },
  {
    id: "l3",
    name: "Plate Carrier",
    category: "Armor",
    icon: "armor",
    selected: true,
  },
  {
    id: "l4",
    name: "Ops Helmet",
    category: "Headgear",
    icon: "helmet",
    selected: true,
  },
  {
    id: "l5",
    name: "Recon UAV",
    category: "Drone",
    icon: "drone",
    selected: false,
  },
  {
    id: "l6",
    name: "IFAK Kit",
    category: "Medical",
    icon: "medical",
    selected: true,
  },
  {
    id: "l7",
    name: "Secure Radio",
    category: "Comms",
    icon: "radio",
    selected: true,
  },
  {
    id: "l8",
    name: "Mission Pack",
    category: "Gear",
    icon: "backpack",
    selected: true,
  },
];

export const usePlannerStore = create<PlannerState>()(
  persist(
    (set) => ({
      mission: {
        title: "Iron Resolve",
        code: "OP-01",
        category: "Rescue & Recover",
        dueDate: "28 Nov, 2026",
        priority: "High",
        status: "ACTIVE",
        description: "Complete the assigned mission objectives.",
      },

      tasks: initialTasks,
      goals: initialGoals,
      timeline: initialTimeline,
      loadout: initialLoadout,

      addTask: (title) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              id: crypto.randomUUID(),
              title,
              status: "pending",
            },
          ],
        })),

      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) => ({
            ...task,
            status:
              task.id === id
                ? task.status === "completed"
                  ? "pending"
                  : "completed"
                : task.status,
          })),
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),

      addGoal: (title) =>
        set((state) => ({
          goals: [
            ...state.goals,
            {
              id: crypto.randomUUID(),
              title,
              progress: 0,
            },
          ],
        })),

      updateGoal: (id, progress) =>
        set((state) => ({
          goals: state.goals.map((goal) =>
            goal.id === id
              ? { ...goal, progress: Math.max(0, Math.min(100, progress)) }
              : goal,
          ),
        })),

      addTimelineEvent: (time, title) =>
        set((state) => ({
          timeline: [
            ...state.timeline,
            {
              id: crypto.randomUUID(),
              time,
              title,
              status: "pending",
            },
          ],
        })),

      toggleLoadoutItem: (id) =>
        set((state) => ({
          loadout: state.loadout.map((item) =>
            item.id === id ? { ...item, selected: !item.selected } : item,
          ),
        })),
    }),
    {
      name: "ghost-ops-planner",
    },
  ),
);
