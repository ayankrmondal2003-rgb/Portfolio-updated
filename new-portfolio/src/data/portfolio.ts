import type { Portfolio } from "../types/portfolio";
import { featuredProjects } from "./projects";

const source = "https://portfolio-ayankumar.vercel.app";

export const portfolio: Portfolio = {
  profile: {
    name: "Ayan Kumar Mondal",
    role: "AI / ML Developer · 5× Winner",
    education: "B.Tech CSE (AI & ML)",
    institution: "Haldia Institute of Technology",
    educationYears: "2025–2029",
    location: "Tamluk, West Bengal, India",
    email: "ayankr.mondal2003@gmail.com",
    biography:
      "I'm Ayan, a B.Tech CSE (AI & ML) student at Haldia Institute of Technology and a core member of Team 4 LOOPS. After nine hackathons without a win, we kept building — and went on to win Hack4Haldia '26, NASA Space Apps Challenge (Haldia), Bug Busters: Code Kolkata 2026 at Jadavpur University (with Maitri), and the business pitch at the Space Robotics & Microwave Technology Summit (Anibotix Robotics × NASA JPL) with AeroAtlas 2.0, plus six finalist runs. Alongside hackathons I've earned NPTEL certifications in C programming (IIT Kanpur, Elite; IIT Kharagpur) and Python. I work across AI, full-stack web development, and IoT, and I enjoy taking an idea from an early sketch to a working product.",
    resume: {
      url: "/Ayan-Kumar-Mondal-Resume.pdf",
    },
  },
  socials: [
    { label: "GitHub", url: "https://github.com/ayankrmondal2003-rgb" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/ayan-kumar-mondal-931686392/" },
  ],
  featuredProjects,
  projects: [
    {
      id: "01",
      title: "Parkinson’s Disease Prediction",
      description:
        "A diagnostic machine-learning model analyzing dysphonia (vocal impairment) metrics to classify neurodegenerative disease likelihood. Developed during HackArena at Haldia Institute of Technology.",
      technologies: ["Python", "Machine Learning", "SVM", "Random Forest", "FastAPI"],
      repository: "https://github.com/ayankrmondal2003-rgb/parkinson",
    },
    {
      id: "02",
      title: "CartGuard — Smart Checkout Verifier",
      description:
        "An intelligent shopping assistant detecting cart inconsistencies and deceptive pricing in real time with high accessibility standards.",
      technologies: ["TypeScript", "Chrome Extension API", "Tailwind CSS", "Security"],
      repository: "https://github.com/ayankrmondal2003-rgb",
    },
    {
      id: "03",
      title: "Sanjeevani — Health for a Better Tomorrow",
      description:
        "A healthcare resource planning concept coordinating emergency services, hospital occupancy, and critical patient logistics. Selected for the in-person final round of Hackyard Build 2026 at IIT Guwahati.",
      technologies: ["React", "TypeScript", "Node.js", "Healthcare ML"],
      repository: "https://github.com/ayankrmondal2003-rgb/Sanjeevani---Health-for-a-Better-Tomorrow",
    },
    {
      id: "04",
      title: "Aadhaar Anomaly & Fraud Detection (UIDAI Hackathon 2026)",
      description:
        "Unsupervised ML system using Isolation Forest on enrolment and update logs to flag high-risk locations and suspicious centres.",
      technologies: ["Python", "scikit-learn", "Isolation Forest", "Pandas"],
      repository: "https://github.com/ayankrmondal2003-rgb/UIDAI-HACKATHON-2026",
    },
    {
      id: "05",
      title: "Smart Parking System",
      description:
        "Arduino parking simulator with ultrasonic-triggered servo gates and real-time slot occupancy tracking, built in Tinkercad.",
      technologies: ["C++", "Arduino", "Tinkercad", "Ultrasonic Sensors"],
      repository: "https://github.com/ayankrmondal2003-rgb/Smart-Parking-System-Tinkercad",
    },
  ],
  skills: [
    {
      category: "Programming languages",
      technologies: ["Python", "C++", "C", "Kotlin", "TypeScript", "JavaScript"],
      evidence:
        "Core languages applied across full-stack applications, machine learning pipelines, and systems programming — C backed by two NPTEL courses (IIT Kanpur, Elite; IIT Kharagpur) and Python by NPTEL’s Joy of Computing (Elite).",
    },
    {
      category: "AI / ML technologies",
      technologies: ["PyTorch", "TensorFlow", "scikit-learn", "OpenCV", "YOLO", "MediaPipe", "Swin Transformer", "GANs", "Gemini", "Groq", "NumPy", "Pandas"],
      evidence:
        "Deep learning models in PyTorch, Swin Transformers in Meghdrishti, and sub-second LLM inference with Groq & Gemini APIs.",
    },
    {
      category: "Frontend development",
      technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Three.js", "HTML", "CSS", "Chart.js"],
      evidence:
        "Interactive interfaces in SETU, Type.e, and AeroAtlas, modern reactive component systems, and high-performance tactile UI animations.",
    },
    {
      category: "Backend & data",
      technologies: ["Node.js", "Express", "FastAPI", "REST APIs", "Prisma", "PostgreSQL / PostGIS", "Firebase", "Socket.IO", "SQLite"],
      evidence:
        "Asynchronous FastAPI backends in Enterprise AI Interviewer, Node.js WebSocket synchronization, and Prisma database persistence.",
    },
    {
      category: "Mobile development",
      technologies: ["Kotlin", "Jetpack Compose", "Android", "Firebase", "FastAPI"],
      evidence:
        "Native Android app Maitri, built in Kotlin — winner at Bug Busters, Jadavpur University.",
    },
    {
      category: "Development tools & DevOps",
      technologies: ["Git", "Docker", "npm", "Vercel", "Linux"],
      evidence:
        "Containerized model serving with Docker, version control with Git, and automated edge deployment pipelines on Vercel.",
    },
    {
      category: "Hardware & IoT",
      technologies: ["Arduino", "Tinkercad", "Ultrasonic Sensing", "Servo Control"],
      evidence:
        "Physical computing prototypes, embedded sensor integration, and real-time microcontroller automation.",
    },
  ],
  achievements: [
    {
      title: "SPACE ROBOTICS & MICROWAVE TECHNOLOGY SUMMIT — BUSINESS PITCH",
      kind: "🏆 Winner · Anibotix Robotics × NASA JPL",
      detail:
        "Won the business pitch competition with AeroAtlas 2.0 at the Space Robotics & Microwave Technology Summit, organised by Anibotix Robotics Private Limited in association with NASA (JPL), on 19 Dec 2026. Chief guest: Dr. Goutam Chattopadhyay.",
    },
    {
      title: "BUG BUSTERS: CODE KOLKATA 2026",
      kind: "🏆 Winner · Jadavpur University",
      detail:
        "Reached the final and won the 3-hour build challenge at Jadavpur University (30 Nov 2026) with Maitri, an Android app (details under wraps for now).",
    },
    {
      title: "NASA SPACE APPS CHALLENGE 2026 — HALDIA",
      kind: "🏆 Winner · 36H",
      detail:
        "Built AeroAtlas, an interactive Mars exploration and EVA mission-planning simulator, for the “Interplanetary Survival Guide: Martian Map” challenge.",
    },
    {
      title: "HACK4HALDIA '26 (MLH × VOYAGE)",
      kind: "🏆 Winner · Base to Scaled Project using AI Tools",
      detail:
        "Team 4 LOOPS' first hackathon win, with FUNBOARD — Live Whiteboard — after nine hackathons without one.",
    },
    {
      title: "HACK DAY HALDIA × GRID COMMUNITY",
      kind: "Special Mention · MLH Hacktoberfest",
      detail:
        "Recognised for Type.e, an arcade-inspired typing speed trainer with ghost racing and keyboard heatmaps.",
    },
    {
      title: "HACKYARD BUILD 2026 — IIT GUWAHATI",
      kind: "In-Person Finalist",
      detail:
        "SANJEEVANI selected for the in-person final round at IIT Guwahati from thousands of applicants.",
    },
    {
      title: "CODEVOYAGE",
      kind: "Top 35 / 850+ teams",
      detail: "Made the 8-hour offline finals, building MatchVision, a football match-analytics system.",
    },
    {
      title: "TEJAS INDIA HACKATHON 2026",
      kind: "Final 30 / 750+ teams",
      detail:
        "Advanced with SETU in the Bihar Tourism track to the offline finale.",
    },
    {
      title: "BUILD WITH BHARAT 2.0 — NIT DELHI",
      kind: "Semi-Finalist · Top 50 / 1500+ teams",
      detail:
        "Reached the semi-final with KARIGAR, an artisan marketplace with an AI Trust Evidence Engine (organised by CodeVerse).",
    },
    {
      title: "ISRO BHARATIYA ANTARIKSH HACKATHON 2026",
      kind: "Pre-Finalist",
      detail:
        "Built Meghdrishti, a GenAI and Swin Transformer satellite cloud-removal system.",
    },
    {
      title: "VICODATHON 2026",
      kind: "48H Build · Team Vector",
      detail:
        "Co-built an adaptive AI technical interviewer with dynamic follow-up questions and structured evaluations.",
    },
    {
      title: "HACKARENA 2025",
      kind: "Haldia Institute of Technology",
      detail:
        "Developed a Parkinson’s disease prediction model analyzing acoustic dysphonia biomarkers.",
    },
  ],
  certificates: [
    {
      title: "Bug Busters: Code Kolkata 2026 — Winner",
      issuer: "Bug Busters · ISDRC, Jadavpur University",
      kind: "Winner • 30 Nov 2026 • Maitri",
      image: "/certificates/bug-busters-winner.jpg",
    },
    {
      title: "Bug Busters: Code Kolkata 2026 — Finalist",
      issuer: "Bug Busters · ISDRC, Jadavpur University",
      kind: "Finalist • Jadavpur University, Kolkata",
      image: "/certificates/bug-busters-finalist.jpg",
    },
    {
      title: "Hacktoberfest Hack Day Haldia × Voyage — Base to Scaled Project using AI Tools",
      issuer: "Hacktoberfest · MLH",
      kind: "Winner • FUNBOARD Live Whiteboard",
      image: "/certificates/hacktoberfest-base-to-scaled.jpg",
    },
    {
      title: "Build with Bharat 2.0 — Semi-Finalist",
      issuer: "CodeVerse · NIT Delhi",
      kind: "Top 50 / 1500+ • KARIGAR",
      image: "/certificates/build-with-bharat.jpg",
    },
    {
      title: "CodeVoyage 2026 — Finalist",
      issuer: "IEM · UEM Kolkata",
      kind: "Top 35 / 850+ • 8H Finale",
      image: "/certificates/codevoyage.jpg",
    },
    {
      title: "The Joy of Computing using Python",
      issuer: "NPTEL",
      kind: "12 Weeks • 4 Credits • Elite",
      image: "/certificates/nptel-python.jpg",
    },
    {
      title: "Introduction to Programming in C",
      issuer: "NPTEL · IIT Kanpur",
      kind: "8 Weeks • 3 Credits • Elite • 60%",
      image: "/certificates/nptel-intro-c.jpg",
    },
    {
      title: "Problem Solving through Programming in C",
      issuer: "NPTEL · IIT Kharagpur",
      kind: "12 Weeks • 4 Credits • 58%",
      image: "/certificates/nptel-problem-solving-c.jpg",
    },
    {
      title: "The Complete Python Bootcamp: From Zero to Hero in Python",
      issuer: "Udemy",
      kind: "Course Completion",
      image: "/certificates/udemy-python.jpg",
    },
    {
      title: "Business Communication and Ethics in Organizations",
      issuer: "Udemy",
      kind: "21.5 Hours",
      image: "/certificates/udemy-comm.jpg",
    },
    {
      title: "TEJAS INDIA HACKATHON 2026",
      issuer: "TEJAS INDIA",
      kind: "24H Offline Finale • Bihar Tourism",
      image: "/certificates/tejas.jpg",
    },
    {
      title: "Bharatiya Antariksh Hackathon 2026",
      issuer: "ISRO · Hack2skill",
      kind: "Participation & Idea Submission",
      image: "/certificates/isro.jpg",
    },
    {
      title: "VICODATHON 2026",
      issuer: "VICODATHON",
      kind: "48H Build • Team Vector",
      image: "/certificates/vicodathon.jpg",
    },
  ],
  now: {
    updated: "December 2026",
    items: [
      { label: "STUDYING", value: "Second year, B.Tech CSE (AI & ML) at Haldia Institute of Technology" },
      { label: "LATEST WIN", value: "AeroAtlas 2.0 won the Space Robotics & Microwave Technology Summit business pitch — Anibotix Robotics × NASA JPL (19 Dec 2026)" },
      { label: "RECENTLY COMPLETED", value: "NPTEL Introduction to Programming in C (IIT Kanpur, Elite) and Problem Solving through Programming in C (IIT Kharagpur)" },
      { label: "LOOKING FOR", value: "An AI/ML or software engineering internship" },
    ],
  },
  team: {
    name: "4 LOOPS",
    details:
      "Four friends building, learning, and competing together — 5× winners and 6× finalists in 2026.",
    members: ["Arpan Biswas", "Ayan Kumar Mondal", "Aritra Adak", "Aritra Pal"],
  },
  experience: [
    {
      title: "Independent Freelancer & Full-Stack Developer",
      organization: "Remote-First",
      description:
        "Developing bespoke web applications, interactive interfaces, and AI-powered tools for founders and international clients.",
    },
    {
      title: "AI & Full-Stack Engineer / Hackathon Lead",
      organization: "InnovateX & National Competitions",
      description:
        "Led multidisciplinary sprint teams building high-impact prototypes across geospatial analysis, healthcare ML, and tourism tech.",
    },
  ],
  provenance: {
    source,
    accessed: "2026-12-06",
    notes: [
      "Authentic portfolio data, project case studies, and credential assets imported directly from the user's live deployed portfolio.",
      "One-page resume (PDF, December 2026) linked at /Ayan-Kumar-Mondal-Resume.pdf; replaced the earlier two-page designed CV on 2026-12-10.",
      "Credential gallery updated with official NPTEL, Udemy, TEJAS, ISRO, and VICODATHON certificates.",
      "Added Bug Busters: Code Kolkata 2026 winner and finalist certificates and NPTEL Introduction to Programming in C (IIT Kanpur) and Problem Solving through Programming in C (IIT Kharagpur) on 2026-12-10.",
      "Added the Space Robotics & Microwave Technology Summit business pitch win (19 Dec 2026) from LinkedIn on 2026-12-21.",
      "Hackathon wins, finalist runs, and new projects (AeroAtlas, KARIGAR, MatchVision, FUNBOARD) synced from LinkedIn posts on 2026-12-06.",
    ],
  },
  todos: {
    projects: "TODO: Add live production deployments as projects graduate from hackathon prototypes.",
    certificates: "TODO: Update with upcoming credentials as certifications complete.",
    experience: "TODO: Add formal company internships or roles as they commence.",
  },
};

export const navigation = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;
