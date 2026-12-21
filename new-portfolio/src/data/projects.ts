import type { FeaturedProject } from "../types/portfolio";

const githubUser = "https://github.com/ayankrmondal2003-rgb";
const typeE = `${githubUser}/Typing-Speed-Trainer`;
const aeroAtlas = `${githubUser}/AeroAtlas`;
const aeroAtlas2 = `${githubUser}/AeroAtlas-2.0`;
const bookloop = `${githubUser}/Bookloop`;
const setu = `${githubUser}/SETU`;
const karigar = `${githubUser}/karigar-web`;
const meghdrishti = `${githubUser}/Meghdrishti`;
const funboard = `${githubUser}/Voyage-Hack4Haldia-26_TEAM-B`;
const matchvision = `${githubUser}/MatchVision-Codevoyage_2`;
const interviewer = `${githubUser}/Vibecodethon`;
const linkedInActivity =
  "https://www.linkedin.com/in/ayan-kumar-mondal-931686392/recent-activity/all/";

export const featuredProjects: FeaturedProject[] = [
  {
    id: "01",
    slug: "aeroatlas",
    areas: ["web", "award"],
    title: "AeroAtlas",
    category: "Mars Exploration & EVA Planner",
    description:
      "A browser-based Mars exploration and EVA mission-planning simulator. Winner of the NASA Space Apps Challenge 2026 — Haldia chapter (Interplanetary Survival Guide: Martian Map).",
    status: "deployed",
    statusLabel: "🏆 NASA Space Apps Haldia — Winner",
    technologies: ["JavaScript", "Three.js", "Vite", "A* Pathfinding", "IndexedDB", "Python"],
    repository: aeroAtlas,
    demo: "https://aeroatlas.onrender.com",
    screenshot: {
      src: "/projects/aeroatlas.webp",
      alt: "AeroAtlas pitch slide showing Martian terrain mapping, real NASA data, and smart route planning.",
      width: 1200,
      height: 675,
    },
    gallery: [
      { src: "/projects/gallery/aeroatlas/01.webp", alt: "AeroAtlas pitch slide: Martian terrain mapping with real NASA data and smart route planning.", width: 800, height: 453 },
      { src: "/projects/gallery/aeroatlas/02.webp", alt: "AeroAtlas problem and user-journey slide for a safe Marswalk.", width: 800, height: 455 },
      { src: "/projects/gallery/aeroatlas/03.webp", alt: "Team 4 LOOPS with fellow winners on stage at NASA Space Apps Challenge Haldia 2026.", width: 1400, height: 1051 },
      { src: "/projects/gallery/aeroatlas/04.webp", alt: "Team 4 LOOPS celebrating with the winners' certificate.", width: 1400, height: 788 },
      { src: "/projects/gallery/aeroatlas/05.webp", alt: "Winner trophy and certificate next to the AeroAtlas Mars globe demo.", width: 1400, height: 1050 },
      { src: "/projects/gallery/aeroatlas/06.webp", alt: "The team holding the NASA Space Apps trophy.", width: 1050, height: 1400 },
      { src: "/projects/gallery/aeroatlas/07.webp", alt: "Webcraftzs winner announcement poster for Team 4 LOOPS.", width: 1120, height: 1400 },
    ],
    evidence: {
      summary:
        "Winning project of NASA Space Apps Challenge 2026, Haldia chapter (36-hour build) with Team 4 LOOPS. Features checked against the project README.",
      sources: [
        { label: "Project README", url: `${aeroAtlas}/blob/main/README.md` },
        { label: "LinkedIn post", url: linkedInActivity },
      ],
      checked: "2026-12-06",
    },
    caseStudy: {
      problem:
        "A scientifically interesting spot on Mars is not automatically a feasible EVA target. A straight line on a map can't explain climbing effort, oxygen use, or the reserve needed to get back.",
      solution:
        "One connected browser app that goes from a Mars globe down into Jezero Crater, plans terrain- and oxygen-aware routes, then lets you follow the astronaut from above or through a first-person helmet view.",
      features: [
        "Globe → crater → Marswalk → helmet view while keeping geographic context.",
        "Terrain-aware and oxygen-aware A* route planning with return checks.",
        "Editable EVA assumptions with a ready / caution / no-go readiness gauge.",
        "EVA Journal that records simulated movement and exports PNG reports.",
        "Archived MEDA weather (Perseverance) and NASA DONKI solar advisories.",
      ],
      architecture: [
        "Client-side JavaScript app built with Vite; Three.js renders globe and terrain.",
        "Python terrain pipeline prepares NASA-derived heightmaps and imagery.",
        "IndexedDB stores mission history locally — no cloud account needed.",
        "Optional serverless proxy for NASA DONKI space-weather data.",
      ],
      contribution:
        "Co-built with Team 4 LOOPS during the 36-hour NASA Space Apps Challenge, from idea and route-planning logic to the final demo.",
      challenges:
        "Turning large scientific datasets into a smooth in-browser 3D experience while being honest about missing data and model limits.",
      lessons:
        "How to scope an ambitious idea into a working demo under a 36-hour deadline, and how to present scientific data clearly to non-experts.",
    },
  },
  {
    id: "02",
    slug: "maitri",
    areas: ["android", "award"],
    title: "Maitri",
    category: "Android App · Under Wraps",
    description:
      "An Android app built by Team 4 LOOPS in three hours — winner of Bug Busters: Code Kolkata 2026 at Jadavpur University. It's being improved day by day, and the details are under wraps while it competes in an upcoming hackathon.",
    status: "in-progress",
    statusLabel: "🏆 Bug Busters, Jadavpur — Winner",
    technologies: ["Kotlin", "Android"],
    confidential:
      "Maitri is being updated continuously, day by day, as it gets ready for an upcoming hackathon — so its features, design and code are private for now. I'm happy to walk through it in an interview.",
    screenshot: {
      src: "/projects/maitri.webp",
      alt: "Maitri running on a laptop during Bug Busters: Code Kolkata 2026 at Jadavpur University.",
      width: 1200,
      height: 675,
    },
    gallery: [
      { src: "/projects/gallery/maitri/01.webp", alt: "Building Maitri during the 3-hour Bug Busters challenge at Jadavpur University.", width: 1400, height: 1050 },
      { src: "/projects/gallery/maitri/02.webp", alt: "Team 4 LOOPS with the Bug Busters: Code Kolkata 2026 winners' trophy.", width: 1400, height: 788 },
      { src: "/projects/gallery/maitri/03.webp", alt: "Team 4 LOOPS at Jadavpur University after winning with Maitri.", width: 1400, height: 788 },
    ],
    evidence: {
      summary:
        "Winning project at Bug Busters: Code Kolkata 2026, Jadavpur University (3-hour build) with Team 4 LOOPS. The repository and design are private until after its next hackathon.",
      sources: [{ label: "LinkedIn post", url: linkedInActivity }],
      checked: "2026-12-10",
    },
    caseStudy: {
      problem: "Kept private until after its next hackathon.",
      solution: "Kept private until after its next hackathon.",
      features: [],
      architecture: [],
      contribution:
        "Co-built with Team 4 LOOPS (Arpan Biswas, Aritra Adak, Aritra Pal) — Maitri won Bug Busters: Code Kolkata 2026 at Jadavpur University.",
      challenges: "Going from idea to a working Android app in just three hours.",
      lessons: "Quick decisions, clear scope, and teamwork win short hackathons.",
    },
  },
  {
    id: "03",
    slug: "funboard",
    areas: ["web", "award"],
    title: "FUNBOARD",
    category: "Live Whiteboard & AI Ideation Studio",
    description:
      "An AI-assisted live whiteboard that turns an early idea into an execution blueprint. Team 4 LOOPS' first hackathon win — Hack4Haldia '26 (MLH × Voyage) — plus the “Base to Scaled Project using AI Tools” award.",
    status: "prototype",
    statusLabel: "🏆 Hack4Haldia '26 — Winner",
    technologies: ["JavaScript", "Node.js", "Express", "AI-assisted planning"],
    repository: funboard,
    screenshot: {
      src: "/projects/funboard.webp",
      alt: "Team 4 LOOPS building FUNBOARD at Hack4Haldia '26.",
      width: 1200,
      height: 675,
    },
    gallery: [
      { src: "/projects/gallery/funboard/01.webp", alt: "Team 4 LOOPS building FUNBOARD at Hack4Haldia '26.", width: 1400, height: 1050 },
      { src: "/projects/gallery/funboard/02.webp", alt: "Coding through the night at Hack4Haldia '26.", width: 1400, height: 1050 },
      { src: "/projects/gallery/funboard/03.webp", alt: "The team pairing on FUNBOARD features.", width: 1400, height: 1050 },
      { src: "/projects/gallery/funboard/04.webp", alt: "Final fixes before the FUNBOARD demo.", width: 1400, height: 1050 },
      { src: "/projects/gallery/funboard/05.webp", alt: "Team 4 LOOPS with participants after winning Hack4Haldia '26.", width: 1400, height: 1050 },
      { src: "/projects/gallery/funboard/06.webp", alt: "All Hack4Haldia '26 participants together.", width: 1400, height: 1050 },
      { src: "/projects/gallery/funboard/07.webp", alt: "Hacktoberfest certificate: Base to Scaled Project using AI Tools — Team B: Live Whiteboard.", width: 1400, height: 990 },
      { src: "/projects/gallery/funboard/08.webp", alt: "Hacktoberfest 2026 swag from Hack4Haldia.", width: 960, height: 1280 },
    ],
    evidence: {
      summary:
        "Winning project at Hack4Haldia '26 (Hacktoberfest Hack Day Haldia × Voyage, an MLH event), with the “Base to Scaled Project using AI Tools” certificate.",
      sources: [
        { label: "Project repository", url: funboard },
        { label: "LinkedIn post", url: linkedInActivity },
      ],
      checked: "2026-12-06",
    },
    caseStudy: {
      problem:
        "Coming up with an idea is only the start — breaking it into requirements, a roadmap, and tasks is the hard part, and it usually happens across scattered tools.",
      solution:
        "One visual workspace where a team can sketch, brainstorm, and use AI-assisted planning to turn a concept into stages, milestones, and tasks.",
      features: [
        "Live collaborative whiteboard for visual ideation.",
        "AI-assisted planning to structure ideas and next steps.",
        "Execution blueprints with stages, milestones, and tasks.",
        "Central workspace that keeps planning in one place.",
      ],
      architecture: [
        "JavaScript client for the whiteboard and planning views.",
        "Node.js / Express backend for rooms and planning data.",
        "AI-supported workflow for generating structured blueprints.",
      ],
      contribution:
        "Co-built with Team 4 LOOPS (Arpan Biswas, Aritra Adak, Aritra Pal) during Hack4Haldia '26.",
      challenges:
        "Scoping a collaborative, AI-assisted tool into a working demo within a single hackathon.",
      lessons:
        "After nine hackathons without a win, persistence and teamwork mattered as much as the code.",
    },
  },
  {
    id: "04",
    slug: "type-e",
    areas: ["web", "award"],
    title: "Type.e",
    category: "Typing Speed Trainer",
    description:
      "An arcade-inspired typing speed trainer with ghost racing, keyboard heatmaps, session analytics, and programming challenges. Special Mention at Hack Day Haldia × GRID Community (MLH Hacktoberfest).",
    status: "deployed",
    statusLabel: "Special Mention · GRID × MLH",
    technologies: [
      "JavaScript",
      "HTML",
      "CSS",
      "Node.js",
      "WebSocket",
      "Chart.js",
    ],
    repository: typeE,
    demo: "https://typing-speed-trainer-xi.vercel.app",
    screenshot: {
      src: "/projects/type-e.webp",
      srcSet: "/projects/type-e-640.webp 640w, /projects/type-e-800.webp 800w, /projects/type-e.webp 1200w",
      alt: "Type.e typing trainer home screen with practice difficulty, duration, and mode controls.",
      width: 1200,
      height: 675,
    },
    gallery: [
      { src: "/projects/gallery/type-e/01.webp", alt: "Participants at Hack Day Haldia × GRID Community, where Type.e earned a Special Mention.", width: 1400, height: 788 },
      { src: "/projects/gallery/type-e/02.webp", alt: "Hacktoberfest 2026 T-shirts and event badge from Hack Day Haldia.", width: 1400, height: 1050 },
    ],
    evidence: {
      summary:
        "Live frontend inspected. Features and architecture checked against README, typing-engine.js, session-analytics.js, script.js, and package.json.",
      sources: [
        { label: "Project README", url: `${typeE}/blob/main/README.md` },
        { label: "Typing engine", url: `${typeE}/blob/main/typing-engine.js` },
        {
          label: "Session analytics",
          url: `${typeE}/blob/main/session-analytics.js`,
        },
      ],
      checked: "2026-11-09",
    },
    caseStudy: {
      problem:
        "Typing practice needs more than a final speed score: users need feedback on accuracy, mistakes, and progress across sessions.",
      solution:
        "A browser-based practice interface backed by a standalone typing engine and locally stored session analytics. The repository also contains an optional multiplayer server.",
      features: [
        "Timed typing with WPM and accuracy calculation.",
        "Programming snippets and custom-text practice modes.",
        "Session history, personal bests, and keyboard error analysis.",
        "Targeted weak-key practice and personal-best ghost replay.",
        "JSON backup/restore and CSV history export.",
        "Repository includes WebSocket multiplayer with a local-tab fallback.",
      ],
      architecture: [
        "HTML and CSS define the interface; vanilla JavaScript coordinates the views.",
        "typing-engine.js calculates session progress and typing metrics.",
        "session-analytics.js persists session records and personal bests in localStorage.",
        "Bundled Chart.js renders history charts.",
        "An optional Node.js WebSocket server supports multiplayer separately from the static Vercel frontend.",
      ],
      contribution:
        "Built the client-side typing engine, session analytics layer, and UI with local persistence and responsive layout.",
      challenges:
        "Accurately measuring keystroke timing across different browser event loops and ensuring seamless ghost replaying without jitter.",
      lessons:
        "Mastered DOM event timing precision, accessible keyboard navigation, and client-side storage serialization.",
    },
  },
  {
    id: "05",
    slug: "setu",
    areas: ["web", "ai-ml"],
    title: "SETU",
    category: "Bihar Tourism Marketplace",
    description:
      "A tourism marketplace connecting travellers with Bihar's destinations, festivals, local artisans, guides, and homestays, with an AI travel companion. Final 30 of 750+ teams at TEJAS India Hackathon 2026.",
    status: "deployed",
    statusLabel: "TEJAS India · Final 30 / 750+",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Prisma",
      "Google Cloud",
    ],
    repository: setu,
    demo: "https://setu-k66w.onrender.com",
    screenshot: {
      src: "/projects/setu.webp",
      alt: "SETU landing page — Bridges to Bihar's Ancient Soul.",
      width: 1200,
      height: 675,
    },
    gallery: [
      { src: "/projects/gallery/setu/01.webp", alt: "SETU landing page — Bridges to Bihar's Ancient Soul.", width: 1400, height: 631 },
      { src: "/projects/gallery/setu/02.webp", alt: "SETU festival page for the Vishnudham Mahotsav.", width: 1400, height: 626 },
      { src: "/projects/gallery/setu/03.webp", alt: "SETU festival detail for the Harihar Kshetra Sonpur Mela.", width: 1400, height: 577 },
      { src: "/projects/gallery/setu/04.webp", alt: "SETU marketplace of Bihar tourism offerings.", width: 1400, height: 632 },
      { src: "/projects/gallery/setu/05.webp", alt: "SETU sign-in screen over a Bihar heritage illustration.", width: 1400, height: 631 },
      { src: "/projects/gallery/setu/06.webp", alt: "SETU role selection between tourist and vendor.", width: 1400, height: 613 },
      { src: "/projects/gallery/setu/07.webp", alt: "TEJAS India Hackathon 2026 participant badges.", width: 960, height: 1280 },
      { src: "/projects/gallery/setu/08.webp", alt: "SETU logo — Explore Bihar, Empower Local.", width: 1254, height: 1254 },
    ],
    evidence: {
      summary:
        "Built with Team 4 LOOPS for TEJAS India Hackathon 2026 (Bihar Tourism track); reached the final 30 of 750+ teams and the offline finale.",
      sources: [
        { label: "Project repository", url: setu },
        { label: "LinkedIn post", url: linkedInActivity },
      ],
      checked: "2026-12-06",
    },
    caseStudy: {
      problem:
        "Local vendors in growing tourist states struggle to reach wider audiences digitally, while tourists lack unified booking platforms for hyper-local experiences.",
      solution:
        "A unified tourism ecosystem — Explore Bihar, Experience its culture, Empower local communities — tackling discovery, trust, and language barriers in one platform.",
      features: [
        "Interactive destination and tourism map.",
        "AI-powered travel companion for trip planning.",
        "Cultural festival and events calendar.",
        "Local vendor, homestay, and experience marketplace with direct messaging.",
        "Booking and payment workflow with favourites.",
        "Bilingual experience and separate Tourist, Vendor, and Admin views.",
      ],
      architecture: [
        "React, TypeScript, Vite, and Tailwind CSS on the frontend.",
        "Node.js, Express.js, and Prisma ORM on the backend.",
        "JWT-based authentication for tourists, vendors, and admins.",
        "Google Cloud Platform for cloud services and APIs.",
      ],
      contribution:
        "Built with Team 4 LOOPS — worked across the React/TypeScript frontend, marketplace flows, and the AI travel companion.",
      challenges:
        "Synchronizing complex state across the vendor dashboard and the tourist-facing app within a 24-hour hackathon window.",
      lessons:
        "Deepened practical skills in rapid dual-sided marketplace architecture, LLM prompt engineering, and payment gateway webhooks under intense hackathon deadlines.",
    },
  },
  {
    id: "06",
    slug: "karigar",
    areas: ["web", "ai-ml"],
    title: "KARIGAR",
    category: "Artisan Marketplace · “Stories You Can Hold”",
    description:
      "An artisan-focused marketplace where makers showcase their craft, process, and story — with an AI Trust Evidence Engine for buyer transparency. Semi-finalist (Top 50 of 1500+ teams) at Build with Bharat 2.0, NIT Delhi.",
    status: "deployed",
    statusLabel: "Build with Bharat 2.0 · Semi-Finalist",
    technologies: [
      "React",
      "Vite",
      "Python",
      "DINOv2",
      "YOLO11n",
      "MediaPipe",
      "PostgreSQL",
    ],
    repository: karigar,
    demo: "https://karigar-24rr.onrender.com",
    screenshot: {
      src: "/projects/karigar.webp",
      alt: "KARIGAR home page — Indian, handmade. Stories you can hold.",
      width: 1200,
      height: 675,
    },
    gallery: [
      { src: "/projects/gallery/karigar/01.webp", alt: "KARIGAR home page — Indian, handmade. Stories you can hold.", width: 1400, height: 754 },
      { src: "/projects/gallery/karigar/02.webp", alt: "KARIGAR Bengali-language home page.", width: 1400, height: 755 },
      { src: "/projects/gallery/karigar/03.webp", alt: "KARIGAR browse-by-state view — a different story in every state.", width: 1400, height: 757 },
      { src: "/projects/gallery/karigar/04.webp", alt: "KARIGAR West Bengal collection with Kantha stories and clay reveries.", width: 1400, height: 757 },
      { src: "/projects/gallery/karigar/05.webp", alt: "KARIGAR product listings for handmade jewellery.", width: 1400, height: 742 },
      { src: "/projects/gallery/karigar/06.webp", alt: "KARIGAR product page with an AI trust score.", width: 1400, height: 763 },
      { src: "/projects/gallery/karigar/07.webp", alt: "KARIGAR Media Authenticity Check in the seller dashboard.", width: 1400, height: 756 },
      { src: "/projects/gallery/karigar/08.webp", alt: "KARIGAR AI Evidence Analysis report.", width: 1400, height: 757 },
      { src: "/projects/gallery/karigar/09.webp", alt: "KARIGAR sign-in page — bridging artisans to the world.", width: 1400, height: 756 },
      { src: "/projects/gallery/karigar/10.webp", alt: "KARIGAR logo — From Hands to Homes.", width: 1400, height: 755 },
    ],
    evidence: {
      summary:
        "Built with Team 4 LOOPS for Build with Bharat 2.0 (CodeVerse) at NIT Delhi; semi-finalists in the top 50 of 1500+ teams. Live deployment linked from the LinkedIn post.",
      sources: [
        { label: "Project repository", url: karigar },
        { label: "LinkedIn post", url: linkedInActivity },
      ],
      checked: "2026-12-06",
    },
    caseStudy: {
      problem:
        "When we buy something handmade online, we rarely know anything about the person or process behind it — and buyers have little evidence to judge what they're purchasing.",
      solution:
        "A complete buyer–seller marketplace where artisans show their products, craft, and process, backed by a Trust Evidence Engine that evaluates supporting product and process evidence.",
      features: [
        "Trust Evidence Engine using DINOv2, YOLO11n, MediaPipe, and video analysis.",
        "Voice-assisted product onboarding for artisans.",
        "Process-video evidence and media verification.",
        "Seller inventory and order management with buyer reviews.",
        "Multilingual accessibility and an escrow-oriented transaction flow.",
      ],
      architecture: [
        "React + Vite frontend for buyers and sellers.",
        "Python AI services for computer-vision evidence checks.",
        "PostgreSQL for persistent accounts, listings, and orders.",
        "Deployed on Render with Hugging Face model hosting.",
      ],
      contribution:
        "Co-built with Team 4 LOOPS — product design, full-stack features, and the AI evidence pipeline.",
      challenges:
        "Using AI to add transparency without over-claiming: the engine gives buyers evidence, it doesn't “guarantee authenticity”.",
      lessons:
        "A technically strong solution is only one part of a product — users, distribution, and a sustainable model matter just as much.",
    },
  },
  {
    id: "07",
    slug: "meghdrishti",
    areas: ["ai-ml"],
    title: "Meghdrishti",
    category: "Satellite Cloud-Removal System",
    description:
      "A generative AI system that reconstructs cloud-obscured LISS-IV satellite imagery using computer vision and deep learning. Pre-finalist at ISRO Bharatiya Antariksh Hackathon 2026.",
    status: "prototype",
    statusLabel: "ISRO BAH 2026 · Pre-Finalist",
    technologies: [
      "Python",
      "PyTorch",
      "Swin Transformer",
      "FastAPI",
      "Docker",
    ],
    repository: meghdrishti,
    demo: "https://meghdrishti.vercel.app",
    screenshot: {
      src: "/projects/meghdrishti.webp",
      alt: "Bharatiya Antariksh Hackathon 2026 certificate of participation for Ayan Kumar Mondal.",
      width: 1200,
      height: 675,
    },
    evidence: {
      summary:
        "Built for the ISRO Bharatiya Antariksh Hackathon 2026 (reached the pre-final round), focused on satellite observation restoration.",
      sources: [
        { label: "Project README", url: `${meghdrishti}/blob/main/README.md` },
        { label: "ISRO Hackathon", url: "https://hack2skill.com" },
      ],
      checked: "2026-12-06",
    },
    caseStudy: {
      problem:
        "Optical satellite images are frequently obscured by cloud cover, severely limiting their utility for continuous earth observation, disaster tracking, and agricultural monitoring.",
      solution:
        "A generative adversarial network (GAN) augmented with Swin Transformers to synthesize highly accurate ground details beneath dense and thin clouds.",
      features: [
        "Cloud-mask detection and segmentation pipeline.",
        "Swin Transformer augmented U-Net generator for texture synthesis.",
        "Perceptual and adversarial loss optimization for sharp ground fidelity.",
        "FastAPI inference endpoint for rapid batch satellite image processing.",
        "Dockerized deployment for reproducible model serving.",
      ],
      architecture: [
        "PyTorch deep learning pipeline implementing Swin-augmented GANs.",
        "U-Net architecture with multi-scale skip connections.",
        "FastAPI backend serving real-time reconstruction inference.",
        "Docker container orchestrating GPU-accelerated dependencies.",
      ],
      contribution:
        "Designed and trained the hybrid U-Net generator, curated the training dataset, and built the FastAPI inference endpoint.",
      challenges:
        "Balancing the GAN loss functions to prevent artifact generation and optimizing the model to run inference efficiently.",
      lessons:
        "Mastered vision transformers for generative restoration, custom loss balancing, and containerized deployment for large-scale geospatial pipelines.",
    },
  },
  {
    id: "08",
    slug: "matchvision",
    areas: ["ai-ml"],
    title: "MatchVision",
    category: "Football Match Analytics",
    description:
      "A computer-vision system that turns ordinary football footage into player tracking, possession, heatmaps, passing, and coach-ready tactical reports. Built in the CodeVoyage finals — Top 35 of 850+ teams.",
    status: "prototype",
    statusLabel: "CodeVoyage · Top 35 / 850+",
    technologies: ["Python", "Computer Vision", "Object Tracking", "Sports Analytics"],
    repository: matchvision,
    screenshot: {
      src: "/projects/matchvision.webp",
      alt: "Team 4 LOOPS at the CodeVoyage 2026 finals.",
      width: 1200,
      height: 675,
    },
    gallery: [
      { src: "/projects/gallery/matchvision/01.webp", alt: "Team 4 LOOPS at the CodeVoyage 2026 finals.", width: 1400, height: 1050 },
      { src: "/projects/gallery/matchvision/02.webp", alt: "The 8-hour CodeVoyage finals countdown.", width: 1280, height: 960 },
      { src: "/projects/gallery/matchvision/03.webp", alt: "CodeVoyage finals list showing Team 4 LOOPS among 35 finalist teams.", width: 1105, height: 417 },
    ],
    evidence: {
      summary:
        "Built by Team 4 LOOPS for problem statement SP-05 in the 8-hour CodeVoyage 2026 finals (Top 35 of 850+ teams). Features checked against the README.",
      sources: [
        { label: "Project repository", url: matchvision },
        { label: "LinkedIn post", url: linkedInActivity },
      ],
      checked: "2026-12-06",
    },
    caseStudy: {
      problem:
        "Most amateur and school teams have match video but no analyst — turning footage into useful tactical insight is slow and manual.",
      solution:
        "A pipeline that detects and tracks players and the ball, classifies teams, and converts movement into structured, explainable analytics for coaches.",
      features: [
        "Player and ball tracking with team classification.",
        "Ball possession, heatmaps, and passing analysis.",
        "Tactical shape observations and highlights.",
        "Coach-friendly reports from ordinary match footage.",
      ],
      architecture: [
        "Computer-vision detection and multi-object tracking pipeline.",
        "Football-specific analytics layer for events and metrics.",
        "Web interface for uploading matches and viewing reports.",
      ],
      contribution:
        "Co-built with Team 4 LOOPS during the 8-hour CodeVoyage finals.",
      challenges:
        "Making tracking reliable on ordinary footage and fitting a full pipeline into an 8-hour final.",
      lessons:
        "Adapting fast, deciding under pressure, and presenting clearly matter as much as features.",
    },
  },
  {
    id: "09",
    slug: "enterprise-ai-interviewer",
    areas: ["ai-ml"],
    title: "Enterprise AI Interviewer",
    category: "Adaptive AI Screening",
    description:
      "An adaptive, AI-driven technical interviewer that eliminates bias and dynamically adjusts to candidate responses with follow-up questions and structured assessments. Co-built during the 48-hour VICODATHON.",
    status: "prototype",
    statusLabel: "48H Build · Team Vector",
    technologies: [
      "Python",
      "FastAPI",
      "Gemini",
      "Groq",
      "Docker",
    ],
    repository: interviewer,
    screenshot: {
      src: "/projects/enterprise-ai-interviewer.webp",
      srcSet: "/projects/enterprise-ai-interviewer-640.webp 640w, /projects/enterprise-ai-interviewer-800.webp 800w, /projects/enterprise-ai-interviewer.webp 1200w",
      alt: "Enterprise AI Interviewer home screen: Adaptive Technical Interview Platform with the 31-day cohort curriculum.",
      width: 1200,
      height: 662,
    },
    gallery: [
      { src: "/projects/gallery/interviewer/01.webp", alt: "Home screen: profile-grounded topic queue, adaptive cross-questioning and multi-factor evaluation card (dark theme).", width: 1400, height: 773 },
      { src: "/projects/gallery/interviewer/05.webp", alt: "Candidate picker listing synthetic cohort profiles with passed, skipped and struggled mission counts (light theme).", width: 1400, height: 765 },
      { src: "/projects/gallery/interviewer/02.webp", alt: "Candidate detail panel with passed, skipped and struggled missions from the 31-day cohort.", width: 1400, height: 759 },
      { src: "/projects/gallery/interviewer/06.webp", alt: "Interview session opening: the AI interviewer greets the candidate and checks they are ready.", width: 1400, height: 761 },
      { src: "/projects/gallery/interviewer/03.webp", alt: "Interview chat where the interviewer simplifies a question on request and asks a follow-up.", width: 1400, height: 757 },
      { src: "/projects/gallery/interviewer/04.webp", alt: "Assessment card with an overall rating of 51 and scores for accuracy, depth, clarity and progress consistency.", width: 1400, height: 767 },
      { src: "/projects/gallery/interviewer/07.webp", alt: "Light-theme assessment card with strengths, knowledge gaps, next steps and a Download Assessment Card (PDF) button.", width: 973, height: 986 },
    ],
    evidence: {
      summary:
        "Co-built during the 48-hour VICODATHON hackathon with Team Vector, demonstrating low-latency conversational evaluation.",
      sources: [
        { label: "VICODATHON 2026", url: "https://vicodathon.dev" },
        { label: "Project repository", url: interviewer },
      ],
      checked: "2026-11-09",
    },
    caseStudy: {
      problem:
        "Traditional technical screening is static, heavily biased, and often fails to deeply assess a candidate's practical reasoning and problem-solving depth.",
      solution:
        "A dynamic evaluation pipeline powered by large language models that generate context-aware questions and follow-ups based on the candidate's specific background.",
      features: [
        "Profile-grounded topic queue that prioritises a candidate's skipped and struggled missions from a 31-day cohort.",
        "Adaptive cross-questioning: probes deeper when answers are shallow, and simplifies a question when the candidate asks.",
        "Multi-factor assessment card — technical accuracy, depth, clarity and progress consistency — exportable as a PDF.",
        "Dynamic, non-linear interview questioning adapting to candidate responses.",
        "Sub-second response streaming via Groq and Gemini low-latency inference.",
        "Objective, structured rubric generation scoring reasoning and depth.",
        "FastAPI asynchronous backend with session state management.",
        "Fully containerized with Docker for instantaneous cloud deployment.",
      ],
      architecture: [
        "FastAPI asynchronous web server orchestrating the interview flow.",
        "Groq and Gemini LLM inference for low-latency question synthesis.",
        "Pydantic schema validation ensuring structured assessment output.",
        "Docker containerization ensuring reliable cross-environment execution.",
      ],
      contribution:
        "Engineered the core backend pipeline using FastAPI, integrated Groq/Gemini for low-latency inference, and dockerized the application for rapid deployment.",
      challenges:
        "Managing LLM hallucinations during technical evaluations and optimizing latency for real-time conversational interaction.",
      lessons:
        "Gained significant expertise in prompt chaining, latency reduction for conversational AI, and building resilient async backends under 48-hour pressure.",
    },
  },
  {
    id: "10",
    slug: "aeroatlas-2",
    areas: ["web", "award"],
    title: "AeroAtlas 2.0",
    category: "Planet Exploration & EVA Planning Platform",
    description:
      "A planet-exploration and EVA planning platform: start in the solar system, land on Mars or the Moon's south pole, plan a terrain- and oxygen-aware EVA, then walk it in first person. Pitched by Team 4 LOOPS to win the Space Robotics & Microwave Technology Summit business pitch (Anibotix Robotics × NASA JPL, 19 Dec 2026).",
    status: "deployed",
    statusLabel: "🏆 Anibotix × NASA JPL Pitch — Winner",
    technologies: [
      "JavaScript",
      "Three.js",
      "WebGL",
      "Vite",
      "Python",
      "Capacitor",
      "Cloudflare Pages",
    ],
    repository: aeroAtlas2,
    demo: "https://aero-atlas.pages.dev",
    screenshot: {
      src: "/projects/aeroatlas-2.webp",
      srcSet:
        "/projects/aeroatlas-2-640.webp 640w, /projects/aeroatlas-2-800.webp 800w, /projects/aeroatlas-2.webp 1200w",
      alt: "AeroAtlas 2.0 opening screen: the Sun and eight planets in orbit, with Mars and the Moon as explorable worlds.",
      width: 1200,
      height: 621,
    },
    gallery: [
      {
        src: "/projects/gallery/aeroatlas-2/01.webp",
        alt: "Marswalk planner: terrain-aware route across Jezero Crater with the readiness gauge and elevation profile.",
        width: 1400,
        height: 756,
      },
      {
        src: "/projects/gallery/aeroatlas-2/02.webp",
        alt: "First-person helmet view on Mars with suit oxygen and navigation telemetry.",
        width: 1400,
        height: 646,
      },
      {
        src: "/projects/gallery/aeroatlas-2/03.webp",
        alt: "Lunar south pole terrain mapped from NASA LOLA elevation and LROC photo mosaics.",
        width: 1400,
        height: 724,
      },
      {
        src: "/projects/gallery/aeroatlas-2/04.webp",
        alt: "Moonwalk planner showing the gentlest-slope route between stops at a south-pole site.",
        width: 1400,
        height: 724,
      },
    ],
    evidence: {
      summary:
        "Presented at the Anibotix Space Tech Summit & Business Pitch Challenge on 19 Dec 2026, where Team 4 LOOPS won. Features checked against the project README; the live demo runs on Cloudflare Pages.",
      sources: [
        { label: "Project README", url: `${aeroAtlas2}/blob/main/README.md` },
        { label: "LinkedIn post", url: linkedInActivity },
      ],
      checked: "2026-12-21",
    },
    caseStudy: {
      problem:
        "A scientifically interesting destination is not automatically a feasible EVA target. A straight line on a map can't show climbing effort, oxygen use or the reserve needed to return — and planetary datasets usually need specialist desktop GIS tools to explore.",
      solution:
        "One browser and Android app that goes solar system → planet → site → helmet view on Mars and the Moon, plans routes against explicit EVA assumptions, and lets students, educators and enthusiasts see why a plan is ready, cautionary or no-go.",
      features: [
        "Solar system on the current date, zooming into Mars (Jezero Crater, HiRISE) or four lunar south-pole sites (LOLA + LROC).",
        "Terrain- and oxygen-aware A* routing for Marswalks and Moonwalks, with return and rover walkback checks.",
        "First-person helmet view with simulated suit oxygen, metabolic power and navigation.",
        "Narrated Story Mode in English, Hindi and Bengali, ending with a quiz for school students.",
        "Mission Ops route comparison, Solar Shield radiation scenarios and printable mission reports.",
        "Archived Perseverance MEDA weather and NASA DONKI solar advisories, kept separate and clearly labelled.",
        "Works without an account; optional school sign-in and cloud workspaces with roles.",
      ],
      architecture: [
        "Client-side JavaScript built with Vite; Three.js / WebGL renders planets, terrain and overlays.",
        "Python pipeline (rasterio, NumPy, SciPy) prepares NASA-derived heightmaps and imagery.",
        "IndexedDB mission journal; optional Firebase, Supabase or SSOJet for sign-in and cloud saves.",
        "Cloudflare Pages + Functions host the site; Capacitor builds the Android app via GitHub Actions.",
      ],
      contribution:
        "Co-built with Team 4 LOOPS as a multi-world exploration platform for Mars and the Moon, and presented it in the winning business pitch.",
      challenges:
        "Keeping large Mars and Moon datasets smooth on phones as well as laptops, while staying honest about missing data and the limits of an educational model.",
      lessons:
        "A strong product is only half of a pitch — how clearly you present the vision, the users and the plan decides how it is received.",
    },
  },
  {
    id: "11",
    slug: "bookloop",
    areas: ["web"],
    title: "BookLoop",
    category: "Campus Textbook Swap",
    description:
      "A campus marketplace that gives used textbooks a second semester. Students sell, exchange or donate books before winter break, buyers inspect four photos of the actual copy, and both meet on campus to confirm the handover with a QR code. Built for AWS Winter Hacks and running live on AWS.",
    status: "deployed",
    statusLabel: "AWS Winter Hacks · Live on AWS",
    technologies: ["JavaScript", "Python", "AWS Lambda", "API Gateway", "DynamoDB", "Cognito", "S3"],
    repository: bookloop,
    demo: "https://1ivlqtpu90.execute-api.ap-southeast-2.amazonaws.com/",
    screenshot: {
      src: "/projects/bookloop.webp",
      srcSet: "/projects/bookloop-640.webp 640w, /projects/bookloop-800.webp 800w, /projects/bookloop.webp 1200w",
      alt: "BookLoop front page: “Give your textbooks a second semester” over a library scene with a featured book.",
      width: 1200,
      height: 750,
    },
    gallery: [
      {
        src: "/projects/gallery/bookloop/01.webp",
        alt: "Campus overview in light mode: subject mix, asking prices and guides for buyers and sellers.",
        width: 1265,
        height: 712,
      },
      {
        src: "/projects/gallery/bookloop/02.webp",
        alt: "Engineering catalogue in dark mode with textbook covers, prices and demo listings.",
        width: 1265,
        height: 712,
      },
      {
        src: "/projects/gallery/bookloop/03.webp",
        alt: "Book details for a demo copy of Aerospace Structures with its sample price and pickup button.",
        width: 1280,
        height: 720,
      },
      {
        src: "/projects/gallery/bookloop/04.webp",
        alt: "Requesting a campus pickup on a phone: meeting point, date and time.",
        width: 550,
        height: 1013,
      },
    ],
    evidence: {
      summary:
        "Built for AWS Winter Hacks. Listing-to-pickup, two-way chat and wishlist alerts were verified on the live AWS deployment; features checked against the project README.",
      sources: [{ label: "Project README", url: `${bookloop}/blob/main/README.md` }],
      checked: "2026-12-21",
    },
    caseStudy: {
      problem:
        "When students leave campus for winter break, textbooks sit unused for months. A buyer planning next semester needs to know the copy is the right edition in usable condition — and that they can collect it before the seller leaves.",
      solution:
        "A campus swap where sellers photograph the actual copy, buyers request a daytime pickup at a public spot, and both inspect the book in person before confirming the handover with a QR code. Payment, if any, happens face to face.",
      features: [
        "Sell, exchange or donate a book or a set, with course and semester filters.",
        "Four-photo listings with in-browser blur and darkness checks, plus ISBN scanning and lookup.",
        "Price guide from comparable completed sales, with condition-based fallbacks.",
        "Pickup requests with per-request chat, wishlist alerts and QR-verified handovers.",
        "Ratings after a verified handover, reporting and moderation.",
        "English, Bengali and Hindi; light and dark mode; installable on phones.",
      ],
      architecture: [
        "Vanilla JavaScript front end served through API Gateway.",
        "Python Lambda functions; DynamoDB conditional writes prevent double reservations.",
        "Cognito email accounts with JWT-protected private routes; photos in a private S3 bucket.",
        "Deployed with AWS SAM in Sydney; SQLite local server and Playwright UI tests.",
      ],
      contribution:
        "Built BookLoop for AWS Winter Hacks — product design, front end, AWS back end and tests — with coding assistance from OpenAI Codex and Claude Code.",
      challenges:
        "Keeping reservations consistent when several buyers request the same copy, and protecting privacy in photos and chat without blocking a simple flow.",
      lessons:
        "Designing around real-world trust — inspecting in person, QR handovers, clear limits — matters as much as the code in a marketplace.",
    },
  },
];
