import React from "react";
import { useTranslation } from "../i18n/useTranslation";

const Ownership: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="ownership" className="ownership">
      <div className="ownership-panel">
        <div className="section-head ownership-head">
          <p className="section-kicker">{t.ownership.kicker}</p>
          <h2 className="section-title">{t.ownership.title}</h2>
          <p className="section-intro">{t.ownership.intro}</p>
        </div>

        <dl className="ownership-grid">
          {t.ownership.guarantees.map((guarantee) => (
            <div key={guarantee.title} className="ownership-item">
              <dt>{guarantee.title}</dt>
              <dd>{guarantee.description}</dd>
            </div>
          ))}
        </dl>

        <p className="ownership-closing">{t.ownership.closing}</p>
      </div>

      <style>{`
        .ownership-panel {
          background: var(--color-brand);
          color: #ffffff;
          padding: 3rem 3rem 3.25rem;
          box-shadow: var(--shadow-soft);
        }

        .ownership-head {
          padding-top: 1.35rem;
        }

        .ownership-head::before {
          background: var(--color-accent-soft);
        }

        .ownership-head .section-kicker {
          color: var(--color-accent-soft);
        }

        .ownership-head .section-title {
          color: #ffffff;
        }

        .ownership-head .section-intro {
          color: rgba(255, 255, 255, 0.78);
        }

        .ownership-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 2rem 3rem;
          margin-bottom: 2.75rem;
        }

        .ownership-item {
          padding-top: 1.1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.22);
        }

        .ownership-item dt {
          font-family: "Source Serif 4", serif;
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 0.55rem;
          letter-spacing: -0.02em;
        }

        .ownership-item dd {
          margin: 0;
          color: rgba(255, 255, 255, 0.78);
          line-height: 1.75;
        }

        .ownership-closing {
          font-family: "Source Serif 4", serif;
          font-size: clamp(1.15rem, 2.2vw, 1.6rem);
          line-height: 1.45;
          letter-spacing: -0.02em;
          max-width: 46ch;
          padding-top: 1.75rem;
          border-top: 2px solid var(--color-accent-soft);
          color: #ffffff;
        }

        @media (max-width: 900px) {
          .ownership-panel {
            padding: 2rem 1.5rem 2.25rem;
          }

          .ownership-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
            margin-bottom: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Ownership;
