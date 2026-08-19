export type Accent = "flame" | "amber" | "rust";

export interface Project {
  slug: string;
  title: string;
  blurb: string;
  tags: string[];
  href: string;
  accent: Accent;
  year: string;
  /** Self hosted cover image generated for this site. */
  image: string;
}

export const projects: Project[] = [
  {
    slug: "cleanai",
    title: "CleanAI",
    blurb:
      "CleanAI takes messy text from any AI assistant and instantly strips out the leftover formatting that gives it away. It clears markdown symbols, invisible characters, filler phrases, and copy and paste artifacts in a single click. Everything runs entirely inside your browser, so nothing you paste is ever uploaded or stored anywhere. What you get back is clean, natural, ready to publish text in just a few seconds.",
    tags: ["Tool", "Privacy first"],
    href: "https://getcleanai.com",
    accent: "flame",
    year: "2026",
    image: "/thumbnails/cleanai.jpg",
  },
  {
    slug: "admin-school",
    title: "Admin School",
    blurb:
      "Admin School is a complete administration platform for running a school online. It gives administrators, teachers, and students their own secure sign in and their own view of the tools that matter to them. Permissions and records are protected by strict access rules, so every person sees only what they are meant to. It brings scheduling, rosters, and daily management into one calm, organized place that is easy to trust.",
    tags: ["EdTech", "Platform"],
    href: "https://adminschoolsite.com",
    accent: "amber",
    year: "2026",
    image: "/thumbnails/admin-school.jpg",
  },
  {
    slug: "geoquest",
    title: "GeoQuest",
    blurb:
      "GeoQuest turns a full homeschool geometry course into a sweeping adventure across fourteen realms. Students move through carefully sequenced challenges that teach real concepts while feeling far more like a game than a worksheet. Each realm builds on the one before it, rewarding curiosity and steady effort along the way. It is geometry reimagined as a journey that students actually want to finish.",
    tags: ["EdTech", "Game"],
    href: "https://thegeometryquest.com",
    accent: "rust",
    year: "2026",
    image: "/thumbnails/geoquest.jpg",
  },
  {
    slug: "readquest",
    title: "ReadQuest",
    blurb:
      "ReadQuest is a reading role playing game that spans five bands, from the very earliest readers all the way up through high school. Young learners level up as they read, with their progress saved so they can return and continue their story whenever they like. The world is built to make practice feel like play, pulling students forward chapter by chapter. It turns the work of building literacy into something kids genuinely look forward to.",
    tags: ["EdTech", "Game"],
    href: "https://thereadingquest.com",
    accent: "amber",
    year: "2026",
    image: "/thumbnails/readquest.jpg",
  },
  {
    slug: "bible-journey-plan",
    title: "Bible Journey Plan",
    blurb:
      "Bible Journey Plan is a guided companion that walks you through Scripture one day at a time. Each day pairs a passage with a short devotional reflection, using the King James Version as its foundation. The plan is designed to make a daily reading habit feel approachable and rewarding rather than overwhelming. Over the weeks it carries you steadily through the text, one faithful step after another.",
    tags: ["Faith", "KJV"],
    href: "https://biblejourneyplan.com/#today",
    accent: "amber",
    year: "2026",
    image: "/thumbnails/bible-journey-plan.jpg",
  },
  {
    slug: "phase-10-pro",
    title: "Phase 10 Pro",
    blurb:
      "Phase 10 Pro is a polished digital scorekeeper for the card game, finished in a dark, glassy style. It tracks every player and every phase, supports the popular rule variants, and lets you edit names and scores right in the middle of a game. The interface stays clear and fast, so the focus stays on playing instead of on paperwork. It is the quiet companion that makes game night run smoothly.",
    tags: ["Game", "Tool"],
    href: "https://phasetenscore.com",
    accent: "flame",
    year: "2026",
    image: "/thumbnails/phase-10-pro.jpg",
  },
  {
    slug: "taskspark-family",
    title: "TaskSpark Family",
    blurb:
      "TaskSpark Family turns the everyday work of running a household into a friendly points and rewards system that children actually follow. Parents assign chores, set rewards, and watch progress add up, while kids stay motivated by earning toward goals they care about. It installs like an app and works offline, so it is always close at hand. The result is a calmer home and a little more buy in from everyone.",
    tags: ["Family", "PWA"],
    href: "https://taskspark-family.netlify.app",
    accent: "rust",
    year: "2026",
    image: "/thumbnails/taskspark-family.jpg",
  },
  {
    slug: "nexus-jeopardy",
    title: "Nexus Jeopardy",
    blurb:
      "Nexus Jeopardy is a cinematic multiplayer game show hosted by an animated AI presenter. You register up to six contestants, choose your categories from a deep database, and play across a full board complete with daily doubles and a final round. Scores, wagers, and dramatic reveals are all handled for you, so anyone can host the game with ease. It brings the energy of a television quiz show straight to your living room or classroom.",
    tags: ["Game", "Multiplayer"],
    href: "https://incredible-blini-897a6b.netlify.app",
    accent: "flame",
    year: "2026",
    image: "/thumbnails/nexus-jeopardy.jpg",
  },
  {
    slug: "wordlock",
    title: "WordLock",
    blurb:
      "WordLock is a collection of immersive escape rooms built entirely around Scripture. Players move through eight themed chambers, solving ciphers, riddles, and locks where every answer is drawn straight from the King James Version. Progress and badges are saved as players unlock each final verse. It is designed to help students fall in love with the actual words of the text while having genuine fun.",
    tags: ["Faith", "Game"],
    href: "https://stalwart-praline-7c0afc.netlify.app",
    accent: "amber",
    year: "2026",
    image: "/thumbnails/wordlock.jpg",
  },
  {
    slug: "wise-steward",
    title: "The Wise Steward",
    blurb:
      "The Wise Steward is a branching narrative game about money, faith, and the choices that quietly shape a life. Across four chapters and eight decisions, your values rise and fall and lead you toward one of five different endings. The story invites reflection without ever lecturing, letting the consequences do the teaching. It is a thoughtful and replayable look at what it means to steward what you have been given.",
    tags: ["Faith", "Game"],
    href: "https://splendorous-bublanina-1f8e57.netlify.app",
    accent: "rust",
    year: "2026",
    image: "/thumbnails/wise-steward.jpg",
  },
  {
    slug: "fox-forge-fitness",
    title: "Fox Forge Fitness",
    blurb:
      "Fox Forge Fitness asks for just two things, your current maxes and the goal you are chasing, and writes a complete thirteen week strength program in return. Every week and every lift is mapped out with the exact weight to put on the bar, so there is no guesswork left for you. The plan ramps intelligently toward your target while keeping the math honest and the progression safe. It is a personal strength coach distilled into one focused tool.",
    tags: ["Fitness", "Tool"],
    href: "https://meek-churros-1c708e.netlify.app",
    accent: "flame",
    year: "2026",
    image: "/thumbnails/fox-forge-fitness.jpg",
  },
  {
    slug: "legacypath",
    title: "LegacyPath",
    blurb:
      "LegacyPath is a calm, plain language planner that helps families prepare for the future without needing to understand legal jargon first. You answer a series of simple questions and it turns your answers into a personal action plan, a family checklist, and notes you can carry to the professionals who finish the legal work. Everything stays private inside your browser, with clear guidance at every step. It makes a heavy and often avoided task feel manageable and even reassuring.",
    tags: ["Planning", "Family"],
    href: "https://aesthetic-flan-af022d.netlify.app",
    accent: "rust",
    year: "2026",
    image: "/thumbnails/legacypath.jpg",
  },
  {
    slug: "stockpal",
    title: "StockPAL",
    blurb:
      "StockPAL is a disciplined trade planning dashboard for traders who want to protect their capital. It handles position sizing, risk to reward, and trade validation in real time, then keeps a journal of your setups so you can learn from them later. Live market data feeds a clean workspace built for reading the trend and managing risk before you ever place a trade. It is an educational planning tool that rewards patience and a good process.",
    tags: ["Finance", "Tool"],
    href: "https://silly-unicorn-95af22.netlify.app",
    accent: "amber",
    year: "2026",
    image: "/thumbnails/stockpal.jpg",
  },
  {
    slug: "homemade-verified",
    title: "Homemade Verified",
    blurb:
      "Homemade Verified is a community library of tested recipes for drinks, cleaners, soaps, and more. Unlike the usual roundups, each formula comes with real effectiveness data, so you know what actually works before you make it. The collection deliberately avoids alcohol and hazardous chemicals, keeping everything safe for the home. It is a practical and trustworthy starting point for making good things yourself.",
    tags: ["Lifestyle", "Directory"],
    href: "https://merry-gecko-5bcfe1.netlify.app",
    accent: "flame",
    year: "2026",
    image: "/thumbnails/homemade-verified.jpg",
  },
];
