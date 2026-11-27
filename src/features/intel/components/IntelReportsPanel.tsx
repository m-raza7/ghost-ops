import { useState } from "react";
import { motion } from "motion/react";
import { Download, FileText, FileWarning } from "lucide-react";

const reports = [
  { name: "Operation_Bravo_Intel.pdf", size: "2.4 MB", date: "Today, 11:48" },
  { name: "Sector_D5_Analysis.pdf", size: "1.8 MB", date: "Today, 09:32" },
  {
    name: "Threat_Assessment_Nov.pdf",
    size: "3.1 MB",
    date: "Yesterday, 21:07",
  },
];

export function IntelReportsPanel() {
  const [sort, setSort] = useState("RECENT");

  const handleDownload = (name: string) => {
    // Placeholder until reports are connected to your backend.
    window.dispatchEvent(
      new CustomEvent("intel-report-download", { detail: { name } }),
    );
  };

  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-emerald-400/35 bg-[#061417]/95 shadow-[0_12px_35px_rgba(0,0,0,.35)]">
      <header className="flex items-center gap-2 border-b border-emerald-400/20 px-3 py-3">
        <FileText size={17} className="text-emerald-400" />
        <h2 className="font-['Rajdhani'] text-sm font-bold tracking-[1.5px] text-slate-100">
          INTEL REPORTS
        </h2>

        <select
          aria-label="Sort reports"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          className="ml-auto rounded-md border border-white/10 bg-[#0b1a1e] px-2 py-1 font-mono text-[8px] text-slate-300 outline-none"
        >
          <option value="RECENT">RECENT</option>
          <option value="NAME">NAME</option>
        </select>
      </header>

      <div className="space-y-1.5 p-3">
        {[...reports]
          .sort((a, b) => (sort === "NAME" ? a.name.localeCompare(b.name) : 0))
          .map((report, index) => (
            <motion.div
              key={report.name}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.07 }}
              className="flex min-w-0 items-center gap-2 rounded-lg border border-emerald-400/15 bg-[#091d20] p-2"
            >
              <div className="grid size-8 shrink-0 place-items-center rounded-md border border-red-400/20 bg-red-500/[0.08] text-red-400">
                <FileWarning size={17} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[9px] font-semibold text-slate-200">
                  {report.name}
                </p>
                <p className="mt-1 font-mono text-[7px] text-slate-500">
                  {report.size} · {report.date}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleDownload(report.name)}
                aria-label={`Download ${report.name}`}
                title="Download report"
                className="grid size-8 shrink-0 place-items-center rounded-md text-emerald-400 transition hover:bg-emerald-400/10 hover:text-emerald-200"
              >
                <Download size={16} />
              </button>
            </motion.div>
          ))}

        <button
          type="button"
          onClick={() =>
            window.dispatchEvent(new CustomEvent("intel-view-reports"))
          }
          className="mt-1 flex w-full items-center justify-center rounded-md border border-emerald-400/50 bg-emerald-400/[0.06] py-2 font-mono text-[8px] font-bold tracking-wider text-emerald-300 transition hover:bg-emerald-400/15"
        >
          VIEW ALL REPORTS →
        </button>
      </div>
    </section>
  );
}
