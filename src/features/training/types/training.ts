export type TrainingFilter = "All" | "In Progress" | "Completed";

export interface TrainingModule {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  progress: number;
  icon: "combat" | "target" | "mountain" | "laptop" | "drone" | "simulation";
  status: "In Progress" | "Completed" | "Locked";
}

export interface TrainingScheduleItem {
  id: string;
  day: string;
  title: string;
  completed: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: "shield" | "target" | "mountain" | "lock";
  unlocked: boolean;
}
