import React from "react";
import { useTranslation } from "../i18n/useTranslation";

/**
 * Figures come from `translations.pricing.plans` and are placeholders.
 * See the note at the top of src/i18n/translations.ts.
 */
const Pricing: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="pricing" className="pricing">
      <div className="section-head">
        <p className="section-kicker">{t.pricing.kicker}</p>
        <h2 className="section-title">{t.pricing.title}</h2>
        <p className="section-intro">{t.pricing.intro}</p>
      </div>

      <div className="pricing-grid">
        {t.pricing.plans.map((plan) => (
          <article
            key={plan.name}
            className={`pricing-card${plan.note ? " is-highlighted" : ""}`}
          >
            {plan.note ? (
              <p className="pricing-flag">{plan.note}</p>
            ) : null}

            <h3>{plan.name}</h3>

            <p className="pricing-amount">{plan.price}</p>
            <p className="pricing-period">{plan.period}</p>

            <p className="pricing-description">{plan.description}</p>

            <ul className="pricing-features">
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <a href="#contact" className="pricing-link">
              {t.hero.primaryCta}
            </a>
          </article>
        ))}
      </div>

      <p className="pricing-footnote">{t.pricing.footnote}</p>

      <style>{`
        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.25rem;
          align-items: stretch;
        }

        .pricing-card {
          display: flex;
          flex-direction: column;
          padding: 2rem 1.75rem 1.75rem;
          background: var(--color-surface-strong);
          border: 1px solid var(--color-border);
          position: relative;
        }

        .pricing-card.is-highlighted {
          border-color: var(--color-accent);
          box-shadow: var(--shadow-soft);
        }

        .pricing-flag {
          position: absolute;
          top: 0;
          left: 0;
          transform: translateY(-50%);
          margin-left: 1.75rem;
          background: var(--color-accent);
          color: #ffffff;
          font-size: 0.72rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          font-weight: 700;
          padding: 0.35rem 0.7rem;
        }

        .pricing-card h3 {
          font-size: 1.3rem;
          color: var(--color-brand);
          margin-bottom: 1.25rem;
        }

        .pricing-amount {
          font-family: "Source Serif 4", serif;
          font-size: clamp(1.7rem, 3vw, 2.15rem);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -0.02em;
          color: var(--color-brand);
        }

        .pricing-period {
          font-size: 0.9rem;
          color: var(--color-muted);
          margin-top: 0.4rem;
          padding-bottom: 1.25rem;
          border-bottom: 1px solid var(--color-rule);
        }

        .pricing-description {
          color: var(--color-muted);
          line-height: 1.75;
          margin: 1.25rem 0;
        }

        .pricing-features {
          list-style: none;
          display: grid;
          gap: 0.7rem;
          margin-bottom: 1.75rem;
        }

        .pricing-features li {
          position: relative;
          padding-left: 1.2rem;
          line-height: 1.65;
          font-size: 0.95rem;
        }

        .pricing-features li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.62rem;
          width: 0.4rem;
          height: 0.4rem;
          border-radius: 999px;
          background: var(--color-accent);
        }

        .pricing-link {
          margin-top: auto;
          align-self: flex-start;
          font-weight: 700;
          font-size: 0.94rem;
          color: var(--color-accent);
          padding-top: 1rem;
          border-top: 1px solid var(--color-rule-accent);
          width: 100%;
        }

        .pricing-link:hover {
          color: var(--color-brand);
        }

        .pricing-footnote {
          margin-top: 1.5rem;
          font-size: 0.9rem;
          color: var(--color-muted);
          line-height: 1.7;
          max-width: var(--measure);
        }

        @media (max-width: 960px) {
          .pricing-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Pricing;
