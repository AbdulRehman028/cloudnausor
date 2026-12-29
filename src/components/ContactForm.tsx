"use client";
import { useState, useSyncExternalStore } from "react";
import type { Brand, Locale } from "@/content";
import { getMessages, contactInterests } from "@/content";
import { PolicyLink } from "./policy/PolicyLink";

const values: readonly string[] = contactInterests;
const subscribe = () => () => {};

export function ContactForm({
  brand = "cloudnausor",
  locale,
  initialInterest = "",
  product = "",
  role = "",
  loading = false,
}: {
  brand?: Brand;
  locale: Locale;
  initialInterest?: string;
  product?: string;
  role?: string;
  /** Locks the placeholder copy, so nothing typed is lost when it is replaced. */
  loading?: boolean;
}) {
  void brand;
  const t = getMessages(locale);
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [error, setError] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(data),
          consent: data.get("consent") === "on",
        }),
      });
      if (!response.ok) {
        setError(response.status === 503 ? t.unavailable : t.failure);
        setStatus("error");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setError(t.failure);
      setStatus("error");
    }
  }
  return (
    <form
      className="contact-form"
      onSubmit={submit}
      method="post"
      action="/api/contact"
    >
      <noscript>
        <p className="form-error">Enable JavaScript to send an enquiry.</p>
      </noscript>
      <fieldset className="contents" disabled={loading}>
        <p className="form-note">{t.required}</p>
        <div className="form-grid">
          <label>
            {t.name}
            <input
              autoComplete="name"
              name="name"
              required
              minLength={2}
              maxLength={100}
            />
          </label>
          <label>
            {t.email}
            <input
              autoComplete="email"
              name="email"
              type="email"
              required
              maxLength={254}
            />
          </label>
        </div>
        <div className="form-grid">
          <label>
            {t.organisation}
            <input
              autoComplete="organization"
              name="company"
              required
              minLength={2}
              maxLength={160}
            />
          </label>
          <label>
            {t.interest}
            <select
              name="interest"
              required
              defaultValue={
                values.includes(initialInterest) ? initialInterest : ""
              }
            >
              <option value="" disabled>
                {t.select}
              </option>
              {values.map((value) => (
                <option key={value} value={value}>
                  {t.options[values.indexOf(value)]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label>
          {t.message}
          <textarea
            name="message"
            rows={5}
            required
            minLength={20}
            maxLength={4000}
            defaultValue={
              role
                ? `I would like to discuss ${role} for our team or project. `
                : product
                  ? `I would like to learn more about ${product}. `
                  : ""
            }
          />
        </label>
        <div className="honeypot" aria-hidden="true">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <label className="checkbox-label">
          <input type="checkbox" name="consent" required />
          <span>
            {t.consentStart}{" "}
            <PolicyLink policy="privacy" locale={locale}>
              {t.privacy}
            </PolicyLink>{" "}
            {t.consentAnd}{" "}
            <PolicyLink policy="terms" locale={locale}>
              {t.terms}
            </PolicyLink>
            {t.consentEnd}
          </span>
        </label>
        <button
          className="button"
          type="submit"
          disabled={!hydrated || status === "sending"}
        >
          {status === "sending" ? t.sending : t.send}
        </button>
      </fieldset>
      <div aria-live="polite" aria-atomic="true">
        {status === "success" && (
          <p className="form-success" role="status">
            {t.success}
          </p>
        )}
        {status === "error" && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
