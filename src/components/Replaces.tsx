import React from "react";
import { useTranslation } from "../i18n/useTranslation";

const Replaces: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="services" className="replaces">
      <div className="section-head">
        <p className="section-kicker">{t.replaces.kicker}</p>
        <h2 className="section-title">{t.replaces.title}</h2>
        <p className="section-intro">{t.replaces.intro}</p>
      </div>

      <div className="replaces-grid">
        {t.replaces.items.map((item) => (
          <article key={item.title} className="replaces-card">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>

      <style>{`
        .replaces-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 2.25rem 2rem;
        }

        .replaces-card {
          position: relative;
          padding-left: 1.25rem;
        }

        .replaces-card::before {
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

        .replaces-card h3 {
          font-size: 1.22rem;
          margin-bottom: 0.65rem;
          color: var(--color-brand);
        }

        .replaces-card p {
          color: var(--color-muted);
          line-height: 1.75;
        }

        @media (max-width: 900px) {
          .replaces-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .replaces-grid {
            grid-template-columns: 1fr;
            gap: 1.75rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Replaces;
