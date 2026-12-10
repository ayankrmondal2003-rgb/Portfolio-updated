import { ArrowUpRight, Download } from "lucide-react";
import { portfolio } from "../../data/portfolio";
import { SectionHeading } from "../ui/SectionHeading";

export function About() {
  return (
    <>
      <SectionHeading
        number="04"
        eyebrow="BEHIND THE CODE"
        title="A little about the person"
      />
      <div className="about-portrait-layout">
        <figure className="profile-portrait about-portrait">
          <img
            src="/images/profile/about.webp"
            width={1024}
            height={1024}
            alt="Black-and-white studio portrait of Ayan Kumar Mondal in a suit, looking toward the camera."
            loading="lazy"
            decoding="async"
          />
        </figure>
        <div className="about-copy">
          <p>
            I’m {portfolio.profile.name}, a student developer and AI & ML
            enthusiast pursuing {portfolio.profile.education} at{" "}
            {portfolio.profile.institution}.
          </p>
          <p>{portfolio.profile.biography}</p>
          <dl className="about-facts">
            <div>
              <dt>STUDYING</dt>
              <dd>{portfolio.profile.education}</dd>
              <dd>{portfolio.profile.educationYears}</dd>
            </div>
            <div>
              <dt>BUILDING WITH</dt>
              <dd>Team {portfolio.team.name}</dd>
            </div>
            <div>
              <dt>BASED IN</dt>
              <dd>{portfolio.profile.location}</dd>
            </div>
            {portfolio.profile.resume.url && (
              <div>
                <dt>RESUME / CV</dt>
                <dd>
                  <a
                    href={portfolio.profile.resume.url}
                    target="_blank"
                    rel="noreferrer"
                    className="document-link"
                    style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
                  >
                    View CV <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>
      <div className="feature-panel now-panel" aria-labelledby="now-title">
        <p className="eyebrow mono">NOW · UPDATED {portfolio.now.updated.toUpperCase()}</p>
        <h3 id="now-title">What I’m up to right now</h3>
        <dl className="now-grid">
          {portfolio.now.items.map((item) => (
            <div key={item.label}>
              <dt className="mono">{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      {portfolio.profile.resume.url && (
        <div className="team-showcase cv-showcase" aria-labelledby="cv-title">
          <div className="cv-showcase-head">
            <div>
              <p className="eyebrow">RESUME / CV</p>
              <h3 id="cv-title">My resume at a glance</h3>
              <p className="muted">
                One page covering my skills, experience, projects, hackathon results, education and certifications.
              </p>
            </div>
            <div className="cv-actions">
              <a className="cv-button" href={portfolio.profile.resume.url} target="_blank" rel="noreferrer">
                Open PDF <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                className="cv-button cv-button-secondary"
                href={portfolio.profile.resume.url}
                download="Ayan-Kumar-Mondal-Resume.pdf"
              >
                Download <Download size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <ul className="cv-pages cv-pages-single">
            <li>
              <a
                href={portfolio.profile.resume.url}
                target="_blank"
                rel="noreferrer"
                aria-label="Open my resume (PDF)"
              >
                <img
                  src="/cv/resume-600.webp"
                  srcSet="/cv/resume-600.webp 600w, /cv/resume.webp 1200w"
                  sizes="(max-width: 700px) 92vw, 560px"
                  width={600}
                  height={848}
                  alt="My one-page resume: summary, skills, experience, projects, achievements, education and certifications."
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </li>
          </ul>
        </div>
      )}
      <div className="team-showcase" aria-labelledby="team-title">
        <div>
          <p className="eyebrow">COLLABORATION</p>
          <h3 id="team-title">Team {portfolio.team.name}</h3>
          <p className="muted">{portfolio.team.details}</p>
        </div>
        <ul className="team-members">
          {portfolio.team.members.map((member) => (
            <li key={member}>
              {member}
              <span className="mono muted">TEAM MEMBER</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
