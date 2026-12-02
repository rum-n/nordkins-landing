import React from "react";
import { useTranslation } from "../i18n/useTranslation";

const Work: React.FC = () => {
  const { t } = useTranslation();
  const [featuredProject, ...secondaryProjects] = t.work.cases;

  return (
    <section id="work" className="work">
      <div className="section-head">
        <p className="section-kicker">{t.work.kicker}</p>
        <h2 className="section-title">{t.work.title}</h2>
        <p className="section-intro">{t.work.intro}</p>
      </div>

      <article className="featured-work">
        <p className="featured-work-label">{t.work.featuredLabel}</p>
        <h3>{featuredProject.title}</h3>
        <p className="featured-work-meta">{t.work.featuredMeta}</p>
        <p className="work-description">{featuredProject.description}</p>
        <p className="work-outcome">{featuredProject.outcome}</p>

        <ul className="featured-work-details">
          {t.work.featuredDetails.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>

        {"link" in featuredProject ? (
          <a
            href={featuredProject.link}
            className="work-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            {featuredProject.linkLabel}
          </a>
        ) : (
          <span className="work-label">{featuredProject.linkLabel}</span>
        )}
      </article>

      <p className="secondary-work-heading">{t.work.moreWorkTitle}</p>

      <div className="work-grid">
        {secondaryProjects.map((project) => (
          <article key={project.title} className="work-card">
            <h3>{project.title}</h3>
            <p className="work-description">{project.description}</p>
            <p className="work-outcome">{project.outcome}</p>
            {"link" in project ? (
              <a
                href={project.link}
                className="work-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.linkLabel}
              </a>
            ) : (
              <span className="work-label">{project.linkLabel}</span>
            )}
          </article>
        ))}
      </div>

      <style>{`
        .featured-work {
          max-width: 54rem;
          margin-bottom: 3rem;
        }

        .featured-work-label,
        .secondary-work-heading {
          font-size: 0.78rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--color-accent);
          font-weight: 700;
        }

        .featured-work h3 {
          font-size: clamp(1.7rem, 3.6vw, 2.5rem);
          line-height: 1.14;
          margin: 0.5rem 0 0.75rem;
          color: var(--color-brand);
        }

        .featured-work-meta {
          color: var(--color-brand);
          font-weight: 600;
          margin-bottom: 1.1rem;
        }

        .work-description {
          color: var(--color-muted);
          line-height: 1.75;
          margin-bottom: 1rem;
        }

        .work-outcome {
          color: var(--color-muted);
          line-height: 1.75;
          padding-top: 1rem;
          margin-bottom: 1.25rem;
          position: relative;
        }

        .work-outcome::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          width: 4rem;
          height: 1px;
          background: var(--color-rule-accent);
        }

        .featured-work-details {
          list-style: none;
          display: grid;
          gap: 0.7rem;
          margin: 0 0 1.5rem;
        }

        .featured-work-details li {
          position: relative;
          padding-left: 1.1rem;
          color: var(--color-muted);
          line-height: 1.7;
        }

        .featured-work-details li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.62rem;
          width: 0.4rem;
          height: 0.4rem;
          border-radius: 999px;
          background: var(--color-accent);
        }

        .secondary-work-heading {
          padding-top: 1.25rem;
          margin-bottom: 1.5rem;
          border-top: 1px solid var(--color-rule-accent);
          max-width: 4rem;
          white-space: nowrap;
        }

        .work-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 2rem;
        }

        .work-card {
          padding-left: 1.25rem;
          position: relative;
        }

        .work-card::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.4rem;
          bottom: 0.2rem;
          width: 1px;
          background: linear-gradient(
            180deg,
            var(--color-rule-accent) 0,
            rgba(207, 215, 227, 0.2) 100%
          );
        }

        .work-card h3 {
          font-size: 1.22rem;
          margin-bottom: 0.65rem;
          color: var(--color-brand);
        }

        .work-link,
        .work-label {
          font-size: 0.94rem;
          font-weight: 700;
          color: var(--color-accent);
        }

        .work-link:hover {
          color: var(--color-brand);
        }

        @media (max-width: 760px) {
          .featured-work {
            margin-bottom: 2.25rem;
          }

          .work-grid {
            grid-template-columns: 1fr;
            gap: 1.75rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Work;
