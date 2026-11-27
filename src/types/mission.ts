export type MissionStatus = "pending" | "active" | "completed";

export interface MissionObjective {
  id: string;
  title: string;
  completed: boolean;
}

export interface Mission {
  id: string;
  title: string;
  category: string;
  description: string;
  status: MissionStatus;
  objectives: MissionObjective[];
  createdAt: string;
}
