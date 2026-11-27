import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type { Mission } from "../types/mission";

interface MissionState {
  missions: Mission[];

  toggleObjective: (missionId: string, objectiveId: string) => void;
  addMission: (mission: Mission) => void;
  deleteMission: (missionId: string) => void;
  resetMission: (missionId: string) => void;
}

const initialMissions: Mission[] = [
  {
    id: "mission-iron-resolve",
    title: "Iron Resolve",
    category: "Daily Ops",
    description: "Build endurance, focus, and consistency.",
    status: "active",
    createdAt: new Date().toISOString(),
    objectives: [
      {
        id: "obj-1",
        title: "Complete a 20-minute brisk walk",
        completed: false,
      },
      {
        id: "obj-2",
        title: "Complete 3 sets of push-ups",
        completed: false,
      },
      {
        id: "obj-3",
        title: "Complete a 3-minute plank",
        completed: false,
      },
      {
        id: "obj-4",
        title: "Write a short progress note",
        completed: true,
      },
    ],
  },
];

export const useMissionStore = create<MissionState>()(
  persist(
    (set) => ({
      missions: initialMissions,

      // Toggle an objective and automatically update mission status
      toggleObjective: (missionId, objectiveId) =>
        set((state) => ({
          missions: state.missions.map((mission) => {
            if (mission.id !== missionId) {
              return mission;
            }

            const updatedObjectives = mission.objectives.map((objective) =>
              objective.id === objectiveId
                ? {
                    ...objective,
                    completed: !objective.completed,
                  }
                : objective,
            );

            const allCompleted =
              updatedObjectives.length > 0 &&
              updatedObjectives.every((objective) => objective.completed);

            return {
              ...mission,
              objectives: updatedObjectives,
              status: allCompleted ? "completed" : "active",
            };
          }),
        })),

      // Add a new mission
      addMission: (mission) =>
        set((state) => ({
          missions: [
            {
              ...mission,
              createdAt: mission.createdAt || new Date().toISOString(),
            },
            ...state.missions,
          ],
        })),

      // Delete a mission
      deleteMission: (missionId) =>
        set((state) => ({
          missions: state.missions.filter(
            (mission) => mission.id !== missionId,
          ),
        })),

      // Reset all objectives in a mission
      resetMission: (missionId) =>
        set((state) => ({
          missions: state.missions.map((mission) =>
            mission.id !== missionId
              ? mission
              : {
                  ...mission,
                  status: "active",
                  objectives: mission.objectives.map((objective) => ({
                    ...objective,
                    completed: false,
                  })),
                },
          ),
        })),
    }),
    {
      name: "ghost-ops-missions",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
