import { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import type { CalendarView } from "../../../types/planner";

export function OperationCalendar() {
  const [monthDate, setMonthDate] = useState(() => new Date(2026, 10, 1));
  const [view, setView] = useState<CalendarView>("Month");
  const [selectedDay, setSelectedDay] = useState(26);

  const month = monthDate.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  const days = useMemo(() => {
    const year = monthDate.getFullYear();
    const monthIndex = monthDate.getMonth();
    const firstDay = new Date(year, monthIndex, 1).getDay();
    const totalDays = new Date(year, monthIndex + 1, 0).getDate();
    const previousMonthDays = new Date(year, monthIndex, 0).getDate();

    const cells: { day: number; current: boolean }[] = [];

    for (let i = firstDay - 1; i >= 0; i--) {
      cells.push({ day: previousMonthDays - i, current: false });
    }

    for (let day = 1; day <= totalDays; day++) {
      cells.push({ day, current: true });
    }

    while (cells.length < 42) {
      cells.push({
        day: cells.length - firstDay - totalDays + 1,
        current: false,
      });
    }

    return cells;
  }, [monthDate]);

  const changeMonth = (amount: number) => {
    setMonthDate(
      (date) => new Date(date.getFullYear(), date.getMonth() + amount, 1),
    );
    setSelectedDay(1);
  };

  const hasMission = (day: number, current: boolean) =>
    current && [25, 26, 28].includes(day);

  return (
    <section className="rounded-xl border border-emerald-400/40 bg-[#061315]/95">
      <div className="flex items-center gap-2 border-b border-emerald-400/20 px-4 py-3">
        <CalendarDays size={19} className="text-emerald-400" />
        <h2 className="font-['Rajdhani'] text-base font-bold tracking-wider text-white">
          OPERATION CALENDAR
        </h2>
      </div>

      <div className="p-3">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => changeMonth(-1)}
              aria-label="Previous month"
              className="text-emerald-400 hover:text-white"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="min-w-20 text-center text-xs font-bold text-slate-200">
              {month}
            </span>
            <button
              type="button"
              onClick={() => changeMonth(1)}
              aria-label="Next month"
              className="text-emerald-400 hover:text-white"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="flex rounded-md border border-white/10 p-0.5">
            {(["Week", "Month", "Agenda"] as CalendarView[]).map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => setView(item)}
                className={`rounded px-2 py-1 text-[9px] ${
                  view === item
                    ? "bg-emerald-400 text-black"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {view === "Agenda" ? (
          <div className="space-y-2">
            {[25, 26, 28].map((day) => (
              <div
                key={day}
                className="flex items-center justify-between rounded-md border border-emerald-400/20 bg-white/[0.025] p-3 text-xs"
              >
                <span className="text-slate-300">
                  {day}{" "}
                  {monthDate.toLocaleDateString("en-US", { month: "short" })}
                </span>
                <span className="text-emerald-400">
                  {day === 28 ? "Mission due" : "Planning activity"}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-7 gap-1">
              {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((day) => (
                <div
                  key={day}
                  className="py-1 text-center font-mono text-[8px] text-slate-500"
                >
                  {day}
                </div>
              ))}

              {(view === "Month" ? days : days.slice(0, 14)).map(
                (item, index) => (
                  <button
                    type="button"
                    key={`${item.day}-${index}`}
                    disabled={!item.current}
                    onClick={() => setSelectedDay(item.day)}
                    className={`relative grid min-h-8 place-items-center rounded border text-[10px] transition ${
                      !item.current
                        ? "border-white/[0.03] text-slate-700"
                        : selectedDay === item.day
                          ? "border-emerald-400 bg-emerald-400/20 font-bold text-emerald-300"
                          : "border-white/[0.06] text-slate-300 hover:border-emerald-400/40"
                    }`}
                  >
                    {item.day}
                    {hasMission(item.day, item.current) && (
                      <span className="absolute bottom-1 size-1 rounded-full bg-emerald-400" />
                    )}
                  </button>
                ),
              )}
            </div>
            <p className="mt-2 text-[9px] text-slate-500">
              Selected date: {selectedDay} {month}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
