"use client";

import { FormEvent, useRef, useState } from "react";
import { Turnstile, type TurnstileHandle } from "@/components/forms/Turnstile";
import { ensureCaptcha } from "@/lib/ensure-captcha";
import { forms, thankYouPath, thankYouUrl } from "@/lib/forms";

export function ContactForm({ siteKey }: { siteKey?: string }) {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const turnstileRef = useRef<TurnstileHandle>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const token =
      turnstileRef.current?.getToken() ||
      String(data.get("cf-turnstile-response") || "");

    setSending(true);
    setStatus("Sending your message...");

    try {
      await ensureCaptcha(token);
      const res = await fetch(forms.contact, {
        method: "POST",
        body: data,
      });
      if (!res.ok && !res.redirected) throw new Error("Request failed");
      window.location.assign(thankYouPath);
    } catch (err) {
      turnstileRef.current?.reset();
      setStatus(
        err instanceof Error && err.message === "captcha"
          ? "Please complete the captcha and try again."
          : "We couldn't send your message. Please call or email us instead.",
      );
      setSending(false);
    }
  }

  return (
    <form
      className="order-form"
      action={forms.contact}
      method="POST"
      onSubmit={onSubmit}
    >
      <input type="hidden" name="redirect" value={thankYouUrl} />

      <label className="field">
        Name
        <input type="text" name="name" required placeholder="Your name" />
      </label>

      <label className="field">
        Phone
        <input type="tel" name="phone" required placeholder="269-281-7143" />
      </label>

      <label className="field">
        Email
        <input type="email" name="email" required placeholder="you@email.com" />
      </label>

      <label className="field">
        How can we help?
        <textarea
          name="details"
          rows={5}
          placeholder="Share your question or tell us what you're planning."
        />
      </label>

      <Turnstile ref={turnstileRef} siteKey={siteKey} />

      <div className="form-actions">
        <button className="btn-gold" type="submit" disabled={sending}>
          Send message
        </button>
        <span className="form-status">{status}</span>
      </div>
    </form>
  );
}
