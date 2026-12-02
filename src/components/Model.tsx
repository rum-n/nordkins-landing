import React from "react";
import { useTranslation } from "../i18n/useTranslation";

const Model: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="model" className="model">
      <div className="section-head">
        <p className="section-kicker">{t.model.kicker}</p>
        <h2 className="section-title">{t.model.title}</h2>
        <p className="section-intro">{t.model.intro}</p>
      </div>

      <ol className="model-steps">
        {t.model.steps.map((step, index) => (
          <li key={step.title} className="model-step">
            <span className="model-step-number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3>{step.title}</h3>
            <p className="model-step-description">{step.description}</p>
            <p className="model-step-note">{step.note}</p>
          </li>
        ))}
      </ol>

      <style>{`
        .model-steps {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0;
          position: relative;
        }

        .model-steps::before {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          top: 0;
          height: 1px;
          background: var(--color-rule);
        }

        .model-step {
          position: relative;
          display: flex;
          flex-direction: column;
          padding: 1.75rem 1.5rem 0 0;
        }

        .model-step::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          width: 2.5rem;
          height: 3px;
          background: var(--color-accent);
        }

        .model-step + .model-step {
          padding-left: 1.5rem;
          border-left: 1px solid var(--color-rule);
        }

        .model-step + .model-step::before {
          left: 1.5rem;
        }

        .model-step-number {
          display: block;
          font-size: 0.78rem;
          letter-spacing: 0.18em;
          font-weight: 700;
          color: var(--color-accent);
          margin-bottom: 0.9rem;
        }

        .model-step h3 {
          font-size: 1.3rem;
          margin-bottom: 0.7rem;
          color: var(--color-brand);
        }

        .model-step-description {
          color: var(--color-muted);
          line-height: 1.75;
          margin-bottom: 1.1rem;
        }

        .model-step-note {
          margin-top: auto;
          font-size: 0.86rem;
          font-weight: 600;
          color: var(--color-brand);
          padding-top: 0.85rem;
          border-top: 1px solid var(--color-rule-accent);
        }

        @media (max-width: 1000px) {
          .model-steps {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 2rem 0;
          }

          .model-step:nth-child(odd) {
            padding-left: 0;
            border-left: 0;
          }

          .model-step:nth-child(odd)::before {
            left: 0;
          }
        }

        @media (max-width: 640px) {
          .model-steps {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .model-step,
          .model-step + .model-step {
            padding: 1.5rem 0 0;
            border-left: 0;
          }

          .model-step + .model-step::before {
            left: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default Model;
