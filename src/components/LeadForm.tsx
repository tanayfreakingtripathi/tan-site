"use client";

import { useState } from "react";
import { site } from "@/content/site";

const NEEDS = ["Fractional CMO", "Marketing strategy & team setup", "Paid media audit", "Brand & TV", "AI & automation", "Something else"];

export function LeadForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"),
          email: f.get("email"),
          company: f.get("company"),
          need: f.get("need"),
          message: f.get("message"),
          website: f.get("website"),
          consent: f.get("consent") === "on",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div className="rounded-2xl border border-good/40 bg-bg/60 p-8">
        <p className="font-display text-2xl font-semibold">Thanks, message received.</p>
        <p className="mt-2 text-muted">I’ll get back to you within two working days.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <label className="block">
        <span className="label">Name *</span>
        <input name="name" required className="field" autoComplete="name" />
      </label>
      <label className="block">
        <span className="label">Work email *</span>
        <input name="email" type="email" required className="field" autoComplete="email" />
      </label>
      <label className="block">
        <span className="label">Company</span>
        <input name="company" className="field" autoComplete="organization" />
      </label>
      <label className="block">
        <span className="label">What do you need?</span>
        <select name="need" className="field" defaultValue={NEEDS[0]}>
          {NEEDS.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className="label">Tell me a bit more</span>
        <textarea
          name="message"
          className="field min-h-28"
          placeholder="Stage, team size, goals, timeline…"
        />
      </label>
      {/* Honeypot, hidden from people */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className="flex items-start gap-2 text-sm text-muted sm:col-span-2">
        <input name="consent" type="checkbox" required className="mt-1" />
        <span>
          I agree that my details are stored to reply to my request. See the{" "}
          <a href="/impressum" className="underline hover:text-text">privacy note</a>.
        </span>
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          disabled={state === "sending"}
          className="rounded-full bg-gradient-to-r from-violet to-cyan px-6 py-2.5 text-sm font-semibold text-bg disabled:opacity-50"
        >
          {state === "sending" ? "Sending…" : "Send message"}
        </button>
        <span className="text-sm text-muted">
          or email <a href={`mailto:${site.email}`} className="text-text hover:underline">{site.email}</a>
        </span>
      </div>
      {error && <p className="text-sm text-bad sm:col-span-2">{error}</p>}
    </form>
  );
}
