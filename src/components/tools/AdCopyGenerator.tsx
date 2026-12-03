"use client";

import { useState } from "react";
import { Card } from "@/components/ui";
import { LIMITS } from "@/lib/rsa";
import { RsaList } from "./RsaList";

type Result = { headlines: string[]; descriptions: string[]; paths: string[] };

export function AdCopyGenerator() {
  const [form, setForm] = useState({
    product: "",
    audience: "",
    usps: "",
    keyword: "",
    tone: "clear and confident",
    language: "en",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [copied, setCopied] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/ad-copy", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function copyAll() {
    if (!result) return;
    const text = [
      "HEADLINES",
      ...result.headlines,
      "",
      "DESCRIPTIONS",
      ...result.descriptions,
      "",
      `PATHS: /${result.paths.join("/")}`,
    ].join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
      <Card>
        <form onSubmit={generate} className="space-y-4">
          <label className="block">
            <span className="label">What are you advertising? *</span>
            <textarea
              required
              className="field min-h-24"
              placeholder="e.g. Online German courses with live teachers, A1 to C1, for professionals moving to Germany"
              value={form.product}
              onChange={set("product")}
            />
          </label>
          <label className="block">
            <span className="label">Who is it for?</span>
            <input className="field" placeholder="e.g. Expats in Berlin, 25–40" value={form.audience} onChange={set("audience")} />
          </label>
          <label className="block">
            <span className="label">USPs and proof points (only real ones)</span>
            <textarea
              className="field min-h-20"
              placeholder="e.g. Free trial class, certified teachers, classes 24/7"
              value={form.usps}
              onChange={set("usps")}
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="label">Main keyword</span>
              <input className="field" placeholder="e.g. german course" value={form.keyword} onChange={set("keyword")} />
            </label>
            <label className="block">
              <span className="label">Language</span>
              <select className="field" value={form.language} onChange={set("language")}>
                <option value="en">English</option>
                <option value="de">Deutsch</option>
              </select>
            </label>
          </div>
          <label className="block">
            <span className="label">Tone</span>
            <select className="field" value={form.tone} onChange={set("tone")}>
              <option>clear and confident</option>
              <option>friendly and warm</option>
              <option>premium and understated</option>
              <option>direct and punchy</option>
            </select>
          </label>
          <button
            disabled={loading}
            className="w-full rounded-full bg-gradient-to-r from-violet to-cyan px-5 py-2.5 text-sm font-semibold text-bg disabled:opacity-50"
          >
            {loading ? "Writing your ads…" : "Generate ad copy"}
          </button>
          {error && <p className="text-sm text-bad">{error}</p>}
          <p className="text-xs text-muted">
            Your input is sent to an AI model to write the copy and isn’t stored. Always check claims before publishing.
          </p>
        </form>
      </Card>
      <div className="space-y-6">
        {!result && (
          <div className="flex h-full min-h-64 items-center justify-center rounded-2xl border border-dashed border-line p-10 text-center text-sm text-muted">
            15 headlines and 4 descriptions will appear here, already checked against Google’s character limits.
          </div>
        )}
        {result && (
          <>
            <div className="flex items-center justify-between">
              <p className="font-mono text-sm text-muted">
                Path: <span className="text-cyan">example.com/{result.paths.join("/")}</span>
              </p>
              <button onClick={copyAll} className="rounded-full border border-line px-4 py-1.5 text-sm hover:border-violet">
                {copied ? "Copied ✓" : "Copy all"}
              </button>
            </div>
            <RsaList title="Headlines" lines={result.headlines} limit={LIMITS.headline} max={15} />
            <RsaList title="Descriptions" lines={result.descriptions} limit={LIMITS.description} max={4} />
          </>
        )}
      </div>
    </div>
  );
}
