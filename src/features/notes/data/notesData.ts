import type { Note, Notebook } from "../types/note";

export const initialNotebooks: Notebook[] = [
  { id: "missions", name: "Missions & Operations", color: "#34d399" },
  { id: "training", name: "Training & Skills", color: "#38bdf8" },
  { id: "projects", name: "Projects & Development", color: "#a78bfa" },
  { id: "personal", name: "Personal Plans", color: "#f59e0b" },
  { id: "learning", name: "Learning & Resources", color: "#22d3ee" },
  { id: "ideas", name: "Ideas & Research", color: "#f472b6" },
  { id: "logs", name: "Logs & Reports", color: "#a3e635" },
  { id: "archive", name: "Archive", color: "#94a3b8" },
];

const timestamp = new Date().toISOString();

export const initialNotes: Note[] = [
  {
    id: "note-001",
    title: "Operation Iron Resolve – Plan",
    content: `# Operation Iron Resolve

## Mission Objective
- Recon and secure Sector D-5.
- Gather intel on enemy activity.
- Extract team and data safely.

## Mission Details
- Operation ID: OP-IR-001
- Priority: HIGH
- Team: Alpha-01
- Location: Sector D-5
- ETA: 28 Nov 2026 | 05:30 Hrs

## Action Items
- [ ] Finalize route and extraction point.
- [x] Team briefing and role assignment.
- [ ] Equipment and communication check.
- [ ] Weather and terrain re-validation.`,
    notebookId: "missions",
    tags: ["mission", "plan", "alpha-01"],
    pinned: true,
    createdAt: timestamp,
    updatedAt: timestamp,
  },
  {
    id: "note-002",
    title: "Training – Cyber Ops",
    content:
      "Cybersecurity fundamentals, network security, ethical hacking and practical lab exercises.",
    notebookId: "training",
    tags: ["training", "cyber"],
    pinned: false,
    createdAt: timestamp,
    updatedAt: timestamp,
  },
  {
    id: "note-003",
    title: "Fitness & Endurance Plan",
    content:
      "Daily workout, stamina development, strength training and endurance tracking.",
    notebookId: "personal",
    tags: ["fitness", "health"],
    pinned: false,
    createdAt: timestamp,
    updatedAt: timestamp,
  },
  {
    id: "note-004",
    title: "AI Project – Ghost Ops",
    content:
      "Features, modules, technology stack, voice assistant integration and development roadmap.",
    notebookId: "projects",
    tags: ["project", "development"],
    pinned: false,
    createdAt: timestamp,
    updatedAt: timestamp,
  },
  {
    id: "note-005",
    title: "Books & Learning Resources",
    content:
      "Cybersecurity, software engineering, AI and leadership learning resources.",
    notebookId: "learning",
    tags: ["learning", "books"],
    pinned: false,
    createdAt: timestamp,
    updatedAt: timestamp,
  },
];

export function formatNoteDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  const today = new Date();

  if (date.toDateString() === today.toDateString()) {
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
  });
}
