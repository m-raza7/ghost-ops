export interface Note {
  id: string;
  title: string;
  content: string;
  notebookId: string;
  tags: string[];
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Notebook {
  id: string;
  name: string;
  color: string;
}

export type NoteSort = "recent" | "oldest" | "alphabetical";

export type QuickTool =
  | "checklist"
  | "daily-log"
  | "todo"
  | "voice-note"
  | "sketch"
  | "scan";
