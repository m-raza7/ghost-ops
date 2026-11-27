import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Activity,
  BookOpen,
  BadgeCheck,
  Crosshair,
  ShieldCheck,
  Users,
  ShieldAlert,
} from "lucide-react";
import { toast } from "sonner";

import { useTeams } from "./hooks/useTeams";

import { TeamCard } from "./components/TeamCard";
import { TeamOverview } from "./components/TeamOverview";
import { PersonnelRegistry } from "./components/PersonnelRegistry";
import { TrainingTracker } from "./components/TrainingTracker";
import { AssignmentBoard } from "./components/AssignmentBoard";

import type { OperatorStatus, TeamId } from "./types/team";

type TeamTab = "personnel" | "training" | "assignments";

const tabs: {
  id: TeamTab;
  label: string;
  icon: typeof Users;
}[] = [
  {
    id: "personnel",
    label: "PERSONNEL",
    icon: Users,
  },
  {
    id: "training",
    label: "TRAINING",
    icon: BookOpen,
  },
  {
    id: "assignments",
    label: "ASSIGNMENTS",
    icon: Crosshair,
  },
];

interface StatCardProps {
  label: string;
  value: number;
  detail: string;
  icon: typeof Users;
  accent?: string;
}

function StatCard({
  label,
  value,
  detail,
  icon: Icon,
  accent = "#65e6a8",
}: StatCardProps) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#101a1b]/90 p-4"
    >
      <div
        className="absolute -right-5 -top-5 h-20 w-20 rounded-full opacity-[0.08] blur-2xl"
        style={{ backgroundColor: accent }}
      />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.18em] text-slate-500">
            {label}
          </p>

          <p className="mt-2 text-2xl font-semibold tracking-tight text-white">
            {value}
          </p>

          <p className="mt-1 text-[10px] text-slate-500">{detail}</p>
        </div>

        <div
          className="rounded-lg border p-2"
          style={{
            color: accent,
            borderColor: `${accent}30`,
            backgroundColor: `${accent}10`,
          }}
        >
          <Icon size={17} />
        </div>
      </div>
    </motion.div>
  );
}

export function TeamsPage() {
  // --------------------------------------------------
  // LOCAL PAGE STATE
  // --------------------------------------------------

  const [selectedTeamId, setSelectedTeamId] = useState<TeamId>("alpha");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<OperatorStatus | "all">(
    "all",
  );

  const [activeTab, setActiveTab] = useState<TeamTab>("personnel");

  // --------------------------------------------------
  // TEAM DATA AND MANAGEMENT
  // --------------------------------------------------

  const {
    teams,
    operators,
    assignments,

    selectedTeam,
    teamOperators,
    teamAssignments,

    personnelStats,
    teamStats,
    trainingStats,
    assignmentStats,

    changeOperatorStatus,
    moveOperator,
    changeAssignmentStatus,
  } = useTeams({
    selectedTeamId,
    search,
    statusFilter,
  });

  // --------------------------------------------------
  // HANDLERS
  // --------------------------------------------------

  const handleSelectTeam = (teamId: TeamId) => {
    setSelectedTeamId(teamId);
    setSearch("");
    setStatusFilter("all");
    setActiveTab("personnel");
  };

  const handleStatusChange = (operatorId: string, status: OperatorStatus) => {
    changeOperatorStatus(operatorId, status);
    toast.success("Personnel status updated.");
  };

  const handleTransfer = (
    operator: Parameters<typeof moveOperator>[0] extends string
      ? (typeof operators)[number]
      : never,
    destinationTeam: TeamId,
  ) => {
    const success = moveOperator(operator.id, destinationTeam);

    if (!success) {
      toast.error("Unable to transfer this operator.");
      return;
    }

    const destination = teams.find((team) => team.id === destinationTeam);

    toast.success(
      `${operator.callsign} transferred to ${destination?.name ?? "destination unit"}.`,
    );
  };

  const handleAssignmentStatusChange = (
    assignmentId: string,
    status: (typeof assignments)[number]["status"],
  ) => {
    changeAssignmentStatus(assignmentId, status);
    toast.success("Assignment status updated.");
  };

  // --------------------------------------------------
  // EMPTY STATE
  // --------------------------------------------------

  if (teams.length === 0 || !selectedTeam) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#080f11] p-6 text-center">
        <div>
          <ShieldCheck size={36} className="mx-auto text-emerald-400" />

          <h2 className="mt-4 text-lg font-bold text-white">
            NO OPERATIONAL UNITS
          </h2>

          <p className="mt-2 text-xs text-slate-500">
            No team records are currently available.
          </p>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // PAGE
  // --------------------------------------------------

  return (
    <div className="relative min-h-full overflow-hidden bg-[#080f11] px-4 py-5 text-slate-100 sm:px-6 lg:px-8">
      {/* BACKGROUND HUD GRID */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(120,180,150,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(120,180,150,.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1600px] space-y-6">
        {/* ------------------------------------------ */}
        {/* PAGE HEADER */}
        {/* ------------------------------------------ */}

        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 md:flex-row md:items-center"
        >
          <div>
            <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.22em] text-emerald-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              GHOST OPS / PERSONNEL COMMAND
            </div>

            <h1 className="mt-2 text-2xl font-bold tracking-[0.08em] text-white sm:text-3xl">
              UNIT COMMAND CENTER
            </h1>

            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-500">
              Central personnel registry, unit readiness, training records and
              assignment management.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-emerald-400/15 bg-emerald-400/[0.04] px-4 py-3">
            <ShieldCheck size={21} className="text-emerald-400" />

            <div>
              <p className="text-[9px] font-bold tracking-widest text-emerald-400">
                SYSTEM STATUS
              </p>

              <p className="mt-1 text-xs text-slate-300">LOCAL DEMO DATABASE</p>
            </div>

            <span className="ml-2 h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          </div>
        </motion.header>

        {/* ------------------------------------------ */}
        {/* GLOBAL STATISTICS */}
        {/* ------------------------------------------ */}

        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] text-emerald-400">
                COMMAND STATISTICS
              </p>

              <h2 className="mt-1 text-base font-bold tracking-wider text-white">
                PERSONNEL STATUS
              </h2>
            </div>

            <span className="text-[10px] text-slate-500">
              {teams.length} REGISTERED UNITS
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            <StatCard
              label="TOTAL PERSONNEL"
              value={personnelStats.total}
              detail="Registered operators"
              icon={Users}
            />

            <StatCard
              label="AVAILABLE"
              value={personnelStats.available}
              detail="Currently marked available"
              icon={BadgeCheck}
              accent="#65e6a8"
            />

            <StatCard
              label="IN TRAINING"
              value={personnelStats.training}
              detail="Active training status"
              icon={BookOpen}
              accent="#f2bd68"
            />

            <StatCard
              label="ASSIGNED"
              value={personnelStats.deployed}
              detail="Active assignment status"
              icon={Crosshair}
              accent="#75baff"
            />
          </div>
        </section>

        {/* ------------------------------------------ */}
        {/* UNIT SELECTOR */}
        {/* ------------------------------------------ */}

        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] text-emerald-400">
                DIVISION CONTROL
              </p>

              <h2 className="mt-1 text-base font-bold tracking-wider text-white">
                OPERATIONAL UNITS
              </h2>
            </div>

            <span className="text-[10px] text-slate-500">
              SELECT UNIT TO VIEW
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {teams.map((team) => {
              const members = operators.filter(
                (operator) => operator.teamId === team.id,
              );

              return (
                <TeamCard
                  key={team.id}
                  team={team}
                  operators={members}
                  selected={selectedTeamId === team.id}
                  onClick={() => handleSelectTeam(team.id)}
                />
              );
            })}
          </div>
        </section>

        {/* ------------------------------------------ */}
        {/* SELECTED UNIT OVERVIEW */}
        {/* ------------------------------------------ */}

        <motion.section
          key={selectedTeam.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <TeamOverview
            teams={teams}
            operators={operators}
            selectedTeam={selectedTeam}
            assignmentsCount={assignments.length}
          />
        </motion.section>

        {/* ------------------------------------------ */}
        {/* SELECTED UNIT MANAGEMENT */}
        {/* ------------------------------------------ */}

        <motion.section
          key={`management-${selectedTeam.id}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#10191a]/95"
        >
          {/* UNIT HEADER */}
          <div
            className="flex flex-col justify-between gap-4 border-b border-white/[0.07] p-4 sm:flex-row sm:items-center sm:p-5"
            style={{
              background: `linear-gradient(110deg, ${selectedTeam.accent}12, transparent 65%)`,
            }}
          >
            <div>
              <div className="flex items-center gap-2">
                <Activity size={13} style={{ color: selectedTeam.accent }} />

                <span className="text-[9px] font-bold tracking-[0.2em] text-slate-500">
                  SELECTED UNIT / {selectedTeam.code}
                </span>
              </div>

              <h2
                className="mt-2 text-2xl font-bold tracking-[0.12em]"
                style={{ color: selectedTeam.accent }}
              >
                {selectedTeam.name} COMMAND
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                {selectedTeam.role} · {selectedTeam.commander}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              <div className="rounded-lg border border-white/[0.08] bg-black/20 px-3 py-2">
                <p className="text-[9px] tracking-wider text-slate-500">
                  PERSONNEL
                </p>

                <p className="mt-1 text-sm font-bold text-white">
                  {teamStats.total}
                </p>
              </div>

              <div className="rounded-lg border border-white/[0.08] bg-black/20 px-3 py-2">
                <p className="text-[9px] tracking-wider text-slate-500">
                  TRAINING
                </p>

                <p className="mt-1 text-sm font-bold text-amber-400">
                  {trainingStats.total}
                </p>
              </div>

              <div className="rounded-lg border border-white/[0.08] bg-black/20 px-3 py-2">
                <p className="text-[9px] tracking-wider text-slate-500">
                  ASSIGNMENTS
                </p>

                <p className="mt-1 text-sm font-bold text-sky-400">
                  {assignmentStats.total}
                </p>
              </div>
            </div>
          </div>

          {/* TABS */}
          <div className="flex overflow-x-auto border-b border-white/[0.07] px-3 sm:px-5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex shrink-0 items-center gap-2 px-4 py-4 text-[10px] font-bold tracking-wider transition ${
                    active
                      ? "text-emerald-400"
                      : "text-slate-500 hover:text-slate-200"
                  }`}
                >
                  <Icon size={14} />
                  {tab.label}

                  {active && (
                    <motion.span
                      layoutId="team-tab-indicator"
                      className="absolute bottom-0 left-3 right-3 h-0.5 bg-emerald-400"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* TAB CONTENT */}
          <div className="p-3 sm:p-4">
            <AnimatePresence mode="wait">
              {activeTab === "personnel" && (
                <motion.div
                  key="personnel"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <PersonnelRegistry
                    operators={teamOperators}
                    teams={teams}
                    onStatusChange={handleStatusChange}
                    onTransfer={handleTransfer}
                  />
                </motion.div>
              )}

              {activeTab === "training" && (
                <motion.div
                  key="training"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <TrainingTracker operators={teamOperators} />
                </motion.div>
              )}

              {activeTab === "assignments" && (
                <motion.div
                  key="assignments"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <AssignmentBoard
                    assignments={teamAssignments}
                    onStatusChange={handleAssignmentStatusChange}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

        {/* ------------------------------------------ */}
        {/* BOTTOM SUMMARY */}
        {/* ------------------------------------------ */}

        <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#10191a] p-4">
            <div className="rounded-lg bg-emerald-400/10 p-2.5">
              <BadgeCheck size={19} className="text-emerald-400" />
            </div>

            <div>
              <p className="text-[9px] tracking-widest text-slate-500">
                COMPLETED QUALIFICATIONS
              </p>

              <p className="mt-1 text-lg font-bold text-white">
                {trainingStats.completed}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#10191a] p-4">
            <div className="rounded-lg bg-amber-400/10 p-2.5">
              <ShieldAlert size={19} className="text-amber-400" />
            </div>

            <div>
              <p className="text-[9px] tracking-widest text-slate-500">
                ACTIVE UNIT ASSIGNMENTS
              </p>

              <p className="mt-1 text-lg font-bold text-white">
                {assignmentStats.active}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#10191a] p-4">
            <div className="rounded-lg bg-sky-400/10 p-2.5">
              <Crosshair size={19} className="text-sky-400" />
            </div>

            <div>
              <p className="text-[9px] tracking-widest text-slate-500">
                PLANNED ASSIGNMENTS
              </p>

              <p className="mt-1 text-lg font-bold text-white">
                {assignmentStats.planned}
              </p>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-4 text-[9px] tracking-wider text-slate-600">
          <span>GHOST OPS // PERSONNEL MANAGEMENT SYSTEM</span>
          <span>DEMO DATA · LOCAL STORAGE</span>
        </footer>
      </div>
    </div>
  );
}
