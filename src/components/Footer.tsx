import React from "react";
import { useTranslation } from "../i18n/useTranslation";

const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p className="footer-statement">{t.footer.statement}</p>

        <div className="footer-meta">
          <p>
            <span>{t.footer.ownershipLabel}</span>
            {t.footer.ownershipValue}
          </p>
          <p>
            <span>{t.footer.focusLabel}</span>
            {t.footer.focusValue}
          </p>
        </div>
      </div>

      <style>{`
        .site-footer {
          width: min(1120px, calc(100% - 3rem));
          margin: 0 auto;
          padding: 0 0 2.5rem;
        }

        .site-footer-inner {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
          gap: 2rem 3rem;
          padding-top: 1.5rem;
          position: relative;
        }

        .site-footer-inner::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          width: 7rem;
          height: 1px;
          background: var(--color-rule-accent);
        }

        .footer-statement {
          max-width: 34ch;
          color: var(--color-muted);
          line-height: 1.75;
        }

        .footer-meta {
          display: grid;
          gap: 1.1rem;
        }

        .footer-meta p {
          color: var(--color-muted);
          line-height: 1.7;
          max-width: 46ch;
        }

        .footer-meta span {
          display: block;
          font-size: 0.75rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--color-accent);
          font-weight: 700;
          margin-bottom: 0.25rem;
        }

        @media (max-width: 768px) {
          .site-footer {
            width: min(100% - 2rem, 1120px);
          }

          .site-footer-inner {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
