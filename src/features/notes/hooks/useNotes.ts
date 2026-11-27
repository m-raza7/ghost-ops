import { useEffect, useMemo, useState } from "react";
import { initialNotes, initialNotebooks } from "../data/notesData";
import type { Note, Notebook, NoteSort } from "../types/note";

const NOTES_KEY = "ghost-ops-notes-v1";
const NOTEBOOKS_KEY = "ghost-ops-notebooks-v1";

function readStorage<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function createId() {
  return (
    globalThis.crypto?.randomUUID?.() ??
    `id-${Date.now()}-${Math.random().toString(36).slice(2)}`
  );
}

function isNote(value: unknown): value is Note {
  if (!value || typeof value !== "object") return false;

  const item = value as Record<string, unknown>;

  return (
    typeof item.id === "string" &&
    typeof item.title === "string" &&
    typeof item.content === "string" &&
    typeof item.notebookId === "string" &&
    Array.isArray(item.tags) &&
    item.tags.every((tag) => typeof tag === "string") &&
    typeof item.pinned === "boolean"
  );
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(() =>
    readStorage(NOTES_KEY, initialNotes),
  );

  const [notebooks, setNotebooks] = useState<Notebook[]>(() =>
    readStorage(NOTEBOOKS_KEY, initialNotebooks),
  );

  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(
    () => readStorage<Note[]>(NOTES_KEY, initialNotes)[0]?.id ?? null,
  );

  const [selectedNotebook, setSelectedNotebook] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<NoteSort>("recent");

  useEffect(() => {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(NOTEBOOKS_KEY, JSON.stringify(notebooks));
  }, [notebooks]);

  useEffect(() => {
    if (selectedNoteId && !notes.some((note) => note.id === selectedNoteId)) {
      setSelectedNoteId(notes[0]?.id ?? null);
    }
  }, [notes, selectedNoteId]);

  const filteredNotes = useMemo(() => {
    const query = search.trim().toLowerCase();

    return notes
      .filter((note) => {
        const matchesNotebook =
          selectedNotebook === "all" || note.notebookId === selectedNotebook;

        const matchesSearch =
          !query ||
          note.title.toLowerCase().includes(query) ||
          note.content.toLowerCase().includes(query) ||
          note.tags.some((tag) => tag.toLowerCase().includes(query));

        return matchesNotebook && matchesSearch;
      })
      .sort((a, b) => {
        if (sort === "alphabetical") {
          return a.title.localeCompare(b.title);
        }

        const aDate = new Date(a.updatedAt).getTime();
        const bDate = new Date(b.updatedAt).getTime();

        return sort === "oldest" ? aDate - bDate : bDate - aDate;
      });
  }, [notes, search, selectedNotebook, sort]);

  const selectedNote = notes.find((note) => note.id === selectedNoteId) ?? null;

  function createNote(title = "Untitled Note") {
    const now = new Date().toISOString();

    const note: Note = {
      id: createId(),
      title,
      content: "",
      notebookId: selectedNotebook !== "all" ? selectedNotebook : "missions",
      tags: [],
      pinned: false,
      createdAt: now,
      updatedAt: now,
    };

    setNotes((current) => [note, ...current]);
    setSelectedNoteId(note.id);

    return note;
  }

  function updateNote(id: string, changes: Partial<Note>) {
    setNotes((current) =>
      current.map((note) =>
        note.id === id
          ? {
              ...note,
              ...changes,
              id: note.id,
              updatedAt: new Date().toISOString(),
            }
          : note,
      ),
    );
  }

  function deleteNote(id: string) {
    setNotes((current) => current.filter((note) => note.id !== id));

    if (selectedNoteId === id) {
      const remaining = notes.filter((note) => note.id !== id);
      setSelectedNoteId(remaining[0]?.id ?? null);
    }
  }

  function togglePin(id: string) {
    const note = notes.find((item) => item.id === id);
    if (!note) return;

    updateNote(id, { pinned: !note.pinned });
  }

  function addTag(id: string, value: string) {
    const tag = value.trim().replace(/^#/, "");
    const note = notes.find((item) => item.id === id);

    if (
      !tag ||
      !note ||
      note.tags.some((item) => item.toLowerCase() === tag.toLowerCase())
    ) {
      return;
    }

    updateNote(id, { tags: [...note.tags, tag] });
  }

  function removeTag(id: string, tag: string) {
    const note = notes.find((item) => item.id === id);
    if (!note) return;

    updateNote(id, {
      tags: note.tags.filter((item) => item !== tag),
    });
  }

  function createNotebook(name: string) {
    const cleanName = name.trim();
    if (!cleanName) return;

    const notebook: Notebook = {
      id: createId(),
      name: cleanName,
      color: "#34d399",
    };

    setNotebooks((current) => [...current, notebook]);
    setSelectedNotebook(notebook.id);
  }

  function importNotes(data: unknown) {
    const payload =
      typeof data === "object" && data !== null && "notes" in data
        ? (data as { notes: unknown }).notes
        : data;

    if (!Array.isArray(payload)) {
      throw new Error("The imported file does not contain a notes array.");
    }

    const validNotes = payload.filter(isNote);

    if (validNotes.length === 0 && payload.length > 0) {
      throw new Error("No valid notes were found in the file.");
    }

    setNotes((current) => {
      const existingIds = new Set(current.map((note) => note.id));
      const imported = validNotes
        .filter((note) => !existingIds.has(note.id))
        .map((note) => ({
          ...note,
          createdAt: note.createdAt || new Date().toISOString(),
          updatedAt: note.updatedAt || new Date().toISOString(),
        }));

      return [...imported, ...current];
    });

    return validNotes.length;
  }

  return {
    notes,
    notebooks,
    filteredNotes,
    selectedNote,
    selectedNoteId,
    selectedNotebook,
    search,
    sort,
    setSearch,
    setSort,
    setSelectedNoteId,
    setSelectedNotebook,
    createNote,
    updateNote,
    deleteNote,
    togglePin,
    addTag,
    removeTag,
    createNotebook,
    importNotes,
  };
}
