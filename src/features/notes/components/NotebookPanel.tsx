import { useState } from "react";
import type { FormEvent } from "react";

import { Folder, FolderPlus, NotebookText } from "lucide-react";
import type { Notebook } from "../types/note";

interface Props {
  notebooks: Notebook[];
  selectedNotebook: string;
  notesCount: (id: string) => number;
  onSelect: (id: string) => void;
  onCreate: (name: string) => void;
}

export function NotebookPanel({
  notebooks,
  selectedNotebook,
  notesCount,
  onSelect,
  onCreate,
}: Props) {
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) return;

    onCreate(trimmedName);
    setName("");
    setAdding(false);
  }

  const allNotesCount = notebooks.reduce(
    (sum, book) => sum + notesCount(book.id),
    0,
  );

  return (
    <section className="overflow-hidden rounded-xl border border-emerald-400/40 bg-[#061416]/95">
      {/* Header */}
      <div className="flex h-10 items-center justify-between border-b border-emerald-400/15 px-3">
        <h2 className="flex items-center gap-2 font-['Rajdhani'] text-xs font-bold tracking-wider text-white">
          <NotebookText size={15} className="text-emerald-400" />
          NOTEBOOKS ({String(notebooks.length).padStart(2, "0")})
        </h2>

        <button
          type="button"
          onClick={() => setAdding((value) => !value)}
          title="Add notebook"
          aria-label="Add notebook"
          aria-expanded={adding}
          className="grid size-7 place-items-center rounded-md border border-emerald-400/25 text-emerald-400 transition hover:bg-emerald-400/10"
        >
          {adding ? <Folder size={14} /> : <FolderPlus size={14} />}
        </button>
      </div>

      {/* Create notebook */}
      {adding && (
        <form
          onSubmit={submit}
          className="flex gap-1 border-b border-white/10 p-2"
        >
          <input
            autoFocus
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Notebook name..."
            aria-label="Notebook name"
            className="min-w-0 flex-1 rounded border border-emerald-400/20 bg-black/20 px-2 py-1.5 text-[10px] text-white outline-none placeholder:text-slate-600 focus:border-emerald-400/60"
          />

          <button
            type="submit"
            disabled={!name.trim()}
            className="rounded bg-emerald-400 px-3 text-[9px] font-bold text-black transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ADD
          </button>
        </form>
      )}

      {/* Notebook list */}
      <div className="space-y-0.5 p-2">
        {/* All notebooks */}
        <button
          type="button"
          onClick={() => onSelect("all")}
          className={`flex w-full items-center justify-between rounded px-2 py-1.5 text-left text-[10px] transition ${
            selectedNotebook === "all"
              ? "bg-emerald-400/10 text-emerald-300"
              : "text-slate-300 hover:bg-white/5"
          }`}
        >
          <span className="flex items-center gap-2">
            <Folder size={13} />
            All notebooks
          </span>

          <span className="text-slate-500">{allNotesCount}</span>
        </button>

        {/* Individual notebooks */}
        {notebooks.map((book) => (
          <button
            key={book.id}
            type="button"
            onClick={() => onSelect(book.id)}
            className={`flex w-full items-center justify-between gap-2 rounded px-2 py-1.5 text-left text-[10px] transition ${
              selectedNotebook === book.id
                ? "bg-emerald-400/10 text-emerald-300"
                : "text-slate-300 hover:bg-white/5"
            }`}
          >
            <span className="flex min-w-0 items-center gap-2">
              <Folder
                size={13}
                className="shrink-0"
                style={{ color: book.color }}
              />

              <span className="truncate">{book.name}</span>
            </span>

            <span className="shrink-0 text-slate-500">
              {notesCount(book.id)}
            </span>
          </button>
        ))}

        {notebooks.length === 0 && (
          <p className="px-2 py-5 text-center text-[10px] text-slate-500">
            No notebooks created yet.
          </p>
        )}
      </div>
    </section>
  );
}
