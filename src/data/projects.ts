export type Accent = "amethyst" | "emerald" | "gold";

export interface Project {
  /** URL-safe id; matches the folder under /projects/ */
  slug: string;
  title: string;
  blurb: string;
  tags: string[];
  /** Where the live demo lives. Internal route or full URL. */
  href: string;
  accent: Accent;
  year: string;
}

/* ------------------------------------------------------------------
   Add a new website demo:
   1. Put the build in /public/projects/<slug>/  (or a page under
      /src/pages/projects/<slug>/index.astro)
   2. Add one object to this array. The animated card appears on the
      hub automatically — no component edits required.
   ------------------------------------------------------------------ */
export const projects: Project[] = [
  {
    slug: "kingdom-cars",
    title: "Kingdom Cars",
    blurb: "Live-inventory dealership site with brushed-gold detailing.",
    tags: ["E-commerce", "Live data"],
    href: "/projects/kingdom-cars/",
    accent: "gold",
    year: "2026",
  },
  {
    slug: "lumina-mall",
    title: "Lumina Mall",
    blurb: "Cinematic virtual shopping directory across 58 retailers.",
    tags: ["Directory", "Node scraper"],
    href: "/projects/lumina-mall/",
    accent: "amethyst",
    year: "2026",
  },
  {
    slug: "nexus-jeopardy",
    title: "Nexus Jeopardy",
    blurb: "Real-time multiplayer game show with a Socket.IO buzzer system.",
    tags: ["Game", "Realtime"],
    href: "/projects/nexus-jeopardy/",
    accent: "emerald",
    year: "2026",
  },
];
