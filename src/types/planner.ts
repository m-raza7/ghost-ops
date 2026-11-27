export type TaskStatus = "pending" | "in-progress" | "completed";
export type MissionPriority = "Low" | "Medium" | "High";
export type CalendarView = "Month" | "Week" | "Agenda";
export type LoadoutTab = "Loadout" | "Team" | "Assets";

export interface PlannerTask {
  id: string;
  title: string;
  status: TaskStatus;
  dueLabel?: string;
}

export interface PlannerGoal {
  id: string;
  title: string;
  progress: number;
}

export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  status: TaskStatus;
}

export interface LoadoutItem {
  id: string;
  name: string;
  category: string;
  icon: string;
  selected: boolean;
}

export interface PlannerMission {
  title: string;
  code: string;
  category: string;
  dueDate: string;
  priority: MissionPriority;
  status: string;
  description: string;
}
