import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectArea } from "../../types/portfolio";
import { portfolio } from "../../data/portfolio";
import { DoorsSection } from "./DoorsSection";
import { SectionHeading } from "../ui/SectionHeading";
import { FeaturedProjectCard } from "../ui/FeaturedProjectCard";
import { ProjectCard } from "../ui/ProjectCard";
import { ProjectCaseStudy } from "./ProjectCaseStudy";
import { GithubContributions } from "../ui/GithubContributions";
import { LiveRepos } from "../ui/LiveRepos";

const FILTERS: { id: "all" | ProjectArea; label: string }[] = [
  { id: "all", label: "All" },
  { id: "award", label: "🏆 Award winners" },
  { id: "ai-ml", label: "AI / ML" },
  { id: "web", label: "Web" },
  { id: "android", label: "Android" },
];

export function Projects() {
  const [filter, setFilter] = useState<"all" | ProjectArea>("all");
  const shown = portfolio.featuredProjects.filter(
    (project) => filter === "all" || project.areas.includes(filter),
  );

  return (
    <>
      {/* 3D Doors Experience - "Magic happens behind the doors" */}
      <DoorsSection />

      {/* Editorial Selected Work Showcase */}
      <div className="section-title-row">
        <SectionHeading
          number="01"
          eyebrow="SELECTED WORK"
          title="Ideas into practice"
          description="Working software, hackathon starters, and ideas taking shape. Each project tells you exactly where it stands."
        />
        <a
          className="text-link"
          href={portfolio.socials[0].url}
          target="_blank"
          rel="noreferrer"
        >
          Explore GitHub <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>

      <div className="project-filters" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => {
          const count = portfolio.featuredProjects.filter(
            (project) => f.id === "all" || project.areas.includes(f.id),
          ).length;
          return (
            <button
              key={f.id}
              type="button"
              className="project-filter"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label} <span className="mono">{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        Showing {shown.length} of {portfolio.featuredProjects.length} projects
      </p>

      <div className="editorial-projects">
        {shown.map((project) => (
          <FeaturedProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {/* Live Updating GitHub Contributions */}
      <GithubContributions username="ayankrmondal2003-rgb" />
      <LiveRepos username="ayankrmondal2003-rgb" />

      {/* Earlier Projects Archive */}
      <details className="project-archive">
        <summary>
          Earlier projects <span className="mono">/ Archive</span>
        </summary>
        <p className="muted archive-note">
          Software prototypes, hackathon builds, and academic milestones.
        </p>
        <div className="project-grid">
          {portfolio.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </details>

      <ProjectCaseStudy />
    </>
  );
}
