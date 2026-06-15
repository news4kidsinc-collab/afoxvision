export type Accent = "flame" | "amber" | "rust";

export interface Project {
  /** URL-safe id, used for the view-transition name */
  slug: string;
  title: string;
  blurb: string;
  tags: string[];
  /** Live product URL. External links open in a new tab automatically. */
  href: string;
  accent: Accent;
  year: string;
  /** Optional self-hosted preview at /public/thumbnails/<slug>.jpg */
  image?: string;
}

/* ------------------------------------------------------------------
   Add a new working product:
   Copy any block below, change the values, and push. The animated
   card appears on the hub automatically and links to the live site.
   ------------------------------------------------------------------ */
export const projects: Project[] = [
  {
    slug: "cleanai",
    title: "CleanAI",
    blurb:
      "Strips Markdown, invisible characters, and AI filler from any text — fully in the browser, nothing uploaded.",
    tags: ["Tool", "Privacy-first"],
    href: "https://getcleanai.com",
    accent: "flame",
    year: "2026",
  },
  {
    slug: "admin-school",
    title: "Admin School",
    blurb:
      "A role-based school administration platform with teacher, student, and admin access built on secure data policies.",
    tags: ["EdTech", "Platform"],
    href: "https://adminschoolsite.com",
    accent: "amber",
    year: "2026",
  },
  {
    slug: "geoquest",
    title: "GeoQuest",
    blurb:
      "A 14-realm gamified geometry curriculum that turns a full homeschool course into an adventure.",
    tags: ["EdTech", "Game"],
    href: "https://thegeometryquest.com",
    accent: "rust",
    year: "2026",
  },
  {
    slug: "readquest",
    title: "ReadQuest",
    blurb:
      "A K-12 literacy RPG spanning five reading bands, with progress saved as students level up through the realms.",
    tags: ["EdTech", "Game"],
    href: "https://thereadingquest.com",
    accent: "amber",
    year: "2026",
  },
  {
    slug: "bible-journey-plan",
    title: "Bible Journey Plan",
    blurb:
      "A guided KJV reading and devotional companion that walks you through Scripture day by day.",
    tags: ["Faith", "KJV"],
    href: "https://biblejourneyplan.com/#today",
    accent: "amber",
    year: "2026",
  },
  {
    slug: "phase-10-pro",
    title: "Phase 10 Pro",
    blurb:
      "A dark, glass-finished digital scorekeeper for Phase 10 with rule variants and mid-game editing.",
    tags: ["Game", "Tool"],
    href: "https://phasetenscore.com",
    accent: "flame",
    year: "2026",
  },
  {
    slug: "taskspark-family",
    title: "TaskSpark Family",
    blurb:
      "A family chore and reward planner that turns everyday tasks into a points system kids actually follow.",
    tags: ["Family", "PWA"],
    href: "https://taskspark-family.netlify.app",
    accent: "rust",
    year: "2026",
  },
  {
    slug: "nexus-jeopardy",
    title: "Nexus Jeopardy",
    blurb:
      "A cinematic multiplayer game show with an AI host, 30 categories, and full Daily Double and Final rounds.",
    tags: ["Game", "Multiplayer"],
    href: "https://incredible-blini-897a6b.netlify.app",
    accent: "flame",
    year: "2026",
  },
  {
    slug: "wordlock",
    title: "WordLock",
    blurb:
      "Eight immersive KJV escape rooms where every clue and riddle is drawn straight from Scripture.",
    tags: ["Faith", "Game"],
    href: "https://stalwart-praline-7c0afc.netlify.app",
    accent: "amber",
    year: "2026",
  },
  {
    slug: "wise-steward",
    title: "The Wise Steward",
    blurb:
      "A branching narrative game about money, faith, and the choices that shape a life — four chapters, five endings.",
    tags: ["Faith", "Game"],
    href: "https://splendorous-bublanina-1f8e57.netlify.app",
    accent: "rust",
    year: "2026",
  },
  {
    slug: "fox-forge-fitness",
    title: "Fox Forge Fitness",
    blurb:
      "Enter your maxes and a goal, and it writes a complete 13-week strength program with the exact weight on every bar.",
    tags: ["Fitness", "Tool"],
    href: "https://meek-churros-1c708e.netlify.app",
    accent: "flame",
    year: "2026",
  },
  {
    slug: "legacypath",
    title: "LegacyPath",
    blurb:
      "A calm, plain-language family future planner that turns simple answers into an estate-preparation action plan.",
    tags: ["Planning", "Family"],
    href: "https://aesthetic-flan-af022d.netlify.app",
    accent: "rust",
    year: "2026",
  },
  {
    slug: "stockpal",
    title: "StockPAL",
    blurb:
      "A real-time position sizing, risk-to-reward, and trade journaling dashboard for disciplined trade planning.",
    tags: ["Finance", "Tool"],
    href: "https://silly-unicorn-95af22.netlify.app",
    accent: "amber",
    year: "2026",
  },
  {
    slug: "homemade-verified",
    title: "Homemade Verified",
    blurb:
      "Community-tested recipes for drinks, cleaners, and soaps, ranked by real effectiveness data.",
    tags: ["Lifestyle", "Directory"],
    href: "https://merry-gecko-5bcfe1.netlify.app",
    accent: "flame",
    year: "2026",
  },
];
