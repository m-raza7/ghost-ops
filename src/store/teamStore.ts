import { create } from "zustand";
import { persist } from "zustand/middleware";

import {
  initialAssignments,
  initialOperators,
  initialTeams,
} from "../features/teams/data/teamsData";

import type {
  Operator,
  OperatorStatus,
  Team,
  TeamAssignment,
  TeamId,
  AssignmentStatus,
} from "../features/teams/types/team";

interface TeamState {
  teams: Team[];
  operators: Operator[];
  assignments: TeamAssignment[];

  addOperator: (operator: Operator) => void;
  updateOperator: (id: string, updates: Partial<Operator>) => void;
  transferOperator: (id: string, teamId: TeamId) => void;
  updateOperatorStatus: (id: string, status: OperatorStatus) => void;
  removeOperator: (id: string) => void;

  addAssignment: (assignment: TeamAssignment) => void;
  updateAssignment: (id: string, updates: Partial<TeamAssignment>) => void;
  updateAssignmentStatus: (id: string, status: AssignmentStatus) => void;
  removeAssignment: (id: string) => void;

  resetTeamData: () => void;
}

export const useTeamStore = create<TeamState>()(
  persist(
    (set) => ({
      teams: initialTeams,
      operators: initialOperators,
      assignments: initialAssignments,

      // OPERATORS

      addOperator: (operator) =>
        set((state) => {
          const alreadyExists = state.operators.some(
            (item) => item.id === operator.id,
          );

          if (alreadyExists) return state;

          return {
            operators: [...state.operators, operator],
          };
        }),

      updateOperator: (id, updates) =>
        set((state) => ({
          operators: state.operators.map((operator) =>
            operator.id === id
              ? { ...operator, ...updates, id: operator.id }
              : operator,
          ),
        })),

      transferOperator: (id, teamId) =>
        set((state) => ({
          operators: state.operators.map((operator) =>
            operator.id === id ? { ...operator, teamId } : operator,
          ),
        })),

      updateOperatorStatus: (id, status) =>
        set((state) => ({
          operators: state.operators.map((operator) =>
            operator.id === id ? { ...operator, status } : operator,
          ),
        })),

      removeOperator: (id) =>
        set((state) => ({
          operators: state.operators.filter((operator) => operator.id !== id),
        })),

      // ASSIGNMENTS

      addAssignment: (assignment) =>
        set((state) => {
          const alreadyExists = state.assignments.some(
            (item) => item.id === assignment.id,
          );

          if (alreadyExists) return state;

          return {
            assignments: [...state.assignments, assignment],
          };
        }),

      updateAssignment: (id, updates) =>
        set((state) => ({
          assignments: state.assignments.map((assignment) =>
            assignment.id === id
              ? { ...assignment, ...updates, id: assignment.id }
              : assignment,
          ),
        })),

      updateAssignmentStatus: (id, status) =>
        set((state) => ({
          assignments: state.assignments.map((assignment) =>
            assignment.id === id ? { ...assignment, status } : assignment,
          ),
        })),

      removeAssignment: (id) =>
        set((state) => ({
          assignments: state.assignments.filter(
            (assignment) => assignment.id !== id,
          ),
        })),

      // RESET DEMO DATA

      resetTeamData: () =>
        set({
          teams: initialTeams,
          operators: initialOperators,
          assignments: initialAssignments,
        }),
    }),
    {
      name: "ghost-ops-teams",
      version: 2,
    },
  ),
);
