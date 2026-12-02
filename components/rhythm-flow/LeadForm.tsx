"use client";

import { useRef, useState, type FormEvent } from "react";
import { copy, interests, type Interest, type Language } from "./copy";

function campaignAttribution(query: URLSearchParams) {
  const attribution: Record<string, string> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
    const value = query.get(key);
    if (value && /^[a-zA-Z0-9_.-]{1,80}$/.test(value)) attribution[key] = value;
  }
  return attribution;
}

export default function LeadForm({ lang, source, preset, attribution = {} }: {
  lang: Language, source: "institutional" | "consulting", preset?: Interest,
  attribution?: Record<string, string>,
}) {
  const c = copy[lang];
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const submitting = useRef(false);
  const attempt = useRef<{ body: string; id: string } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || result) return;
    submitting.current = true;
    setBusy(true);
    setError("");
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    try {
      const lead = {
        name: field("name"), email: field("email"),
        company: field("company") || null, phone: field("phone") || null,
        interest: field("interest"), challenge: field("challenge"),
        consent: data.get("consent") === "on",
        website: field("website"), source, locale: lang === "pt" ? "pt-BR" : "en",
        attribution: { ...attribution, ...campaignAttribution(new URLSearchParams(window.location.search)) },
      };
      const body = JSON.stringify(lead);
      if (attempt.current?.body !== body) attempt.current = { body, id: crypto.randomUUID() };
      const response = await fetch("/api/commercial/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, request_id: attempt.current.id }),
      });
      const payload = await response.json().catch(() => null);
      if (response.status !== 202 || !payload?.ok || !payload.reference) {
        setError(response.status === 429 ? c.limited :
          response.status === 422 ? c.invalid :
          response.status === 503 ? c.unavailable : c.failed);
        return;
      }
      setResult(payload.reference);
    } catch {
      setError(c.failed);
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  return <div className="contact-form">
    <p role="status" className={result ? "rf-confirmation" : "sr-only"}>
      {result ? `${c.received} ${c.reference}: ${result}` : busy ? c.sending : ""}
    </p>
    {!result && <form className="rf-form-fields" method="post" action="/api/commercial/leads" onSubmit={submit} aria-busy={busy}>
      <label>{c.name}<input className="sb-field" name="name" autoComplete="name" minLength={2} maxLength={120} required /></label>
      <label>{c.email}<input className="sb-field" name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      <label>{c.company}<input className="sb-field" name="company" autoComplete="organization" maxLength={160} /></label>
      <label>{c.phone}<input className="sb-field" name="phone" type="tel" autoComplete="tel" minLength={7} maxLength={30} /></label>
      <label className="wide">{c.interest}<select className="sb-field" name="interest" defaultValue={preset ?? ""} required>
        <option value="" disabled>{c.select}</option>
        {interests.map((value, i) => <option key={value} value={value}>{c.options[i]}</option>)}
      </select></label>
      <label className="wide">{c.challenge}<textarea className="sb-field" name="challenge" rows={4} minLength={10} maxLength={1500} required /></label>
      <label className="wide privacy"><input type="checkbox" name="consent" required /><span>{c.privacy} <a href="/legal/privacy">{c.privacyLink}</a></span></label>
      <label className="hp" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" maxLength={120} /></label>
      <button className="sb-button sb-button--solid" type="submit" disabled={busy}>{busy ? c.sending : c.cta}</button>
      {error && <p className="form-error wide rf-form-feedback" role="alert">{error}</p>}
    </form>}
  </div>;
}
