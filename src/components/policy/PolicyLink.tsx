"use client";
import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import {
  getMessages,
  getPolicy,
  policyUpdated,
  type Locale,
  type Policy,
} from "@/content";
import { PolicyText } from "./PolicyText";

/**
 * Opens a policy over the page, so an unfinished form keeps what was typed.
 * It is still a real link: it works without JavaScript and in a new tab.
 */
export function PolicyLink({
  policy,
  locale,
  className,
  children,
}: {
  policy: Policy;
  locale: Locale;
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const show = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    setOpen(true);
  };
  return (
    <>
      <a
        href={`/${locale}/${policy}`}
        className={className}
        aria-haspopup="dialog"
        onClick={show}
      >
        {children}
      </a>
      {open && (
        <PolicyPopup
          policy={policy}
          locale={locale}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

function PolicyPopup({
  policy,
  locale,
  onClose,
}: {
  policy: Policy;
  locale: Locale;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const t = getMessages(locale);
  const { title, sections } = getPolicy(locale, policy);

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  const close = () => dialog.current?.close();

  return createPortal(
    <dialog
      ref={dialog}
      className="policy-popup"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      <div className="policy-panel">
        <div className="policy-head">
          <div>
            <h2 id={titleId}>{title}</h2>
            <p>
              {t.updated} {policyUpdated}
            </p>
          </div>
          <button
            type="button"
            className="policy-close"
            aria-label={t.closePopup}
            onClick={close}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div
          className="policy-scroll"
          role="region"
          aria-label={title}
          tabIndex={0}
        >
          {sections.map((section, index) => (
            <section key={section.title}>
              <h3>
                {index + 1}. {section.title}
              </h3>
              <PolicyText section={section} />
            </section>
          ))}
        </div>
        <div className="policy-foot">
          <button type="button" className="button" onClick={close}>
            {t.backToForm}
          </button>
        </div>
      </div>
    </dialog>,
    document.body,
  );
}
