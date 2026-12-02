import React from "react";
import { useTranslation } from "../i18n/useTranslation";

const Hero: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="top" className="hero">
      <div className="hero-panel">
        <div className="hero-copy">
          <p className="hero-eyebrow">{t.hero.eyebrow}</p>
          <h1>{t.hero.title}</h1>
          <p className="hero-description">{t.hero.description}</p>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              {t.hero.primaryCta}
            </a>
            <a href="#model" className="btn btn-secondary">
              {t.hero.secondaryCta}
            </a>
          </div>
        </div>

        <div className="hero-image-wrap" aria-hidden="true">
          <img className="hero-image" src="/demo2.jpg" alt="" />
        </div>
      </div>

      <ul className="hero-highlights">
        {t.hero.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      <style>{`
        .hero-panel {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(260px, 0.85fr);
          gap: 2.5rem;
          align-items: stretch;
        }

        .hero-copy {
          padding: 3.25rem 0 2rem;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .hero-eyebrow {
          font-size: 0.78rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--color-accent);
          font-weight: 700;
          margin-bottom: 1.4rem;
        }

        .hero h1 {
          font-size: clamp(2rem, 4.6vw, 3.4rem);
          line-height: 1.1;
          max-width: 18ch;
          margin-bottom: 1.5rem;
        }

        .hero-description {
          font-size: 1.08rem;
          line-height: 1.8;
          color: var(--color-muted);
          max-width: 54ch;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.9rem;
          margin-top: 2.25rem;
        }

        .hero-image-wrap {
          position: relative;
          min-height: 30rem;
          overflow: hidden;
        }

        .hero-image-wrap::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(237, 241, 245, 1) 0%,
            rgba(237, 241, 245, 0.92) 12%,
            rgba(237, 241, 245, 0.6) 24%,
            rgba(237, 241, 245, 0.18) 40%,
            rgba(237, 241, 245, 0) 62%
          );
          z-index: 1;
          pointer-events: none;
        }

        .hero-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          filter: grayscale(1) contrast(1.02);
        }

        .hero-highlights {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1rem 2rem;
          margin-top: 1rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--color-rule);
        }

        .hero-highlights li {
          position: relative;
          padding-left: 1.1rem;
          color: var(--color-brand);
          font-size: 0.96rem;
          font-weight: 500;
          line-height: 1.6;
        }

        .hero-highlights li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.6rem;
          width: 0.42rem;
          height: 0.42rem;
          border-radius: 999px;
          background: var(--color-accent);
        }

        @media (max-width: 900px) {
          .hero-panel {
            grid-template-columns: 1fr;
            gap: 1.75rem;
          }

          .hero-copy {
            padding: 1.75rem 0 0;
          }

          .hero h1 {
            max-width: none;
          }

          .hero-image-wrap {
            min-height: 15rem;
            order: -1;
          }

          .hero-image-wrap::before {
            background: linear-gradient(
              180deg,
              rgba(237, 241, 245, 0) 40%,
              rgba(237, 241, 245, 0.85) 100%
            );
          }

          .hero-highlights {
            grid-template-columns: 1fr;
            gap: 0.7rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
