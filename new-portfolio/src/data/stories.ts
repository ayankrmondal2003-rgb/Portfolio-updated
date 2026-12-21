/**
 * Short build stories in Ayan's voice. Every fact here comes from the project data,
 * certificates and LinkedIn posts already on the site — edit freely.
 */
export interface Story {
  slug: string;
  title: string;
  date: string;
  readMinutes: number;
  summary: string;
  body: string[];
  project?: string;
}

export const stories: Story[] = [
  {
    slug: "nine-losses-four-wins",
    title: "Nine hackathons without a win, then five wins",
    date: "December 2026",
    readMinutes: 2,
    summary:
      "How Team 4 LOOPS kept building after nine hackathons without a win — and what changed once the wins started.",
    body: [
      "Team 4 LOOPS is four friends: Arpan Biswas, Aritra Adak, Aritra Pal and me. We entered nine hackathons before we won one. Each time we shipped something, learned what didn't land, and signed up for the next.",
      "The first win came at Hack4Haldia '26 (MLH × Voyage) with FUNBOARD, a live AI-assisted whiteboard. It also took the “Base to Scaled Project using AI Tools” award. After that came a Special Mention for Type.e at Hack Day Haldia × GRID, the NASA Space Apps Challenge (Haldia) with AeroAtlas, Bug Busters: Code Kolkata 2026 at Jadavpur University with Maitri, and then a business pitch win with AeroAtlas 2.0 at the Space Robotics & Microwave Technology Summit (Anibotix Robotics × NASA JPL) — where we learned that presenting a vision matters as much as building it.",
      "Alongside the wins we reached six finals and finalist rounds — TEJAS India (final 30 of 750+), CodeVoyage (top 35 of 850+), Build with Bharat 2.0 (top 50 of 1500+), Hackyard at IIT Guwahati, and the ISRO Bharatiya Antariksh Hackathon pre-finals.",
      "The biggest lesson: persistence and teamwork mattered as much as the code. The projects that won weren't our most complicated ones — they were the ones with the clearest problem and a demo that worked end to end.",
    ],
  },
  {
    slug: "maitri-in-three-hours",
    title: "Building Maitri in three hours at Jadavpur University",
    date: "30 November 2026",
    readMinutes: 2,
    project: "maitri",
    summary:
      "An Android app built during a 3-hour challenge — what it took to win. The app itself stays under wraps for now.",
    body: [
      "Bug Busters: Code Kolkata 2026 gave us three hours to build something that mattered. We picked one real problem and agreed early on what we would not build.",
      "We split the work so design, Android code and the backend moved in parallel, and kept checking that each piece still served the one problem we had chosen.",
      "We reached the final and won. The lesson: in a short hackathon, quick decisions and a clear scope beat ambition.",
      "We keep improving Maitri day by day for another hackathon, so what it does stays under wraps for now — I'll share the full story once that's done.",
    ],
  },
  {
    slug: "aeroatlas-36-hours",
    title: "AeroAtlas: planning a Mars walk in 36 hours",
    date: "2026",
    readMinutes: 2,
    project: "aeroatlas",
    summary:
      "Turning NASA data into a browser app that answers one question: can an astronaut safely walk there and back?",
    body: [
      "At the NASA Space Apps Challenge (Haldia chapter), our challenge was “Interplanetary Survival Guide: Martian Map”. The core problem: a scientifically interesting spot on Mars is not automatically a safe EVA target. A straight line on a map can't show climbing effort, oxygen use, or the reserve needed to get back.",
      "AeroAtlas goes from a Mars globe down into Jezero Crater, plans terrain- and oxygen-aware routes with A* pathfinding and return checks, and gives a ready / caution / no-go readiness gauge. You can follow the astronaut from above or through a first-person helmet view.",
      "It runs entirely in the browser: Three.js renders the globe and terrain, a Python pipeline prepares NASA-derived heightmaps, and IndexedDB keeps mission history locally.",
      "The hard part was making large scientific datasets feel smooth in a browser while being honest about missing data. The lesson was scoping: pick the one question the demo must answer, then make that path work perfectly.",
    ],
  },
];
