import { motion } from "motion/react";
import { FileText, Folder, Star } from "lucide-react";
import { formatNoteDate } from "../data/notesData";
import type { Note } from "../types/note";

interface Props {
  notes: Note[];
  selectedNoteId: string | null;
  onSelect: (id: string) => void;
  onTogglePin: (id: string) => void;
}

export function NotesList({
  notes,
  selectedNoteId,
  onSelect,
  onTogglePin,
}: Props) {
  return (
    <section className="flex min-h-[390px] flex-col overflow-hidden rounded-xl border border-emerald-400/40 bg-[#061416]/95">
      <div className="flex h-10 items-center justify-between border-b border-emerald-400/15 px-3">
        <h2 className="flex items-center gap-2 font-['Rajdhani'] text-sm font-bold tracking-wider text-white">
          <FileText size={15} className="text-emerald-400" />
          ALL NOTES ({notes.length})
        </h2>
        <span className="font-mono text-[8px] text-slate-500">LOCAL FILES</span>
      </div>

      <div className="flex-1 space-y-1.5 overflow-y-auto p-2">
        {notes.map((note) => {
          const active = selectedNoteId === note.id;

          return (
            <motion.div
              key={note.id}
              layout
              onClick={() => onSelect(note.id)}
              className={`group cursor-pointer rounded-lg border p-2.5 transition ${
                active
                  ? "border-emerald-400/70 bg-emerald-400/[0.10]"
                  : "border-white/10 bg-[#091c1e]/80 hover:border-emerald-400/30"
              }`}
            >
              <div className="flex items-start gap-2.5">
                <div className="grid size-9 shrink-0 place-items-center rounded-md border border-white/10 text-emerald-400">
                  <Folder size={17} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="truncate text-[11px] font-bold text-slate-100">
                      {note.title || "Untitled Note"}
                    </h3>
                    <span className="shrink-0 font-mono text-[8px] text-slate-500">
                      {formatNoteDate(note.updatedAt)}
                    </span>
                  </div>

                  <p className="mt-1 line-clamp-2 text-[9px] leading-relaxed text-slate-400">
                    {note.content.replace(/[#*`>-]/g, "").slice(0, 90) ||
                      "No content yet..."}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-1">
                    {note.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-1.5 py-0.5 text-[8px] text-emerald-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onTogglePin(note.id);
                  }}
                  aria-label={note.pinned ? "Unpin note" : "Pin note"}
                  className="shrink-0 rounded p-1 text-slate-500 transition hover:text-amber-300"
                >
                  <Star
                    size={15}
                    fill={note.pinned ? "currentColor" : "none"}
                    className={note.pinned ? "text-amber-400" : ""}
                  />
                </button>
              </div>
            </motion.div>
          );
        })}

        {notes.length === 0 && (
          <div className="grid min-h-48 place-items-center text-center">
            <div>
              <FileText size={28} className="mx-auto mb-2 text-slate-600" />
              <p className="text-xs text-slate-400">No notes found</p>
              <p className="mt-1 text-[9px] text-slate-600">
                Create a note or change your search.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
