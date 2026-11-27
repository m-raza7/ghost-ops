import { useMemo } from "react";
import { motion } from "motion/react";
import { toast, Toaster } from "sonner";

import { NotesHeader } from "./components/NotesHeader";
import { NotesToolbar } from "./components/NotesToolbar";
import { NotesList } from "./components/NotesList";
import { NoteEditor } from "./components/NoteEditor";
import { NotebookPanel } from "./components/NotebookPanel";
import { PinnedNotes } from "./components/PinnedNotes";
import { QuickTools } from "./components/QuickTools";

import { useNotes } from "./hooks/useNotes";
import type { QuickTool } from "./types/note";

// ======================================================
// QUICK TOOL NOTE TEMPLATES
// ======================================================

const toolTemplates: Record<
  QuickTool,
  { title: string; content: string; tags: string[] }
> = {
  checklist: {
    title: "New Checklist",
    content: `# Checklist

## Mission Objectives
- [ ] First task
- [ ] Second task
- [ ] Third task

## Notes
- 
`,
    tags: ["checklist"],
  },

  "daily-log": {
    title: `Daily Log – ${new Date().toLocaleDateString("en-GB")}`,
    content: `# Daily Operations Log

## Date
${new Date().toLocaleDateString("en-GB")}

## Objectives
- 

## Completed
- 

## Issues / Observations
- 

## Next Actions
- 
`,
    tags: ["daily-log"],
  },

  todo: {
    title: "New To-Do List",
    content: `# Tasks

## Priority
- [ ] 

## In Progress
- [ ] 

## Completed
- [ ] 
`,
    tags: ["todo"],
  },

  "voice-note": {
    title: "Voice Note",
    content: `# Voice Note

## Recording Status
Not started

## Transcript
Write or paste your voice transcript here.

## Additional Notes
- 
`,
    tags: ["voice-note"],
  },

  sketch: {
    title: "Field Sketch Notes",
    content: `# Field Sketch

## Subject
- 

## Observations
- 

## Reference / Image Link
- 

## Notes
- 
`,
    tags: ["sketch"],
  },

  scan: {
    title: "Scanned Document Notes",
    content: `# Scanned Document

## Document Name
- 

## Extracted Text
Paste the scanned text here.

## Summary
- 

## Follow-up
- 
`,
    tags: ["scan"],
  },
};

// ======================================================
// NOTES PAGE
// ======================================================

export function NotesPage() {
  const {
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
  } = useNotes();

  // ====================================================
  // NOTEBOOK COUNTS
  // ====================================================

  const notebookCounts = useMemo(
    () => (notebookId: string) =>
      notes.filter((note) => note.notebookId === notebookId).length,
    [notes],
  );

  // ====================================================
  // CREATE NOTE
  // ====================================================

  const handleNewNote = () => {
    const note = createNote();

    setSelectedNoteId(note.id);
    toast.success("New note created");
  };

  // ====================================================
  // CREATE NOTEBOOK
  // ====================================================

  const handleNewNotebook = () => {
    const name = window.prompt("Enter notebook name:");

    if (!name?.trim()) return;

    createNotebook(name.trim());
    toast.success("Notebook created");
  };

  // ====================================================
  // EXPORT NOTES
  // ====================================================

  const handleExport = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      application: "GHOST OPS Notes Center",
      notes,
      notebooks,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = `ghost-ops-notes-${Date.now()}.json`;

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    toast.success("Notes exported successfully");
  };

  // ====================================================
  // IMPORT NOTES
  // ====================================================

  const handleImport = (data: unknown) => {
    const payload =
      typeof data === "object" && data !== null && "notes" in data
        ? (data as { notes: unknown }).notes
        : data;

    importNotes(payload);

    toast.success("Notes imported successfully");
  };

  // ====================================================
  // QUICK TOOL HANDLER
  // ====================================================

  const handleQuickTool = (tool: QuickTool) => {
    const template = toolTemplates[tool];

    if (!template) {
      toast.error("Unknown quick tool");
      return;
    }

    const note = createNote(template.title);

    updateNote(note.id, {
      content: template.content,
      tags: template.tags,
    });

    setSelectedNoteId(note.id);

    switch (tool) {
      case "voice-note":
        toast.info(
          "Voice note template created. Microphone transcription is not connected yet.",
        );
        break;

      case "scan":
        toast.info(
          "Scan notes template created. Document scanning is not connected yet.",
        );
        break;

      case "sketch":
        toast.info(
          "Field sketch template created. Drawing canvas is not connected yet.",
        );
        break;

      default:
        toast.success(`${template.title} created`);
        break;
    }
  };

  // ====================================================
  // PAGE UI
  // ====================================================

  return (
    <div className="relative min-h-full w-full overflow-hidden bg-[#061013] text-slate-200">
      {/* Toast notifications */}
      <Toaster
        position="top-right"
        theme="dark"
        toastOptions={{
          style: {
            background: "#091b1d",
            border: "1px solid rgba(52,211,153,.25)",
            color: "#e2e8f0",
          },
        }}
      />

      {/* Background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(52,211,153,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,.035) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1700px] p-3 sm:p-4 lg:p-5">
        {/* Page header */}
        <NotesHeader notes={notes} notebooksCount={notebooks.length} />

        {/* Toolbar */}
        <NotesToolbar
          search={search}
          sort={sort}
          onSearch={setSearch}
          onSort={setSort}
          onNewNote={handleNewNote}
          onNewNotebook={handleNewNotebook}
          onImport={handleImport}
          onExport={handleExport}
        />

        {/* Main editor workspace */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="grid grid-cols-1 items-start gap-3 xl:grid-cols-[minmax(260px,0.85fr)_minmax(0,1.55fr)]"
        >
          {/* Notes list */}
          <NotesList
            notes={filteredNotes}
            selectedNoteId={selectedNoteId}
            onSelect={setSelectedNoteId}
            onTogglePin={togglePin}
          />

          {/* Note editor */}
          <NoteEditor
            note={selectedNote}
            notebooks={notebooks}
            onUpdate={updateNote}
            onDelete={deleteNote}
            onTogglePin={togglePin}
            onAddTag={addTag}
            onRemoveTag={removeTag}
          />
        </motion.div>

        {/* Bottom panels */}
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          <NotebookPanel
            notebooks={notebooks}
            selectedNotebook={selectedNotebook}
            notesCount={notebookCounts}
            onSelect={setSelectedNotebook}
            onCreate={createNotebook}
          />

          <PinnedNotes
            notes={notes}
            onSelect={(id) => {
              setSelectedNotebook("all");
              setSelectedNoteId(id);
            }}
          />

          <QuickTools onCreate={handleQuickTool} />
        </div>

        {/* System footer */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-emerald-400/15 px-1 pt-2 font-mono text-[8px] tracking-wider text-slate-500">
          <span>GHOST OPS / KNOWLEDGE SYSTEM</span>

          <span className="text-emerald-400">
            {notes.length} NOTES · LOCAL STORAGE
          </span>
        </div>
      </div>
    </div>
  );
}
