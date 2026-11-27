import { useMemo, useState } from "react";
import { ArrowLeftRight, Filter, Search, Users } from "lucide-react";

import type { Operator, OperatorStatus, Team, TeamId } from "../types/team";

interface PersonnelRegistryProps {
  operators: Operator[];
  teams: Team[];
  onStatusChange: (id: string, status: OperatorStatus) => void;
  onTransfer: (operator: Operator, teamId: TeamId) => void;
  onSelectOperator?: (operator: Operator) => void;
}

const statusStyles: Record<OperatorStatus, string> = {
  available: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  training: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  deployed: "text-sky-400 bg-sky-400/10 border-sky-400/20",
  leave: "text-violet-400 bg-violet-400/10 border-violet-400/20",
  inactive: "text-slate-400 bg-slate-400/10 border-slate-400/20",
};

const statusLabels: Record<OperatorStatus, string> = {
  available: "AVAILABLE",
  training: "TRAINING",
  deployed: "ASSIGNED",
  leave: "ON LEAVE",
  inactive: "INACTIVE",
};

export function PersonnelRegistry({
  operators,
  teams,
  onStatusChange,
  onTransfer,
  onSelectOperator,
}: PersonnelRegistryProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [transferOperator, setTransferOperator] = useState<Operator | null>(
    null,
  );

  const filteredOperators = useMemo(() => {
    return operators.filter((operator) => {
      const searchText =
        `${operator.callsign} ${operator.name} ${operator.id} ${operator.rank} ${operator.specialization}`.toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || operator.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [operators, search, statusFilter]);

  const confirmTransfer = (teamId: TeamId) => {
    if (!transferOperator) return;

    if (transferOperator.teamId === teamId) return;

    onTransfer(transferOperator, teamId);
    setTransferOperator(null);
  };

  return (
    <section className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#10191a]">
      {/* HEADER */}
      <div className="flex flex-col justify-between gap-3 border-b border-white/[0.07] p-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Users size={16} className="text-emerald-400" />

            <h2 className="text-sm font-bold tracking-wider text-white">
              PERSONNEL REGISTRY
            </h2>
          </div>

          <p className="mt-1 text-[10px] text-slate-500">
            {operators.length} registered personnel
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search personnel..."
              className="w-full rounded-lg border border-white/[0.08] bg-black/20 py-2.5 pl-9 pr-3 text-xs text-white outline-none placeholder:text-slate-600 focus:border-emerald-400/40 sm:w-56"
            />
          </div>

          <div className="relative flex items-center">
            <Filter
              size={13}
              className="pointer-events-none absolute left-3 text-slate-500"
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="w-full rounded-lg border border-white/[0.08] bg-[#172323] py-2.5 pl-8 pr-3 text-[10px] text-slate-300 outline-none sm:w-auto"
              aria-label="Filter personnel by status"
            >
              <option value="all">ALL STATUS</option>
              <option value="available">AVAILABLE</option>
              <option value="training">TRAINING</option>
              <option value="deployed">ASSIGNED</option>
              <option value="leave">ON LEAVE</option>
              <option value="inactive">INACTIVE</option>
            </select>
          </div>
        </div>
      </div>

      {/* TABLE HEADER */}
      <div className="hidden grid-cols-[minmax(0,1.5fr)_1fr_120px_100px] gap-3 border-b border-white/[0.06] bg-white/[0.02] px-4 py-3 text-[9px] font-bold tracking-widest text-slate-500 md:grid">
        <span>OPERATOR / CALLSIGN</span>
        <span>RANK / SPECIALIZATION</span>
        <span>STATUS</span>
        <span>ACTION</span>
      </div>

      {/* PERSONNEL LIST */}
      {filteredOperators.length > 0 ? (
        filteredOperators.map((operator) => (
          <div
            key={operator.id}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-white/[0.06] px-4 py-3 transition-colors hover:bg-white/[0.025] md:grid-cols-[minmax(0,1.5fr)_1fr_120px_100px]"
          >
            <button
              type="button"
              onClick={() => onSelectOperator?.(operator)}
              className="flex min-w-0 items-center gap-3 text-left"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-400/10 text-xs font-bold text-emerald-400">
                {operator.callsign.slice(0, 2)}
              </div>

              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-slate-100">
                  {operator.callsign}
                </p>

                <p className="truncate text-[10px] text-slate-500">
                  {operator.id} · {operator.name}
                </p>
              </div>
            </button>

            <div className="hidden min-w-0 md:block">
              <p className="truncate text-[11px] text-slate-300">
                {operator.rank}
              </p>

              <p className="truncate text-[10px] text-slate-500">
                {operator.specialization}
              </p>
            </div>

            <select
              value={operator.status}
              onChange={(event) =>
                onStatusChange(
                  operator.id,
                  event.target.value as OperatorStatus,
                )
              }
              className={`max-w-[120px] rounded-md border px-2 py-1.5 text-[9px] font-bold tracking-wider outline-none ${statusStyles[operator.status]}`}
              aria-label={`Change status for ${operator.callsign}`}
            >
              {(Object.keys(statusLabels) as OperatorStatus[]).map((status) => (
                <option key={status} value={status}>
                  {statusLabels[status]}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setTransferOperator(operator)}
              className="flex items-center justify-center gap-1 rounded-md border border-white/[0.08] px-2 py-2 text-[9px] text-slate-400 transition hover:border-emerald-400/30 hover:text-emerald-400"
            >
              <ArrowLeftRight size={12} />
              <span className="hidden sm:inline">TRANSFER</span>
            </button>
          </div>
        ))
      ) : (
        <div className="p-10 text-center">
          <Search size={24} className="mx-auto text-slate-600" />

          <p className="mt-3 text-xs text-slate-400">
            No matching personnel found.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setStatusFilter("all");
            }}
            className="mt-2 text-[10px] text-emerald-400 hover:text-emerald-300"
          >
            CLEAR FILTERS
          </button>
        </div>
      )}

      {/* TRANSFER MODAL */}
      {transferOperator && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl border border-emerald-400/20 bg-[#10191a] p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] font-bold tracking-[0.2em] text-emerald-400">
                  PERSONNEL MANAGEMENT
                </p>

                <h3 className="mt-1 text-lg font-semibold text-white">
                  Transfer Operator
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setTransferOperator(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
                aria-label="Close transfer dialog"
              >
                ×
              </button>
            </div>

            <div className="mt-5 rounded-lg border border-white/[0.07] bg-white/[0.025] p-3">
              <p className="text-sm font-semibold text-white">
                {transferOperator.callsign}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {transferOperator.id} · {transferOperator.name}
              </p>
            </div>

            <p className="mb-2 mt-5 text-[10px] font-bold tracking-wider text-slate-400">
              DESTINATION UNIT
            </p>

            <div className="grid grid-cols-2 gap-2">
              {teams
                .filter((team) => team.id !== transferOperator.teamId)
                .map((team) => (
                  <button
                    key={team.id}
                    type="button"
                    onClick={() => confirmTransfer(team.id)}
                    className="rounded-lg border border-white/10 bg-white/[0.025] p-3 text-left transition hover:border-emerald-400/40 hover:bg-emerald-400/[0.06]"
                  >
                    <p
                      className="text-sm font-bold"
                      style={{ color: team.accent }}
                    >
                      {team.name}
                    </p>
                    <p className="mt-1 text-[9px] text-slate-500">
                      {team.role}
                    </p>{" "}
                  </button>
                ))}
            </div>

            <button
              type="button"
              onClick={() => setTransferOperator(null)}
              className="mt-4 w-full rounded-lg border border-white/10 px-4 py-3 text-xs text-slate-300 hover:bg-white/5"
            >
              CANCEL
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
