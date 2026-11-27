import {
  Activity,
  AppWindow,
  BookOpen,
  BrainCircuit,
  Crosshair,
  Layers3,
  Map,
  MessageSquare,
  NotebookText,
  Radio,
  Settings,
  UsersRound,
  Wrench,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export interface NavigationItem {
  label: string;
  path: string;
  icon: LucideIcon;
  code: string;
  description: string;
}

export const navigation: NavigationItem[] = [
  {
    label: "Operations",
    path: "/",
    icon: Crosshair,
    code: "01",
    description: "Command Interface",
  },
  {
    label: "Comms",
    path: "/comms",
    icon: Radio,
    code: "02",
    description: "Tactical Communications",
  },
  {
    label: "Ghost (AI)",
    path: "/ghost-ai",
    icon: BrainCircuit,
    code: "03",
    description: "Tactical AI Assistant",
  },
  {
    label: "Intel",
    path: "/intel",
    icon: Layers3,
    code: "04",
    description: "Intelligence Center",
  },
  {
    label: "Training",
    path: "/training",
    icon: Activity,
    code: "05",
    description: "Operator Training",
  },
  {
    label: "Planner",
    path: "/planner",
    icon: BookOpen,
    code: "06",
    description: "Mission Planning",
  },
  {
    label: "Maps",
    path: "/maps",
    icon: Map,
    code: "07",
    description: "Tactical Mapping",
  },
  {
    label: "Notes",
    path: "/notes",
    icon: NotebookText,
    code: "08",
    description: "Field Notes",
  },
  {
    label: "Teams",
    path: "/teams",
    icon: UsersRound,
    code: "09",
    description: "Unit Command Center",
  },
  {
    label: "Tools",
    path: "/tools",
    icon: Wrench,
    code: "10",
    description: "Operational Tools",
  },
  {
    label: "Apps",
    path: "/apps",
    icon: AppWindow,
    code: "11",
    description: "Application Center",
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
    code: "12",
    description: "System Configuration",
  },
  {
    label: "Media",
    path: "/media",
    icon: MessageSquare,
    code: "13",
    description: "Media Center",
  },
];

export const primaryNavigation: NavigationItem[] = navigation.slice(0, 8);

export const secondaryNavigation: NavigationItem[] = navigation.slice(8);
