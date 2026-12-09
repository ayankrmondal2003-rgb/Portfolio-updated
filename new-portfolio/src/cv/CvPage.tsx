import { portfolio } from "../data/portfolio";

const SITE = "https://portfolio-ayankumar.vercel.app";

/** One-page-style CV rendered straight from the portfolio data, so it never goes stale. */
export function CvPage() {
  const { profile, socials, featuredProjects, skills, achievements, certificates, now } = portfolio;
  const lookingFor = now.items.find((item) => item.label === "LOOKING FOR")?.value;

  return (
    <main className="cv">
      <div className="cv-toolbar" role="toolbar" aria-label="CV actions">
        <a href="/">← Back to portfolio</a>
        <button type="button" onClick={() => window.print()}>
          Print / save as PDF
        </button>
      </div>

      <header className="cv-header">
        <div>
          <h1>{profile.name}</h1>
          <p className="cv-role">
            {profile.education} · {profile.institution} ({profile.educationYears})
          </p>
          <p className="cv-tagline">{profile.role}</p>
        </div>
        <ul className="cv-contact">
          <li>{profile.location}</li>
          <li>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <a href={SITE}>{SITE.replace("https://", "")}</a>
          </li>
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.url}>{s.url.replace("https://www.", "").replace("https://", "")}</a>
            </li>
          ))}
        </ul>
      </header>

      <section>
        <h2>Profile</h2>
        <p>{profile.biography}</p>
        {lookingFor && (
          <p>
            <strong>Looking for:</strong> {lookingFor}.
          </p>
        )}
      </section>

      <section>
        <h2>Hackathons &amp; achievements</h2>
        <ul className="cv-list">
          {achievements.map((a) => (
            <li key={a.title}>
              <strong>{a.title}</strong>
              {a.kind && <span className="cv-tag"> — {a.kind}</span>}
              <br />
              <span>{a.detail}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Projects</h2>
        <ul className="cv-list">
          {featuredProjects.map((p) => (
            <li key={p.slug}>
              <strong>{p.title}</strong> <span className="cv-tag">— {p.statusLabel}</span>
              <br />
              <span>{p.description}</span>
              <br />
              <span className="cv-tech">{p.technologies.join(" · ")}</span>
              {p.repository && (
                <>
                  {" "}
                  · <a href={p.repository}>GitHub</a>
                </>
              )}
              {p.demo && (
                <>
                  {" "}
                  · <a href={p.demo}>Live demo</a>
                </>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Technical skills</h2>
        <dl className="cv-skills">
          {skills.map((s) => (
            <div key={s.category}>
              <dt>{s.category}</dt>
              <dd>{s.technologies.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2>Certificates</h2>
        <ul className="cv-list cv-certs">
          {certificates.map((c) => (
            <li key={c.title}>
              <strong>{c.title}</strong> — {c.issuer} <span className="cv-tag">({c.kind})</span>
            </li>
          ))}
        </ul>
      </section>

      <footer className="cv-footer">
        Generated from {SITE.replace("https://", "")} · updated {now.updated}
      </footer>
    </main>
  );
}
