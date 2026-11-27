import type { Operator, Team, TeamAssignment } from "../types/team";

// ==================================================
// GHOST OPS — OPERATIONAL UNITS
// ==================================================

export const initialTeams: Team[] = [
  {
    id: "alpha",
    name: "ALPHA",
    code: "A-01",
    role: "Primary Operations",
    description:
      "Primary unit responsible for operational readiness, coordinated exercises and field leadership.",
    accent: "#65e6a8",
    commander: "COMMANDER-01",
    motto: "FIRST TO RESPOND",
  },
  {
    id: "bravo",
    name: "BRAVO",
    code: "B-02",
    role: "Specialist Operations",
    description:
      "Specialist unit focused on communications, technical systems and advanced operator development.",
    accent: "#75baff",
    commander: "COMMANDER-02",
    motto: "PRECISION THROUGH UNITY",
  },
  {
    id: "charlie",
    name: "CHARLIE",
    code: "C-03",
    role: "Training & Development",
    description:
      "Training division responsible for operator education, qualifications and professional development.",
    accent: "#f2bd68",
    commander: "COMMANDER-03",
    motto: "TRAIN TO EXCEL",
  },
  {
    id: "delta",
    name: "DELTA",
    code: "D-04",
    role: "Special Assignments",
    description:
      "Advanced project unit for restricted exercises, specialist assessments and demonstration assignments.",
    accent: "#c69aff",
    commander: "COMMANDER-04",
    motto: "BEYOND THE ORDINARY",
  },
];

// ==================================================
// GHOST OPS — PERSONNEL REGISTRY
// ==================================================

export const initialOperators: Operator[] = [
  // ----------------------------------------------
  // ALPHA UNIT
  // ----------------------------------------------

  {
    id: "OP-001",
    callsign: "PHANTOM",
    name: "Alex Morgan",
    rank: "Senior Operator",
    teamId: "alpha",
    specialization: "Communications",
    status: "available",
    joinedAt: "2026-01-12",
    courses: [
      {
        id: "CR-01",
        name: "Commando Course",
        status: "completed",
        progress: 100,
      },
      {
        id: "CR-02",
        name: "Leadership Program",
        status: "in-progress",
        progress: 65,
      },
    ],
  },
  {
    id: "OP-002",
    callsign: "NOMAD",
    name: "Daniel Carter",
    rank: "Operator",
    teamId: "alpha",
    specialization: "Field Operations",
    status: "training",
    joinedAt: "2026-02-05",
    courses: [
      {
        id: "CR-03",
        name: "Advanced Operator Course",
        status: "in-progress",
        progress: 55,
      },
      {
        id: "CR-04",
        name: "Probationary Operator Program",
        status: "completed",
        progress: 100,
      },
    ],
  },
  {
    id: "OP-009",
    callsign: "TITAN",
    name: "James Wilson",
    rank: "Operator",
    teamId: "alpha",
    specialization: "Operational Coordination",
    status: "available",
    joinedAt: "2026-03-15",
    courses: [
      {
        id: "CR-09",
        name: "Leadership Program",
        status: "in-progress",
        progress: 40,
      },
    ],
  },

  // ----------------------------------------------
  // BRAVO UNIT
  // ----------------------------------------------

  {
    id: "OP-003",
    callsign: "VECTOR",
    name: "Ryan Brooks",
    rank: "Technical Specialist",
    teamId: "bravo",
    specialization: "Technical Systems",
    status: "available",
    joinedAt: "2026-01-20",
    courses: [
      {
        id: "CR-05",
        name: "Technical Specialist Course",
        status: "completed",
        progress: 100,
      },
    ],
  },
  {
    id: "OP-004",
    callsign: "ECHO",
    name: "Michael Reed",
    rank: "Operator",
    teamId: "bravo",
    specialization: "Communications",
    status: "deployed",
    joinedAt: "2026-03-10",
    courses: [
      {
        id: "CR-06",
        name: "Communications Specialist Course",
        status: "in-progress",
        progress: 75,
      },
    ],
  },
  {
    id: "OP-010",
    callsign: "CIPHER",
    name: "David Parker",
    rank: "Technical Operator",
    teamId: "bravo",
    specialization: "Systems Support",
    status: "training",
    joinedAt: "2026-04-12",
    courses: [
      {
        id: "CR-10",
        name: "Technical Systems Program",
        status: "in-progress",
        progress: 45,
      },
    ],
  },

  // ----------------------------------------------
  // CHARLIE UNIT
  // ----------------------------------------------

  {
    id: "OP-005",
    callsign: "ATLAS",
    name: "Noah Bennett",
    rank: "Trainee",
    teamId: "charlie",
    specialization: "Operator Development",
    status: "training",
    joinedAt: "2026-04-01",
    courses: [
      {
        id: "CR-07",
        name: "Commando Course",
        status: "in-progress",
        progress: 35,
      },
      {
        id: "CR-08",
        name: "Probationary Operator Program",
        status: "completed",
        progress: 100,
      },
    ],
  },
  {
    id: "OP-006",
    callsign: "ORBIT",
    name: "Ethan Cole",
    rank: "Training Specialist",
    teamId: "charlie",
    specialization: "Training & Assessment",
    status: "available",
    joinedAt: "2026-02-18",
    courses: [
      {
        id: "CR-11",
        name: "Instructor Development",
        status: "completed",
        progress: 100,
      },
    ],
  },
  {
    id: "OP-011",
    callsign: "CADET",
    name: "Benjamin Scott",
    rank: "Trainee",
    teamId: "charlie",
    specialization: "Professional Development",
    status: "training",
    joinedAt: "2026-05-02",
    courses: [
      {
        id: "CR-12",
        name: "Foundation Training Program",
        status: "in-progress",
        progress: 60,
      },
    ],
  },

  // ----------------------------------------------
  // DELTA UNIT
  // ----------------------------------------------

  {
    id: "OP-007",
    callsign: "SPECTER",
    name: "Lucas Hayes",
    rank: "Senior Operator",
    teamId: "delta",
    specialization: "Advanced Exercises",
    status: "available",
    joinedAt: "2026-01-30",
    courses: [
      {
        id: "CR-13",
        name: "Advanced Specialist Course",
        status: "completed",
        progress: 100,
      },
    ],
  },
  {
    id: "OP-008",
    callsign: "RAVEN",
    name: "Oliver Stone",
    rank: "Operator",
    teamId: "delta",
    specialization: "Mission Support",
    status: "deployed",
    joinedAt: "2026-03-22",
    courses: [
      {
        id: "CR-14",
        name: "Leadership Program",
        status: "in-progress",
        progress: 70,
      },
    ],
  },
  {
    id: "OP-012",
    callsign: "ONYX",
    name: "William Foster",
    rank: "Specialist Operator",
    teamId: "delta",
    specialization: "Advanced Project Support",
    status: "available",
    joinedAt: "2026-04-20",
    courses: [
      {
        id: "CR-15",
        name: "Advanced Specialist Course",
        status: "in-progress",
        progress: 80,
      },
    ],
  },
];

// ==================================================
// GHOST OPS — UNIT ASSIGNMENTS
// ==================================================

export const initialAssignments: TeamAssignment[] = [
  {
    id: "AS-001",
    title: "Operation Nightfall",
    teamId: "alpha",
    classification: "confidential",
    status: "active",
    date: "2026-11-26",
    description:
      "Fictional command exercise focused on team coordination and operational readiness.",
  },
  {
    id: "AS-002",
    title: "Technical Readiness Exercise",
    teamId: "bravo",
    classification: "restricted",
    status: "planned",
    date: "2026-11-28",
    description:
      "Technical systems, communications and specialist assessment exercise.",
  },
  {
    id: "AS-003",
    title: "Operator Development Program",
    teamId: "charlie",
    classification: "standard",
    status: "active",
    date: "2026-11-27",
    description:
      "Fictional operator training, qualification and assessment program.",
  },
  {
    id: "AS-004",
    title: "Project Blackout",
    teamId: "delta",
    classification: "top-secret",
    status: "planned",
    date: "2026-12-02",
    description:
      "Fictional restricted-access portfolio demonstration and project exercise.",
  },
  {
    id: "AS-005",
    title: "Leadership Assessment",
    teamId: "alpha",
    classification: "standard",
    status: "planned",
    date: "2026-12-04",
    description: "Leadership development and team performance assessment.",
  },
  {
    id: "AS-006",
    title: "Systems Integration Exercise",
    teamId: "bravo",
    classification: "confidential",
    status: "planned",
    date: "2026-12-06",
    description:
      "Fictional technical integration and communications assessment.",
  },
  {
    id: "AS-007",
    title: "Advanced Training Assessment",
    teamId: "charlie",
    classification: "restricted",
    status: "planned",
    date: "2026-12-08",
    description: "Operator qualification review and training evaluation.",
  },
  {
    id: "AS-008",
    title: "Special Project Evaluation",
    teamId: "delta",
    classification: "top-secret",
    status: "active",
    date: "2026-12-10",
    description:
      "Fictional advanced project evaluation for the GHOST OPS demonstration.",
  },
];
