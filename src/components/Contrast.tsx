import React from "react";
import { useTranslation } from "../i18n/useTranslation";

/**
 * The core argument of the page: a licence buys features, not the software.
 * Rendered as a real table so the comparison is readable by screen readers
 * and collapses into labelled pairs on small screens.
 */
const Contrast: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="contrast" className="contrast">
      <div className="section-head">
        <p className="section-kicker">{t.contrast.kicker}</p>
        <h2 className="section-title">{t.contrast.title}</h2>
        <p className="section-intro">{t.contrast.intro}</p>
      </div>

      <table className="contrast-table">
        <thead>
          <tr>
            <th scope="col" className="contrast-col-label">
              <span className="visually-hidden">&nbsp;</span>
            </th>
            <th scope="col" className="contrast-col-rent">
              {t.contrast.rentLabel}
            </th>
            <th scope="col" className="contrast-col-own">
              {t.contrast.ownLabel}
            </th>
          </tr>
        </thead>
        <tbody>
          {t.contrast.rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td
                className="contrast-rent"
                data-label={t.contrast.rentLabel}
              >
                {row.rent}
              </td>
              <td className="contrast-own" data-label={t.contrast.ownLabel}>
                {row.own}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <style>{`
        .visually-hidden {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip: rect(0 0 0 0);
          white-space: nowrap;
        }

        .contrast-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .contrast-table th,
        .contrast-table td {
          vertical-align: top;
          padding: 1.15rem 1.25rem;
          line-height: 1.7;
        }

        .contrast-table thead th {
          font-family: "Source Serif 4", serif;
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--color-brand);
          padding-bottom: 0.85rem;
          border-bottom: 2px solid var(--color-rule);
        }

        .contrast-table thead .contrast-col-own {
          border-bottom-color: var(--color-accent);
        }

        .contrast-col-label {
          width: 18%;
        }

        .contrast-col-rent,
        .contrast-col-own {
          width: 41%;
        }

        .contrast-table tbody tr {
          border-bottom: 1px solid var(--color-rule);
        }

        .contrast-table tbody th {
          font-family: "IBM Plex Sans", sans-serif;
          font-size: 0.78rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 700;
          color: var(--color-muted);
          padding-left: 0;
          padding-top: 1.35rem;
        }

        .contrast-rent {
          color: var(--color-muted);
        }

        .contrast-own {
          color: var(--color-ink);
          background: rgba(143, 106, 47, 0.06);
          font-weight: 500;
        }

        @media (max-width: 860px) {
          .contrast-table,
          .contrast-table thead,
          .contrast-table tbody,
          .contrast-table tr,
          .contrast-table th,
          .contrast-table td {
            display: block;
            width: auto;
          }

          .contrast-table thead {
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip: rect(0 0 0 0);
            white-space: nowrap;
          }

          .contrast-table tbody tr {
            padding-bottom: 1.25rem;
            margin-bottom: 1.25rem;
          }

          .contrast-table tbody th {
            padding: 0 0 0.6rem;
          }

          .contrast-table td {
            padding: 0.75rem 0 0.75rem 0.9rem;
            border-left: 2px solid var(--color-rule);
          }

          .contrast-table td::before {
            content: attr(data-label);
            display: block;
            font-size: 0.72rem;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            font-weight: 700;
            color: var(--color-muted);
            margin-bottom: 0.3rem;
          }

          .contrast-own {
            border-left-color: var(--color-accent);
            padding-right: 0.9rem;
          }

          .contrast-own::before {
            color: var(--color-accent);
          }
        }
      `}</style>
    </section>
  );
};

export default Contrast;
