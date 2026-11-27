import { useRef } from "react";
import {
  Plus,
  FolderPlus,
  Download,
  Upload,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import type { NoteSort } from "../types/note";

interface Props {
  search: string;
  sort: NoteSort;
  onSearch: (value: string) => void;
  onSort: (value: NoteSort) => void;
  onNewNote: () => void;
  onNewNotebook: () => void;
  onImport: (data: unknown) => void;
  onExport: () => void;
}

const buttonClass =
  "inline-flex h-9 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-emerald-400/25 bg-[#091b1d] px-3 text-[10px] font-semibold text-slate-200 transition hover:border-emerald-400/60 hover:bg-emerald-400/10 hover:text-emerald-300";

export function NotesToolbar({
  search,
  sort,
  onSearch,
  onSort,
  onNewNote,
  onNewNotebook,
  onImport,
  onExport,
}: Props) {
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleImport(file?: File) {
    if (!file) return;

    try {
      const data = JSON.parse(await file.text());
      onImport(data);
    } catch {
      window.alert("Import failed. Select a valid GHOST OPS JSON export.");
    } finally {
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="mb-3 flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={onNewNote}
        className="inline-flex h-9 items-center gap-2 rounded-lg border border-emerald-300/50 bg-emerald-400 px-3.5 text-[10px] font-bold text-[#03120e] transition hover:bg-emerald-300"
      >
        <Plus size={15} /> NEW NOTE
      </button>

      <button type="button" onClick={onNewNotebook} className={buttonClass}>
        <FolderPlus size={14} /> NEW NOTEBOOK
      </button>

      <button type="button" onClick={onExport} className={buttonClass}>
        <Download size={14} /> EXPORT
      </button>

      <button
        type="button"
        onClick={() => fileRef.current?.click()}
        className={buttonClass}
      >
        <Upload size={14} /> IMPORT
      </button>

      <input
        ref={fileRef}
        type="file"
        accept=".json,application/json"
        className="hidden"
        onChange={(event) => void handleImport(event.target.files?.[0])}
      />

      <div className="relative min-w-[170px] flex-1 sm:ml-auto sm:max-w-[300px]">
        <Search
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400"
        />
        <input
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Search notes, tags or notebooks..."
          className="h-9 w-full rounded-lg border border-emerald-400/30 bg-[#061315] pl-9 pr-3 text-[10px] text-white outline-none placeholder:text-slate-500 focus:border-emerald-400"
        />
      </div>

      <label className="flex h-9 items-center gap-2 rounded-lg border border-emerald-400/20 bg-[#091b1d] px-2.5">
        <SlidersHorizontal size={14} className="text-emerald-400" />
        <select
          aria-label="Sort notes"
          value={sort}
          onChange={(event) => onSort(event.target.value as NoteSort)}
          className="max-w-[90px] bg-transparent text-[10px] text-slate-300 outline-none"
        >
          <option value="recent" className="bg-[#071719]">
            Recent
          </option>
          <option value="oldest" className="bg-[#071719]">
            Oldest
          </option>
          <option value="alphabetical" className="bg-[#071719]">
            A to Z
          </option>
        </select>
      </label>
    </div>
  );
}
