import type {
  Achievement,
  TrainingModule,
  TrainingScheduleItem,
} from "../types/training";

export const trainingModules: TrainingModule[] = [
  {
    id: "combat",
    title: "Tactical Combat",
    description: "Movement, Cover, Engage",
    category: "Combat",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=700",
    progress: 75,
    icon: "combat",
    status: "In Progress",
  },
  {
    id: "marksmanship",
    title: "Marksmanship",
    description: "Aim, Accuracy, Weapon Control",
    category: "Precision",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=700",
    progress: 60,
    icon: "target",
    status: "In Progress",
  },
  {
    id: "survival",
    title: "Survival Skills",
    description: "Wilderness, Navigation, Endurance",
    category: "Field Skills",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700",
    progress: 50,
    icon: "mountain",
    status: "In Progress",
  },
  {
    id: "cyber",
    title: "Cyber Ops",
    description: "Recon, Security, Ethical Hacking",
    category: "Intelligence",
    image: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=700",
    progress: 70,
    icon: "laptop",
    status: "In Progress",
  },
  {
    id: "drone",
    title: "Drone Operations",
    description: "UAV Control, Recon, Mapping",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=700",
    progress: 40,
    icon: "drone",
    status: "In Progress",
  },
  {
    id: "simulation",
    title: "Mission Simulation",
    description: "Real-world Scenario Training",
    category: "Simulation",
    image: "https://images.unsplash.com/photo-1506947411487-a56738267384?w=700",
    progress: 90,
    icon: "simulation",
    status: "In Progress",
  },
];

export const trainingSchedule: TrainingScheduleItem[] = [
  { id: "1", day: "Today", title: "Urban Tactics (CQB)", completed: true },
  {
    id: "2",
    day: "Tomorrow",
    title: "Marksmanship – Live Fire",
    completed: false,
  },
  { id: "3", day: "Fri", title: "Survival – Field Exercise", completed: false },
  {
    id: "4",
    day: "Sat",
    title: "Mission Simulation – Alpha",
    completed: false,
  },
];

export const achievements: Achievement[] = [
  {
    id: "first-drill",
    title: "First Drill",
    description: "Completed",
    icon: "shield",
    unlocked: true,
  },
  {
    id: "sharp-shooter",
    title: "Sharp Shooter",
    description: "80%+ Accuracy",
    icon: "target",
    unlocked: true,
  },
  {
    id: "survivor",
    title: "Survivor",
    description: "5 km Endurance",
    icon: "mountain",
    unlocked: true,
  },
  {
    id: "mission-pro",
    title: "Mission Pro",
    description: "Complete 3 Missions",
    icon: "lock",
    unlocked: false,
  },
];
