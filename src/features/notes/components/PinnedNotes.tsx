import { Pin, Star } from "lucide-react";
import type { Note } from "../types/note";

interface Props {
  notes: Note[];
  onSelect: (id: string) => void;
}

export function PinnedNotes({ notes, onSelect }: Props) {
  const pinnedNotes = notes.filter((note) => note.pinned);

  return (
    <section className="overflow-hidden rounded-xl border border-emerald-400/40 bg-[#061416]/95">
      {/* Header */}
      <div className="flex h-10 items-center gap-2 border-b border-emerald-400/15 px-3">
        <Pin size={15} className="text-emerald-400" />

        <h2 className="font-['Rajdhani'] text-xs font-bold tracking-wider text-white">
          PINNED NOTES ({String(pinnedNotes.length).padStart(2, "0")})
        </h2>
      </div>

      {/* Pinned notes */}
      <div className="space-y-0.5 p-2">
        {pinnedNotes.map((note) => (
          <button
            key={note.id}
            type="button"
            onClick={() => onSelect(note.id)}
            className="flex w-full items-center gap-2 rounded-md border-b border-white/[0.05] px-2 py-2 text-left text-[10px] text-slate-300 transition hover:bg-emerald-400/[0.06] hover:text-emerald-300"
          >
            <Star
              size={12}
              fill="currentColor"
              className="shrink-0 text-amber-400"
            />

            <span className="truncate">{note.title || "Untitled Note"}</span>
          </button>
        ))}

        {pinnedNotes.length === 0 && (
          <p className="px-2 py-5 text-center text-[10px] text-slate-500">
            No pinned notes yet.
          </p>
        )}
      </div>
    </section>
  );
}
