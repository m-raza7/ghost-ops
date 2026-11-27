export type TeamId = "alpha" | "bravo" | "charlie" | "delta";

export type OperatorStatus =
  | "available"
  | "training"
  | "deployed"
  | "leave"
  | "inactive";

export type CourseStatus = "enrolled" | "in-progress" | "completed" | "pending";

export type AssignmentClassification =
  | "standard"
  | "restricted"
  | "confidential"
  | "top-secret";

export type AssignmentStatus = "planned" | "active" | "completed";

export interface OperatorCourse {
  id: string;
  name: string;
  status: CourseStatus;
  progress: number;
}

export interface Operator {
  id: string;
  callsign: string;
  name: string;
  rank: string;
  teamId: TeamId;
  specialization: string;
  status: OperatorStatus;
  courses: OperatorCourse[];
  joinedAt: string;
}

export interface Team {
  id: TeamId;
  name: string;
  code: string;
  role: string;
  description: string;
  accent: string;
  commander: string;
  motto: string;
}

export interface TeamAssignment {
  id: string;
  title: string;
  teamId: TeamId;
  classification: AssignmentClassification;
  status: AssignmentStatus;
  date: string;
  description: string;
}

export interface TrainingRecord {
  id: string;
  operatorId: string;
  courseName: string;
  status: CourseStatus;
  progress: number;
  startedAt?: string;
  completedAt?: string;
}

export interface TeamStats {
  totalOperators: number;
  availableOperators: number;
  deployedOperators: number;
  trainingOperators: number;
  activeAssignments: number;
  completedAssignments: number;
}
