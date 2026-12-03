// projects.ts — the live projects. All under active development.
// Descriptions come from the user's own words + live-site-verified facts only.

export type ProjectStatus = "active-development";

export interface Project {
  id: string;
  index: string;           // 01 – 06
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
    id: "ruvren",
    index: "01",
    name: "Ruvren",
    tagline: "Knowledge OS — spaced repetition & study hub",
    description:
      "A knowledge OS built around subjects, decks and focus sessions. Runs fully offline on-device with IndexedDB, works as an installable PWA, and syncs nothing to a server.",
    stack: ["Next.js", "TypeScript", "Dexie", "Zustand", "Tailwind CSS", "PWA"],
    liveUrl: "https://ruvren.vercel.app/",
    repoUrl: "https://github.com/muhammadsaid16/Ruvren",
    screenshot: "/work/ruvren.webp",
    status: "active-development",
  },
  {
    id: "ledger",
    index: "02",
    name: "Ledger",
    tagline: "Offline-first life console — routines, money & goals",
    description:
      "An offline-first life console: routines, money and goals, with a coach that reads the record. Built as a fast React + Vite app that keeps working without a network.",
    stack: ["React", "Vite"],
    liveUrl: "https://routinex-one.vercel.app/",
    // repo omitted until user provides it
    screenshot: "/work/ledger.webp",
    status: "active-development",
  },
  {
    id: "quran-cognitive-os",
    index: "03",
    name: "Quran Cognitive OS",
    tagline: "باب الإتقان — local-first Quran memorization & retention",
    description:
      "A privacy-first, offline-capable platform for Quran memorizers. Recitation is measured by on-device speech recognition (sherpa-onnx), reviews are scheduled with FSRS, and audio never leaves the device.",
    stack: ["Next.js", "TypeScript", "sherpa-onnx", "FSRS", "Dexie", "PWA"],
    liveUrl: "https://quran-project.newmosaeed.workers.dev/",
    // repo omitted until user provides it
    screenshot: "/work/quran.webp",
    status: "active-development",
  },
  {
    id: "atelier-os",
    index: "04",
    name: "atelier.os",
    tagline: "Local-first booking & client management workspace",
    description:
      "A local-first booking and client management workspace with presets for clinics, gyms, freelancers, and salons. Keeps schedules, client details, and daily operations on-device in your browser with no account or cloud sync required.",
    stack: ["Next.js", "React", "TypeScript", "Dexie", "Zustand", "Tailwind CSS"],
    liveUrl: "https://my-app-orpin-mu-89.vercel.app/",
    repoUrl: "https://github.com/muhammadsaid16/atelier",
    screenshot: "/work/atelier.webp",
    status: "active-development",
  },
  {
    id: "qestak",
    index: "05",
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
  {
    id: "kinetix-studio",
    index: "06",
    name: "Kinetix Studio",
    tagline: "SVG logo motion studio — 20 templates & browser video export",
    description:
      "A client-side SVG logo motion studio with 20 procedural templates, geometry analysis, and bilingual EN/AR support. Customize colors, timing and framing, then export video or transparent frames locally in your browser.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "WebCodecs"],
    liveUrl: "https://animation-amber-ten.vercel.app/",
    screenshot: "/work/kinetix.webp",
    status: "active-development",
  },
];
