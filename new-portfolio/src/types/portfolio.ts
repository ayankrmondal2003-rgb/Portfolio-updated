export type Todo = `TODO: ${string}`;
export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  repository?: string;
  demo?: string;
  todo?: Todo;
}
export type ProjectArea = "ai-ml" | "web" | "android" | "award";
export interface FeaturedProject extends Project {
  slug: string;
  /** Used by the project filters; "award" marks a win or special mention. */
  areas: ProjectArea[];
  status: "deployed" | "in-progress" | "prototype" | "concept" | "starter";
  statusLabel: string;
  category: string;
  screenshot?: { src: string; srcSet?: string; alt: string; width: number; height: number };
  gallery?: { src: string; alt: string; width: number; height: number }[];
  /** When set, the project's problem, solution, features and architecture are kept private and this note is shown instead. */
  confidential?: string;
  evidence: {
    summary: string;
    sources: { label: string; url: string }[];
    checked: string;
  };
  caseStudy: {
    problem: string;
    solution: string;
    features: string[];
    architecture: string[];
    contribution: string;
    contributionTodo?: Todo;
    challenges: string;
    lessons: string;
  };
}
export interface Portfolio {
  profile: {
    name: string;
    role: string;
    education: string;
    institution: string;
    email: Todo | string;
    biography: Todo | string;
    location: string;
    educationYears: string;
    resume: { url?: string; todo?: Todo };
  };
  socials: { label: string; url: string }[];
  projects: Project[];
  featuredProjects: FeaturedProject[];
  skills: {
    category: string;
    technologies: string[];
    todo?: Todo;
    evidence?: string;
  }[];
  achievements: { title: string; detail: Todo | string; kind?: string }[];
  certificates: {
    title: string;
    issuer: string;
    kind: string;
    url?: string;
    image?: string;
    pdf?: string;
    todo?: Todo;
  }[];
  /** Short, dated "what I'm doing now" panel. */
  now: { updated: string; items: { label: string; value: string }[] };
  team: { name: string; details: Todo | string; members: string[] };
  experience: { title: string; organization: string; description: string }[];
  provenance: { source: string; accessed: string; notes: string[] };
  todos: { projects: Todo; certificates: Todo; experience: Todo };
}
