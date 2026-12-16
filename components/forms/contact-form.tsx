"use client";

import * as React from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface ContactFormCopy {
  title: string;
  lede: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  messageHint: string;
  optional: string;
  choose: string;
  other: string;
  submit: string;
  submitting: string;
  error: string;
  privacy: string;
  privacyLink: string;
  sentTitle: string;
  sentBody: string;
  again: string;
}

interface ContactFormProps {
  locale: string;
  copy: ContactFormCopy;
  services: { slug: string; title: string }[];
}

export function ContactForm({ locale, copy, services }: ContactFormProps) {
  const [state, setState] = React.useState<"idle" | "sending" | "sent" | "error">("idle");
  const serviceRef = React.useRef<HTMLSelectElement>(null);
  const sentRef = React.useRef<HTMLHeadingElement>(null);

  // Carry the service picked elsewhere (?topic=<slug>) into the form.
  React.useEffect(() => {
    const topic = new URLSearchParams(window.location.search).get("topic");
    const select = serviceRef.current;
    if (topic && select && Array.from(select.options).some((o) => o.value === topic)) {
      select.value = topic;
    }
  }, []);

  React.useEffect(() => {
    if (state === "sent") sentRef.current?.focus();
  }, [state]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    // One name field; the API keeps first and last for the reply greeting.
    const [firstName, ...rest] = String(data.get("name") ?? "").trim().split(/\s+/);
    setState("sending");
    try {
      const res = await fetch("/api/contact-submission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName: rest.join(" "),
          email: String(data.get("email") ?? "").trim(),
          phone: String(data.get("phone") ?? "").trim(),
          company: String(data.get("company") ?? "").trim(),
          projectType: data.get("projectType"),
          message: String(data.get("message") ?? "").trim(),
          locale,
          website: data.get("website"),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      setState("sent");
    } catch (err) {
      console.error("Contact form error:", err);
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="contact-form contact-form--sent" role="status">
        <CheckCircle2 className="contact-form__tick" aria-hidden="true" />
        <h2 ref={sentRef} tabIndex={-1} className="contact-form__title">
          {copy.sentTitle}
        </h2>
        <p className="contact-form__lede">{copy.sentBody}</p>
        <Button variant="outline" size="lg" onClick={() => setState("idle")}>
          {copy.again}
        </Button>
      </div>
    );
  }

  const sending = state === "sending";
  const opt = <span className="contact-form__opt">({copy.optional})</span>;

  return (
    <form className="contact-form" onSubmit={handleSubmit} aria-labelledby="contact-form-title">
      <h2 id="contact-form-title" className="contact-form__title">
        {copy.title}
      </h2>
      <p className="contact-form__lede">{copy.lede}</p>

      {/* Honeypot: hidden from people and assistive tech. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr-only" />

      <div className="contact-form__field">
        <label htmlFor="cf-name">{copy.name}</label>
        <input id="cf-name" name="name" required autoComplete="name" />
      </div>
      <div className="contact-form__field">
        <label htmlFor="cf-email">{copy.email}</label>
        <input id="cf-email" name="email" type="email" required autoComplete="email" inputMode="email" dir="ltr" />
      </div>
      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor="cf-phone">
            {copy.phone} {opt}
          </label>
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" dir="ltr" />
        </div>
        <div className="contact-form__field">
          <label htmlFor="cf-company">
            {copy.company} {opt}
          </label>
          <input id="cf-company" name="company" autoComplete="organization" />
        </div>
      </div>
      <div className="contact-form__field">
        <label htmlFor="cf-service">{copy.service}</label>
        <select id="cf-service" name="projectType" ref={serviceRef} defaultValue="">
          <option value="">{copy.choose}</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
          <option value="other">{copy.other}</option>
        </select>
      </div>
      <div className="contact-form__field">
        <label htmlFor="cf-message">{copy.message}</label>
        <textarea id="cf-message" name="message" required minLength={10} rows={5} aria-describedby="cf-message-hint" />
        <p id="cf-message-hint" className="contact-form__hint">
          {copy.messageHint}
        </p>
      </div>

      {state === "error" ? (
        <p className="contact-form__error" role="alert">
          {copy.error}
        </p>
      ) : null}

      <Button type="submit" size="lg" className="w-full" disabled={sending} aria-busy={sending}>
        {sending ? (
          <>
            <Loader2 className="animate-spin" aria-hidden="true" />
            {copy.submitting}
          </>
        ) : (
          <>
            {copy.submit}
            <Send aria-hidden="true" />
          </>
        )}
      </Button>

      <p className="contact-form__hint contact-form__privacy">
        {copy.privacy} <a href={`/${locale}/privacy`}>{copy.privacyLink}</a>
      </p>
    </form>
  );
}
