export const profile = {
  name: "Gansaikhan Shur",
  preferredName: "Khan",
  github: "https://github.com/gansaikhanshur",
  linkedin: "https://www.linkedin.com/in/gansaikhanshur/",
  email: "gansaikhanshur@gmail.com",
} satisfies {
  name: string;
  preferredName: string;
  github: string | null;
  linkedin: string | null;
  email: string | null;
};

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/resume", label: "Resume" },
  { href: "/projects", label: "Personal Projects" },
  { href: "/rankings", label: "Rankings" },
  { href: "/contact", label: "Contact" },
] as const;

export type ProjectTool = {
  name: string;
  description: string;
  href: string | null;
  status: string;
};
export type ProjectVisual =
  | { kind: "image"; src: string }
  | { kind: "cards"; cards: readonly { label: string; mark: string }[] };
export type Project = {
  id: string;
  name: string;
  category: string;
  description: string | null;
  motto?: string;
  tools: readonly ProjectTool[];
  href: string | null;
  visual: ProjectVisual;
};
export const projects: readonly Project[] = [
  {
    id: "outtempo",
    name: "Outtempo",
    category: "01 / AI MATCH ANALYTICS",
    description:
      "AI-powered match analytics for competitive gamers. Get actionable insights to improve your Dota 2, CS2, and Deadlock gameplay.",
    motto: "Great Players Aren’t Born, They’re Made.",
    tools: [],
    href: "https://outtempo.com",
    visual: { kind: "image", src: "/images/projects/outtempo.webp" },
  },
  {
    id: "agentnative",
    name: "AgentNative",
    category: "02 / MIDNIGHT TECHNOLOGIES",
    description:
      "Midnight Technologies is a software studio that builds custom AI agents, automations, and applications. We help businesses respond to customers faster, cut repetitive work, and get their tools working together.",
    tools: [],
    href: "https://midn1ght.tech",
    visual: {
      kind: "cards",
      cards: [
        { label: "llms.txt", mark: "{}" },
        { label: "mcp server", mark: "⇄" },
        { label: "your agent", mark: "✦" },
      ],
    },
  },
  {
    id: "ai-tools",
    name: "AI skills & tools",
    category: "03 / HUMAN + AGENT",
    description:
      "Experiments in making working with AI agents more human-first.",
    tools: [
      {
        name: "Planorama",
        description:
          "A skill for interactively reviewing the plan.md files that agents create.",
        href: "https://github.com/gansaikhanshur/planorama",
        status: "View on GitHub",
      },
      {
        name: "Forklore",
        description:
          "A local-first progression layer for human–agent coding, with XP, levels, and activity history.",
        href: "https://github.com/gansaikhanshur/Forklore",
        status: "In development",
      },
    ],
    href: null,
    visual: {
      kind: "cards",
      cards: [
        { label: "planorama", mark: "↗" },
        { label: "forklore", mark: "⌘" },
      ],
    },
  },
];

export type RankingArtwork = { src: string; alt: string; sourceUrl: string };
export type RankedPick = {
  title: string;
  note?: string;
  artwork: readonly RankingArtwork[];
};
export type RankingCategory = {
  id: string;
  label: string;
  shortLabel: string;
  picks: readonly [RankedPick | null, RankedPick | null, RankedPick | null];
};
export const rankings: readonly RankingCategory[] = [
  {
    id: "books",
    label: "Books",
    shortLabel: "READ",
    picks: [
      {
        title: "Zen and the Art of Motorcycle Maintenance",
        note: "Robert M. Pirsig",
        artwork: [
          {
            src: "/images/rankings/zen-thriftbooks.webp",
            alt: "Zen and the Art of Motorcycle Maintenance cover artwork",
            sourceUrl:
              "https://i.thriftbooks.com/api/imagehandler/m/6FB8828B575D03B57A4C55F7E9799E96FECCA43F.jpeg",
          },
        ],
      },
      {
        title: "Lila: An Inquiry into Morals",
        note: "Robert M. Pirsig",
        artwork: [
          {
            src: "/images/rankings/lila.webp",
            alt: "Lila: An Inquiry into Morals cover artwork",
            sourceUrl:
              "https://en.wikipedia.org/wiki/Lila%3A_An_Inquiry_into_Morals",
          },
        ],
      },
      {
        title: "Why We Sleep",
        note: "Matthew Walker",
        artwork: [
          {
            src: "/images/rankings/why-we-sleep.webp",
            alt: "Why We Sleep cover artwork",
            sourceUrl:
              "https://www.simonandschuster.com/books/Why-We-Sleep/Matthew-Walker/9781501144325",
          },
        ],
      },
    ],
  },
  {
    id: "games",
    label: "Video Games",
    shortLabel: "PLAY",
    picks: [
      {
        title: "Dota 2",
        artwork: [
          {
            src: "/images/rankings/dota-2.webp",
            alt: "Dota 2 cover artwork",
            sourceUrl: "https://en.wikipedia.org/wiki/Dota_2",
          },
        ],
      },
      {
        title: "Deadlock",
        artwork: [
          {
            src: "/images/rankings/deadlock.webp",
            alt: "Deadlock cover artwork",
            sourceUrl: "https://en.wikipedia.org/wiki/Deadlock_(video_game)",
          },
        ],
      },
      {
        title: "Clair Obscur: Expedition 33",
        artwork: [
          {
            src: "/images/rankings/expedition-33.webp",
            alt: "Clair Obscur: Expedition 33 cover artwork",
            sourceUrl:
              "https://en.wikipedia.org/wiki/Clair_Obscur%3A_Expedition_33",
          },
        ],
      },
    ],
  },
  {
    id: "movies",
    label: "Movies",
    shortLabel: "WATCH",
    picks: [
      {
        title: "Perfect Days",
        artwork: [
          {
            src: "/images/rankings/perfect-days.webp",
            alt: "Perfect Days cover artwork",
            sourceUrl: "https://en.wikipedia.org/wiki/Perfect_Days",
          },
        ],
      },
      {
        title: "Joker",
        note: "2019",
        artwork: [
          {
            src: "/images/rankings/joker.webp",
            alt: "Joker cover artwork",
            sourceUrl: "https://www.impawards.com/2019/joker.html",
          },
        ],
      },
      {
        title: "Interstellar",
        artwork: [
          {
            src: "/images/rankings/interstellar.webp",
            alt: "Interstellar (film) cover artwork",
            sourceUrl: "https://en.wikipedia.org/wiki/Interstellar_(film)",
          },
        ],
      },
    ],
  },
  {
    id: "tv",
    label: "TV Shows",
    shortLabel: "WATCH",
    picks: [
      {
        title: "Better Call Saul",
        artwork: [
          {
            src: "/images/rankings/better-call-saul.webp",
            alt: "Better Call Saul cover artwork",
            sourceUrl: "https://www.tvmaze.com/shows/618/better-call-saul",
          },
        ],
      },
      {
        title: "The Penguin",
        artwork: [
          {
            src: "/images/rankings/penguin.webp",
            alt: "The Penguin cover artwork",
            sourceUrl: "https://www.tvmaze.com/shows/60920/the-penguin",
          },
        ],
      },
      {
        title: "Breaking Bad",
        artwork: [
          {
            src: "/images/rankings/breaking-bad-selected.webp",
            alt: "Breaking Bad poster selected by Gansaikhan",
            sourceUrl:
              "https://i.ebayimg.com/images/g/Y8gAAOSwq79kBnnW/s-l1200.jpg",
          },
        ],
      },
    ],
  },
  {
    id: "anime",
    label: "Anime",
    shortLabel: "WATCH",
    picks: [
      {
        title: "Frieren: Beyond Journey’s End",
        artwork: [
          {
            src: "/images/rankings/frieren.webp",
            alt: "Frieren: Beyond Journey's End cover artwork",
            sourceUrl:
              "https://www.tvmaze.com/shows/69956/frieren-beyond-journeys-end",
          },
        ],
      },
      {
        title: "JoJo’s Bizarre Adventure",
        note: "Stardust Crusaders",
        artwork: [
          {
            src: "/images/rankings/jojo.webp",
            alt: "Jotaro Kujo and Star Platinum in the Stardust Crusaders key visual",
            sourceUrl: "https://natalie.mu/comic/gallery/news/106280/209251",
          },
        ],
      },
      {
        title: "Orb: On the Movements of the Earth",
        artwork: [
          {
            src: "/images/rankings/orb.webp",
            alt: "Orb: On the Movements of the Earth anime poster",
            sourceUrl:
              "https://www.themoviedb.org/tv/204635-chi-chikyuu-no-undou-ni-tsuite/images/posters",
          },
        ],
      },
    ],
  },
  {
    id: "animation",
    label: "Animated Films",
    shortLabel: "WATCH",
    picks: [
      {
        title: "Wildwood",
        artwork: [
          {
            src: "/images/rankings/wildwood.webp",
            alt: "Wildwood poster",
            sourceUrl: "https://en.wikipedia.org/wiki/Wildwood_(film)",
          },
        ],
      },
      {
        title: "Your Name",
        artwork: [
          {
            src: "/images/rankings/your-name.webp",
            alt: "Your Name cover artwork",
            sourceUrl:
              "https://www.impawards.com/intl/japan/2016/kimi_no_na_wa.html",
          },
        ],
      },
      {
        title: "Coraline",
        artwork: [
          {
            src: "/images/rankings/coraline.webp",
            alt: "Coraline cover artwork",
            sourceUrl: "https://www.impawards.com/2009/coraline.html",
          },
        ],
      },
    ],
  },
  {
    id: "animated-shows",
    label: "Animated Shows",
    shortLabel: "WATCH",
    picks: [
      {
        title: "Arcane",
        note: "Seasons 1 & 2",
        artwork: [
          {
            src: "/images/rankings/arcane-season-1.webp",
            alt: "Arcane Season 1 poster",
            sourceUrl:
              "https://www.tvmaze.com/shows/55138/arcane-league-of-legends/seasons",
          },
          {
            src: "/images/rankings/arcane.webp",
            alt: "Arcane Season 2 poster",
            sourceUrl:
              "https://www.tvmaze.com/shows/55138/arcane-league-of-legends",
          },
        ],
      },
      {
        title: "Cyberpunk: Edgerunners",
        artwork: [
          {
            src: "/images/rankings/edgerunners.webp",
            alt: "Cyberpunk: Edgerunners cover artwork",
            sourceUrl:
              "https://www.tvmaze.com/shows/48945/cyberpunk-edgerunners",
          },
        ],
      },
      {
        title: "Over the Garden Wall",
        artwork: [
          {
            src: "/images/rankings/over-the-garden-wall.webp",
            alt: "Over the Garden Wall poster",
            sourceUrl: "https://en.wikipedia.org/wiki/Over_the_Garden_Wall",
          },
        ],
      },
    ],
  },
];
