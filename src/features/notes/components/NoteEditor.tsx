import { useRef, useState } from "react";
import type { FormEvent } from "react";

import {
  Bold,
  Code,
  Italic,
  Link,
  List,
  ListChecks,
  Maximize2,
  MoreHorizontal,
  Pin,
  Save,
  Star,
  Trash2,
  Underline,
  X,
  Plus,
  FileText,
} from "lucide-react";

import type { Note, Notebook } from "../types/note";
import { formatNoteDate } from "../data/notesData";

interface Props {
  note: Note | null;
  notebooks: Notebook[];
  onUpdate: (id: string, changes: Partial<Note>) => void;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
  onAddTag: (id: string, tag: string) => void;
  onRemoveTag: (id: string, tag: string) => void;
}

export function NoteEditor({
  note,
  notebooks,
  onUpdate,
  onDelete,
  onTogglePin,
  onAddTag,
  onRemoveTag,
}: Props) {
  const contentRef = useRef<HTMLTextAreaElement>(null);

  const [tagInput, setTagInput] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const [expanded, setExpanded] = useState(false);

  // Handle the empty editor state first.
  if (!note) {
    return (
      <section className="grid min-h-[390px] place-items-center rounded-xl border border-emerald-400/30 bg-[#061416]/95 p-6 text-center">
        <div>
          <FileText size={34} className="mx-auto mb-3 text-emerald-400/60" />

          <h2 className="font-['Rajdhani'] text-lg font-bold text-slate-200">
            NO NOTE SELECTED
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Select a note or create a new one.
          </p>
        </div>
      </section>
    );
  }

  // Keep a non-null reference for callbacks and JSX.
  const activeNote = note;

  // Insert formatting around the selected text.
  function insertText(before: string, after = "") {
    const textarea = contentRef.current;

    if (!textarea) {
      onUpdate(activeNote.id, {
        content: activeNote.content + before + after,
      });
      return;
    }

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    const selected = activeNote.content.slice(start, end);

    const updated =
      activeNote.content.slice(0, start) +
      before +
      selected +
      after +
      activeNote.content.slice(end);

    onUpdate(activeNote.id, { content: updated });

    requestAnimationFrame(() => {
      textarea.focus();

      const selectionStart = start + before.length;
      const selectionEnd = selectionStart + selected.length;

      textarea.setSelectionRange(selectionStart, selectionEnd);
    });
  }

  // Add a tag to the current note.
  function handleAddTag(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const value = tagInput.trim();

    if (!value) return;

    onAddTag(activeNote.id, value);
    setTagInput("");
  }

  // Delete the current note.
  function handleDelete() {
    setShowMenu(false);

    if (window.confirm("Are you sure you want to delete this note?")) {
      onDelete(activeNote.id);
    }
  }

  const toolbar = [
    {
      label: "Bold",
      icon: Bold,
      action: () => insertText("**", "**"),
    },
    {
      label: "Italic",
      icon: Italic,
      action: () => insertText("*", "*"),
    },
    {
      label: "Underline",
      icon: Underline,
      action: () => insertText("<u>", "</u>"),
    },
    {
      label: "Code",
      icon: Code,
      action: () => insertText("`", "`"),
    },
    {
      label: "Bullet list",
      icon: List,
      action: () => insertText("\n- "),
    },
    {
      label: "Checklist",
      icon: ListChecks,
      action: () => insertText("\n- [ ] "),
    },
    {
      label: "Link",
      icon: Link,
      action: () => insertText("[", "](https://)"),
    },
  ];

  return (
    <section
      className={`flex min-h-[390px] flex-col overflow-hidden rounded-xl border border-emerald-400/40 bg-[#061416]/95 ${
        expanded
          ? "fixed inset-3 z-[100] min-h-0 shadow-2xl shadow-black/70"
          : ""
      }`}
    >
      {/* Editor header */}
      <div className="flex min-h-10 items-center justify-between gap-2 border-b border-emerald-400/15 px-3">
        <div className="flex min-w-0 items-center gap-2">
          <FileText size={15} className="shrink-0 text-emerald-400" />

          <span className="truncate text-[11px] font-bold text-slate-100">
            {activeNote.title || "Untitled Note"}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => onTogglePin(activeNote.id)}
            title={activeNote.pinned ? "Unpin note" : "Pin note"}
            aria-label={activeNote.pinned ? "Unpin note" : "Pin note"}
            className={`rounded p-1.5 transition hover:bg-white/10 ${
              activeNote.pinned
                ? "text-amber-400"
                : "text-slate-500 hover:text-amber-300"
            }`}
          >
            <Star
              size={15}
              fill={activeNote.pinned ? "currentColor" : "none"}
            />
          </button>

          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            title={expanded ? "Close expanded editor" : "Expand editor"}
            aria-label={expanded ? "Close expanded editor" : "Expand editor"}
            className="rounded p-1.5 text-slate-500 transition hover:bg-white/10 hover:text-emerald-300"
          >
            {expanded ? <X size={15} /> : <Maximize2 size={15} />}
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowMenu((value) => !value)}
              aria-label="Note options"
              aria-expanded={showMenu}
              className="rounded p-1.5 text-slate-500 transition hover:bg-white/10 hover:text-white"
            >
              <MoreHorizontal size={17} />
            </button>

            {showMenu && (
              <div className="absolute right-0 top-8 z-20 w-36 rounded-lg border border-emerald-400/30 bg-[#091b1d] p-1 shadow-xl">
                <button
                  type="button"
                  onClick={handleDelete}
                  className="flex w-full items-center gap-2 rounded px-2 py-2 text-left text-[10px] text-red-400 transition hover:bg-red-400/10"
                >
                  <Trash2 size={13} />
                  DELETE NOTE
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Formatting toolbar */}
      <div className="flex flex-wrap items-center gap-1 border-b border-emerald-400/15 bg-black/10 px-2 py-1.5">
        <span className="px-1 font-mono text-[9px] text-emerald-400">MD</span>

        {toolbar.map(({ label, icon: Icon, action }) => (
          <button
            key={label}
            type="button"
            title={label}
            aria-label={label}
            onClick={action}
            className="grid size-7 place-items-center rounded text-slate-400 transition hover:bg-emerald-400/10 hover:text-emerald-300"
          >
            <Icon size={14} />
          </button>
        ))}
      </div>

      {/* Note content */}
      <div className="flex-1 space-y-3 overflow-y-auto p-3 sm:p-4">
        <input
          value={activeNote.title}
          onChange={(event) =>
            onUpdate(activeNote.id, {
              title: event.target.value,
            })
          }
          placeholder="Enter note title..."
          className="w-full bg-transparent font-['Rajdhani'] text-xl font-bold text-white outline-none placeholder:text-slate-600 sm:text-2xl"
        />

        {/* Note metadata */}
        <div className="flex flex-wrap items-center gap-2 text-[9px] text-slate-500">
          <span className="text-emerald-400">●</span>
          LAST EDITED: {formatNoteDate(activeNote.updatedAt)}
          <span>·</span>
          <select
            value={activeNote.notebookId}
            onChange={(event) =>
              onUpdate(activeNote.id, {
                notebookId: event.target.value,
              })
            }
            aria-label="Select notebook"
            className="max-w-[180px] bg-transparent text-[9px] text-emerald-300 outline-none"
          >
            {notebooks.map((book) => (
              <option key={book.id} value={book.id} className="bg-[#071719]">
                {book.name}
              </option>
            ))}
          </select>
        </div>

        {/* Markdown editor */}
        <textarea
          ref={contentRef}
          value={activeNote.content}
          onChange={(event) =>
            onUpdate(activeNote.id, {
              content: event.target.value,
            })
          }
          placeholder="Start writing your operational notes..."
          spellCheck
          className="min-h-[220px] w-full resize-y bg-transparent text-[12px] leading-7 text-slate-300 outline-none placeholder:text-slate-600"
        />

        {/* Tags */}
        <div className="border-t border-white/10 pt-3">
          <div className="mb-2 flex flex-wrap items-center gap-1.5">
            {activeNote.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/[0.07] px-2 py-1 text-[9px] text-emerald-300"
              >
                #{tag}
                <button
                  type="button"
                  onClick={() => onRemoveTag(activeNote.id, tag)}
                  aria-label={`Remove ${tag} tag`}
                  className="transition hover:text-white"
                >
                  <X size={10} />
                </button>
              </span>
            ))}

            <form onSubmit={handleAddTag} className="flex items-center">
              <input
                value={tagInput}
                onChange={(event) => setTagInput(event.target.value)}
                placeholder="Add tag..."
                className="w-20 bg-transparent px-1 text-[9px] text-slate-300 outline-none placeholder:text-slate-600"
              />

              <button
                type="submit"
                aria-label="Add tag"
                className="text-emerald-400 transition hover:text-emerald-300"
              >
                <Plus size={13} />
              </button>
            </form>
          </div>

          {/* Save status */}
          <div className="flex items-center justify-between gap-2 text-[9px] text-slate-500">
            <span className="flex items-center gap-1">
              <Pin size={12} className="text-emerald-400" />
              {activeNote.pinned ? "PINNED NOTE" : "LOCAL NOTE"}
            </span>

            <span className="flex items-center gap-1 text-emerald-400">
              <Save size={12} />
              AUTO-SAVED
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
