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
    title: "Nine hackathons without a win, then four in a row",
    date: "December 2026",
    readMinutes: 2,
    summary:
      "How Team 4 LOOPS kept building after nine hackathons without a win — and what changed once the wins started.",
    body: [
      "Team 4 LOOPS is four friends: Arpan Biswas, Aritra Adak, Aritra Pal and me. We entered nine hackathons before we won one. Each time we shipped something, learned what didn't land, and signed up for the next.",
      "The first win came at Hack4Haldia '26 (MLH × Voyage) with FUNBOARD, a live AI-assisted whiteboard. It also took the “Base to Scaled Project using AI Tools” award. After that came a Special Mention for Type.e at Hack Day Haldia × GRID, the NASA Space Apps Challenge (Haldia) with AeroAtlas, and Bug Busters: Code Kolkata 2026 at Jadavpur University with Maitri.",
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
      "A community-safety Android app, designed in Figma and built during a 3-hour challenge — the decisions that made it work.",
    body: [
      "Bug Busters: Code Kolkata 2026 gave us three hours. We wanted to build something that mattered: a personal-safety app for moments when someone can't easily explain where they are or who to call.",
      "We kept the scope tight. A deliberate three-second press-and-hold SOS avoids accidental alerts. The app finds volunteers within a 1 km radius that moves with the user, alerts an opt-in trusted circle, and only shares exact coordinates after a responder accepts. Incidents close with a server-validated Safety PIN.",
      "The stack was a native Kotlin Android app designed first in Figma, a FastAPI backend for incidents and location updates, and Firebase for sign-in and push notifications.",
      "We reached the final and won. The lesson: in a short hackathon, quick decisions and a clear scope beat ambition. Maitri is still a beta prototype — not a certified emergency service — and we treated safety and privacy choices with that in mind.",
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
