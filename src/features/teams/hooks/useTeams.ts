import { useMemo } from "react";

import { useTeamStore } from "../../../store/teamStore";

import type {
  Operator,
  OperatorStatus,
  Team,
  TeamAssignment,
  TeamId,
  AssignmentStatus,
} from "../types/team";

interface UseTeamsOptions {
  selectedTeamId?: TeamId;
  search?: string;
  statusFilter?: OperatorStatus | "all";
}

export function useTeams(options: UseTeamsOptions = {}) {
  const { selectedTeamId, search = "", statusFilter = "all" } = options;

  // --------------------------------------------------
  // STORE DATA
  // --------------------------------------------------

  const teams = useTeamStore((state) => state.teams);
  const operators = useTeamStore((state) => state.operators);
  const assignments = useTeamStore((state) => state.assignments);

  // --------------------------------------------------
  // STORE ACTIONS
  // --------------------------------------------------

  const addOperator = useTeamStore((state) => state.addOperator);
  const updateOperator = useTeamStore((state) => state.updateOperator);
  const transferOperator = useTeamStore((state) => state.transferOperator);
  const updateOperatorStatus = useTeamStore(
    (state) => state.updateOperatorStatus,
  );
  const removeOperator = useTeamStore((state) => state.removeOperator);

  const addAssignment = useTeamStore((state) => state.addAssignment);
  const updateAssignment = useTeamStore((state) => state.updateAssignment);
  const updateAssignmentStatus = useTeamStore(
    (state) => state.updateAssignmentStatus,
  );
  const removeAssignment = useTeamStore((state) => state.removeAssignment);

  // --------------------------------------------------
  // SELECTED TEAM
  // --------------------------------------------------

  const selectedTeam = useMemo(
    () => teams.find((team) => team.id === selectedTeamId) ?? teams[0] ?? null,
    [teams, selectedTeamId],
  );

  // --------------------------------------------------
  // SELECTED TEAM PERSONNEL
  // --------------------------------------------------

  const teamOperators = useMemo(
    () =>
      selectedTeam
        ? operators.filter((operator) => operator.teamId === selectedTeam.id)
        : [],
    [operators, selectedTeam],
  );

  // --------------------------------------------------
  // PERSONNEL SEARCH AND FILTER
  // --------------------------------------------------

  const filteredOperators = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return teamOperators.filter((operator) => {
      const searchableText = [
        operator.id,
        operator.name,
        operator.callsign,
        operator.rank,
        operator.specialization,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !normalizedSearch || searchableText.includes(normalizedSearch);

      const matchesStatus =
        statusFilter === "all" || operator.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [teamOperators, search, statusFilter]);

  // --------------------------------------------------
  // GLOBAL PERSONNEL STATISTICS
  // --------------------------------------------------

  const personnelStats = useMemo(
    () => ({
      total: operators.length,
      available: operators.filter((operator) => operator.status === "available")
        .length,
      training: operators.filter((operator) => operator.status === "training")
        .length,
      deployed: operators.filter((operator) => operator.status === "deployed")
        .length,
      leave: operators.filter((operator) => operator.status === "leave").length,
      inactive: operators.filter((operator) => operator.status === "inactive")
        .length,
    }),
    [operators],
  );

  // --------------------------------------------------
  // SELECTED TEAM STATISTICS
  // --------------------------------------------------

  const teamStats = useMemo(() => {
    const total = teamOperators.length;

    const available = teamOperators.filter(
      (operator) => operator.status === "available",
    ).length;

    const training = teamOperators.filter(
      (operator) => operator.status === "training",
    ).length;

    const deployed = teamOperators.filter(
      (operator) => operator.status === "deployed",
    ).length;

    const leave = teamOperators.filter(
      (operator) => operator.status === "leave",
    ).length;

    const inactive = teamOperators.filter(
      (operator) => operator.status === "inactive",
    ).length;

    // Illustrative UI indicator, not an operational assessment.
    const readiness = total
      ? Math.round(((available + deployed * 0.7) / total) * 100)
      : 0;

    return {
      total,
      available,
      training,
      deployed,
      leave,
      inactive,
      readiness,
    };
  }, [teamOperators]);

  // --------------------------------------------------
  // TRAINING RECORDS
  // --------------------------------------------------

  const trainingRecords = useMemo(
    () =>
      teamOperators.flatMap((operator) =>
        operator.courses.map((course) => ({
          ...course,
          operatorName: operator.callsign,
          operatorFullName: operator.name,
          operatorId: operator.id,
          teamId: operator.teamId,
        })),
      ),
    [teamOperators],
  );

  const trainingStats = useMemo(
    () => ({
      total: trainingRecords.length,
      enrolled: trainingRecords.filter((course) => course.status === "enrolled")
        .length,
      inProgress: trainingRecords.filter(
        (course) => course.status === "in-progress",
      ).length,
      completed: trainingRecords.filter(
        (course) => course.status === "completed",
      ).length,
      pending: trainingRecords.filter((course) => course.status === "pending")
        .length,
    }),
    [trainingRecords],
  );

  // --------------------------------------------------
  // ASSIGNMENTS
  // --------------------------------------------------

  const teamAssignments = useMemo(
    () =>
      selectedTeam
        ? assignments.filter(
            (assignment) => assignment.teamId === selectedTeam.id,
          )
        : [],
    [assignments, selectedTeam],
  );

  const assignmentStats = useMemo(
    () => ({
      total: teamAssignments.length,
      planned: teamAssignments.filter(
        (assignment) => assignment.status === "planned",
      ).length,
      active: teamAssignments.filter(
        (assignment) => assignment.status === "active",
      ).length,
      completed: teamAssignments.filter(
        (assignment) => assignment.status === "completed",
      ).length,
      topSecret: teamAssignments.filter(
        (assignment) => assignment.classification === "top-secret",
      ).length,
      confidential: teamAssignments.filter(
        (assignment) => assignment.classification === "confidential",
      ).length,
      restricted: teamAssignments.filter(
        (assignment) => assignment.classification === "restricted",
      ).length,
    }),
    [teamAssignments],
  );

  // --------------------------------------------------
  // ALL TEAM SUMMARIES
  // --------------------------------------------------

  const teamSummaries = useMemo(
    () =>
      teams.map((team) => {
        const members = operators.filter(
          (operator) => operator.teamId === team.id,
        );

        const available = members.filter(
          (operator) => operator.status === "available",
        ).length;

        const training = members.filter(
          (operator) => operator.status === "training",
        ).length;

        const deployed = members.filter(
          (operator) => operator.status === "deployed",
        ).length;

        const teamAssignmentsForTeam = assignments.filter(
          (assignment) => assignment.teamId === team.id,
        );

        const activeAssignments = teamAssignmentsForTeam.filter(
          (assignment) => assignment.status === "active",
        ).length;

        const readiness = members.length
          ? Math.round(((available + deployed * 0.7) / members.length) * 100)
          : 0;

        return {
          ...team,
          personnelCount: members.length,
          availableCount: available,
          trainingCount: training,
          deployedCount: deployed,
          activeAssignments,
          readiness,
        };
      }),
    [teams, operators, assignments],
  );

  // --------------------------------------------------
  // HELPER FUNCTIONS
  // --------------------------------------------------

  const getTeamById = (teamId: TeamId): Team | undefined =>
    teams.find((team) => team.id === teamId);

  const getOperatorById = (operatorId: string): Operator | undefined =>
    operators.find((operator) => operator.id === operatorId);

  const getOperatorsByTeam = (teamId: TeamId): Operator[] =>
    operators.filter((operator) => operator.teamId === teamId);

  const getAssignmentsByTeam = (teamId: TeamId): TeamAssignment[] =>
    assignments.filter((assignment) => assignment.teamId === teamId);

  const getTeamCourseRecords = (teamId: TeamId) =>
    operators
      .filter((operator) => operator.teamId === teamId)
      .flatMap((operator) =>
        operator.courses.map((course) => ({
          ...course,
          operatorName: operator.callsign,
          operatorFullName: operator.name,
          operatorId: operator.id,
          teamId: operator.teamId,
        })),
      );

  // --------------------------------------------------
  // PERSONNEL ACTIONS
  // --------------------------------------------------

  const changeOperatorStatus = (operatorId: string, status: OperatorStatus) => {
    if (!getOperatorById(operatorId)) return false;

    updateOperatorStatus(operatorId, status);
    return true;
  };

  const moveOperator = (operatorId: string, destinationTeam: TeamId) => {
    const operator = getOperatorById(operatorId);

    if (!operator) return false;

    if (operator.teamId === destinationTeam) return false;

    if (!getTeamById(destinationTeam)) return false;

    transferOperator(operatorId, destinationTeam);
    return true;
  };

  const editOperator = (operatorId: string, updates: Partial<Operator>) => {
    if (!getOperatorById(operatorId)) return false;

    updateOperator(operatorId, updates);
    return true;
  };

  const deleteOperator = (operatorId: string) => {
    if (!getOperatorById(operatorId)) return false;

    removeOperator(operatorId);
    return true;
  };

  // --------------------------------------------------
  // ASSIGNMENT ACTIONS
  // --------------------------------------------------

  const changeAssignmentStatus = (
    assignmentId: string,
    status: AssignmentStatus,
  ) => {
    if (!assignments.some((item) => item.id === assignmentId)) return false;

    updateAssignmentStatus(assignmentId, status);
    return true;
  };

  const editAssignment = (
    assignmentId: string,
    updates: Partial<TeamAssignment>,
  ) => {
    if (!assignments.some((item) => item.id === assignmentId)) return false;

    updateAssignment(assignmentId, updates);
    return true;
  };

  const deleteAssignment = (assignmentId: string) => {
    if (!assignments.some((item) => item.id === assignmentId)) return false;

    removeAssignment(assignmentId);
    return true;
  };

  // --------------------------------------------------
  // RETURN
  // --------------------------------------------------

  return {
    // Main data
    teams,
    operators,
    assignments,

    // Selected team
    selectedTeam,
    teamOperators,
    filteredOperators,
    teamAssignments,

    // Summaries
    teamSummaries,
    personnelStats,
    teamStats,
    trainingRecords,
    trainingStats,
    assignmentStats,

    // Store actions
    addOperator,
    updateOperator,
    removeOperator,
    addAssignment,
    updateAssignment,

    // Helper functions
    getTeamById,
    getOperatorById,
    getOperatorsByTeam,
    getAssignmentsByTeam,
    getTeamCourseRecords,

    // Management actions
    changeOperatorStatus,
    moveOperator,
    editOperator,
    deleteOperator,
    changeAssignmentStatus,
    editAssignment,
    deleteAssignment,
  };
}
