import { useState } from "react";
import { stories } from "../../data/stories";

export function BuildStories() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="feature-panel" aria-labelledby="stories-title">
      <p className="eyebrow mono">BUILD STORIES</p>
      <h3 id="stories-title">Behind the wins</h3>
      <p className="muted">Short write-ups on how we built things, what went wrong, and what I learned.</p>
      <ul className="story-list">
        {stories.map((story) => {
          const isOpen = open === story.slug;
          return (
            <li key={story.slug}>
              <article className="story-card" aria-labelledby={`story-${story.slug}`}>
                <span className="story-meta mono">
                  {story.date.toUpperCase()} · {story.readMinutes} MIN READ
                </span>
                <h4 id={`story-${story.slug}`}>{story.title}</h4>
                <p>{story.summary}</p>
                {isOpen && (
                  <div className="story-body" id={`story-body-${story.slug}`}>
                    {story.body.map((paragraph) => (
                      <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                    ))}
                    {story.project && (
                      <a className="text-link" href={`#case-study-${story.project}`}>
                        Open the project case study →
                      </a>
                    )}
                  </div>
                )}
                <button
                  type="button"
                  className="story-chip"
                  aria-expanded={isOpen}
                  aria-controls={`story-body-${story.slug}`}
                  onClick={() => setOpen(isOpen ? null : story.slug)}
                >
                  {isOpen ? "Show less" : "Read story"}
                </button>
              </article>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
