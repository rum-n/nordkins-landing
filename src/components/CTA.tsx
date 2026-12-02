import React, { useState } from "react";
import { useTranslation } from "../i18n/useTranslation";

const WEB3FORMS_ACCESS_KEY = "8731c64d-1b69-4630-a81c-1892d10c68d1";

const CTA: React.FC = () => {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", t.cta.subject);
    formData.append(
      "from_name",
      formData.get("name")?.toString() ?? "Nordkins Website",
    );

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (result.success) {
        form.reset();
        setStatus({ type: "success", message: t.cta.successMessage });
      } else {
        setStatus({
          type: "error",
          message: result.message || t.cta.errorMessage,
        });
      }
    } catch {
      setStatus({ type: "error", message: t.cta.errorMessage });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="cta-section">
      <div className="cta-panel">
        <div className="cta-copy">
          <p className="cta-kicker">{t.cta.kicker}</p>
          <h2>{t.cta.title}</h2>
          <p className="cta-description">{t.cta.description}</p>
        </div>

        <form className="cta-form" onSubmit={handleSubmit}>
          <input
            type="hidden"
            name="botcheck"
            className="cta-botcheck"
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="cta-row">
            <label className="cta-field">
              <span>{t.cta.nameLabel}</span>
              <input
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder={t.cta.namePlaceholder}
              />
            </label>

            <label className="cta-field">
              <span>{t.cta.organizationLabel}</span>
              <input
                name="organization"
                type="text"
                autoComplete="organization"
                placeholder={t.cta.organizationPlaceholder}
              />
            </label>
          </div>

          <label className="cta-field">
            <span>{t.cta.emailFieldLabel}</span>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={t.cta.emailPlaceholder}
            />
          </label>

          <label className="cta-field">
            <span>{t.cta.messageLabel}</span>
            <textarea
              name="message"
              required
              rows={5}
              placeholder={t.cta.messagePlaceholder}
            />
          </label>

          <button className="cta-button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? t.cta.submitting : t.cta.button}
          </button>

          {status ? (
            <p
              className={`cta-status cta-status-${status.type}`}
              role="status"
              aria-live="polite"
            >
              {status.message}
            </p>
          ) : null}
        </form>
      </div>

      <style>{`
        .cta-panel {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(300px, 0.9fr);
          gap: 3rem;
          padding: 3rem;
          background: var(--color-surface-strong);
          border: 1px solid var(--color-border);
          border-top: 3px solid var(--color-accent);
          box-shadow: var(--shadow-soft);
        }

        .cta-kicker {
          font-size: 0.78rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--color-accent);
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .cta-copy h2 {
          font-size: clamp(1.7rem, 3.6vw, 2.6rem);
          margin-bottom: 1.1rem;
          line-height: 1.16;
          color: var(--color-brand);
          max-width: 18ch;
        }

        .cta-description {
          max-width: 46ch;
          color: var(--color-muted);
          line-height: 1.8;
        }

        .cta-form {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1rem;
        }

        .cta-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
          width: 100%;
        }

        .cta-field {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .cta-field span {
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          color: var(--color-brand);
        }

        .cta-field input,
        .cta-field textarea {
          width: 100%;
          border: 1px solid var(--color-border);
          background: var(--color-page);
          color: var(--color-ink);
          padding: 0.8rem 0.9rem;
          font: inherit;
          resize: vertical;
        }

        .cta-field input::placeholder,
        .cta-field textarea::placeholder {
          color: #8a95a3;
        }

        .cta-field input:focus,
        .cta-field textarea:focus {
          outline: 2px solid var(--color-accent);
          outline-offset: 2px;
          border-color: var(--color-accent);
        }

        .cta-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 3rem;
          padding: 0.85rem 1.5rem;
          background: var(--color-brand);
          color: #ffffff;
          font-weight: 700;
          border: 1px solid var(--color-brand);
          margin-top: 0.25rem;
        }

        .cta-button:hover:not(:disabled) {
          background: var(--color-brand-soft);
          border-color: var(--color-brand-soft);
        }

        .cta-button:disabled {
          opacity: 0.7;
          cursor: wait;
        }

        .cta-status {
          margin: 0;
          font-size: 0.94rem;
          line-height: 1.6;
        }

        .cta-status-success {
          color: var(--color-positive);
          font-weight: 600;
        }

        .cta-status-error {
          color: var(--color-negative);
          font-weight: 600;
        }

        .cta-botcheck {
          display: none;
        }

        @media (max-width: 900px) {
          .cta-panel {
            grid-template-columns: 1fr;
            gap: 2rem;
            padding: 2rem 1.5rem;
          }

          .cta-copy h2 {
            max-width: none;
          }

          .cta-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default CTA;
