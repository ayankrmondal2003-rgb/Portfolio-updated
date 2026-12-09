import { useEffect, useState } from "react";
import { ArrowUpRight, GitFork, Star } from "lucide-react";

interface Repo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}

const CACHE_MS = 60 * 60 * 1000;

function timeAgo(iso: string): string {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days < 1) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return months === 1 ? "1 month ago" : `${months} months ago`;
}

/** Most recently updated public repositories, fetched live from the GitHub API. */
export function LiveRepos({ username, count = 6 }: { username: string; count?: number }) {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [failed, setFailed] = useState(false);
  const cacheKey = `gh_repos_v1_${username}`;

  useEffect(() => {
    let cancelled = false;
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) ?? "null") as { at: number; repos: Repo[] } | null;
      if (cached && Date.now() - cached.at < CACHE_MS) {
        setRepos(cached.repos);
        return;
      }
    } catch {
      // ignore a corrupt cache
    }
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=30`, {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((all: Repo[]) => {
        if (cancelled) return;
        const picked = all.filter((r) => !r.fork && !r.archived && r.name.toLowerCase() !== username.toLowerCase()).slice(0, count);
        setRepos(picked);
        try {
          localStorage.setItem(cacheKey, JSON.stringify({ at: Date.now(), repos: picked }));
        } catch {
          // storage full or blocked
        }
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [username, count, cacheKey]);

  return (
    <div className="feature-panel" aria-labelledby="live-repos-title">
      <p className="eyebrow mono">LIVE FROM GITHUB</p>
      <h3 id="live-repos-title">Recently updated repositories</h3>
      <p className="muted">Pulled straight from GitHub, so this list stays current as I push new work.</p>
      {failed && (
        <p className="muted">
          GitHub is not responding right now.{" "}
          <a href={`https://github.com/${username}?tab=repositories`} target="_blank" rel="noreferrer">
            See all repositories on GitHub ↗
          </a>
        </p>
      )}
      {!failed && !repos && <p className="muted mono">Loading repositories…</p>}
      {repos && (
        <ul className="repo-list">
          {repos.map((repo) => (
            <li key={repo.name}>
              <a href={repo.html_url} target="_blank" rel="noreferrer">
                <span className="repo-name">
                  {repo.name} <ArrowUpRight size={14} aria-hidden="true" />
                </span>
                {repo.description && <p className="repo-desc">{repo.description}</p>}
                <span className="repo-meta mono">
                  {repo.language && <span>{repo.language}</span>}
                  <span>
                    <Star size={12} aria-hidden="true" /> {repo.stargazers_count}
                    <span className="sr-only"> stars</span>
                  </span>
                  <span>
                    <GitFork size={12} aria-hidden="true" /> {repo.forks_count}
                    <span className="sr-only"> forks</span>
                  </span>
                  <span>Updated {timeAgo(repo.pushed_at)}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
