// projects.ts — the three real projects. All under active development.
// Descriptions come from the user's own words + live-site-verified facts only.

export type ProjectStatus = "active-development";

export interface Project {
  id: string;
  index: string;           // 01 / 02 / 03
  name: string;
  tagline: string;         // one line: what it is
  description: string;     // 2–3 lines, honest, WIP-framed
  stack: string[];         // technologies actually relevant
  liveUrl: string;
  repoUrl?: string;        // only where verified public
  screenshot: string;      // /work/*.webp
  status: ProjectStatus;
}

export const projects: Project[] = [
  {
    id: "openstudy",
    index: "01",
    name: "OpenStudy",
    tagline: "Education & study platform",
    description:
      "A study platform built around subjects, decks and focus sessions. Runs fully offline on-device with IndexedDB, works as an installable PWA, and syncs nothing to a server.",
    stack: ["Next.js", "TypeScript", "Dexie", "Zustand", "Tailwind CSS", "PWA"],
    liveUrl: "https://openstudy-v1.vercel.app/",
    repoUrl: "https://github.com/muhammadsaid16/OpenStudy",
    screenshot: "/work/openstudy.webp",
    status: "active-development",
  },
  {
    id: "hymeria",
    index: "02",
    name: "Hymeria Toolkit",
    tagline: "Local-first productivity toolkit for developers",
    description:
      "A developer workspace combining financial tracking, notes, and a kanban board in one dashboard. Local-first by design; GitHub sync is optional.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://hymeria-toolkit.vercel.app/",
    // repo omitted until user provides it
    screenshot: "/work/hymeria.webp",
    status: "active-development",
  },
  {
    id: "qestak",
    index: "03",
    name: "Qestak",
    tagline: "Installment & payment management",
    description:
      "قسطك — a bilingual (Arabic-first) platform that helps merchants manage installments: tracking, collection priorities, risk analysis, and contracts. Built offline-first.",
    stack: ["Next.js", "React", "TypeScript", "Dexie", "Tailwind CSS"],
    liveUrl: "https://qestak.vercel.app/",
    repoUrl: "https://github.com/muhammadsaid16/Qestak",
    screenshot: "/work/qestak.webp",
    status: "active-development",
  },
];
