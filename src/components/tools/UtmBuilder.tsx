"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui";

const PRESETS: Record<string, Partial<Fields>> = {
  "Google Ads": { source: "google", medium: "cpc", term: "{keyword}", content: "{creative}" },
  "Meta Ads": {
    source: "facebook",
    medium: "paid_social",
    campaign: "{{campaign.name}}",
    content: "{{ad.name}}",
    term: "{{adset.name}}",
  },
  Newsletter: { source: "newsletter", medium: "email", term: "", content: "" },
  LinkedIn: { source: "linkedin", medium: "paid_social", term: "", content: "" },
};

type Fields = { url: string; source: string; medium: string; campaign: string; term: string; content: string };

const clean = (s: string, lower: boolean) => {
  const t = s.trim().replace(/\s+/g, "_");
  return lower && !/[{}]/.test(t) ? t.toLowerCase() : t;
};

export function UtmBuilder() {
  const [f, setF] = useState<Fields>({
    url: "https://example.com/landing",
    source: "google",
    medium: "cpc",
    campaign: "brand_search_de",
    term: "",
    content: "",
  });
  const [lower, setLower] = useState(true);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    if (!f.url) return "";
    let u: URL;
    try {
      u = new URL(f.url.match(/^https?:\/\//) ? f.url : `https://${f.url}`);
    } catch {
      return "";
    }
    const params: [string, string][] = [
      ["utm_source", f.source],
      ["utm_medium", f.medium],
      ["utm_campaign", f.campaign],
      ["utm_term", f.term],
      ["utm_content", f.content],
    ];
    for (const [k, v] of params) {
      u.searchParams.delete(k);
      if (v.trim()) u.searchParams.set(k, clean(v, lower));
    }
    // Keep {placeholders} readable for ad platforms.
    return u.toString().replace(/%7B/gi, "{").replace(/%7D/gi, "}");
  }, [f, lower]);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  const missing = ["source", "medium", "campaign"].filter((k) => !f[k as keyof Fields].trim());

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <Card className="space-y-4">
        <div>
          <span className="label">Preset</span>
          <div className="flex flex-wrap gap-2">
            {Object.keys(PRESETS).map((p) => (
              <button
                key={p}
                onClick={() => setF({ ...f, ...PRESETS[p] })}
                className="rounded-full border border-line px-3 py-1 text-xs hover:border-violet"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
        {(
          [
            ["url", "Website URL"],
            ["source", "Source *"],
            ["medium", "Medium *"],
            ["campaign", "Campaign *"],
            ["term", "Term"],
            ["content", "Content"],
          ] as [keyof Fields, string][]
        ).map(([k, label]) => (
          <label key={k} className="block">
            <span className="label">{label}</span>
            <input className="field font-mono" value={f[k]} onChange={set(k)} />
          </label>
        ))}
        <label className="flex items-center gap-2 text-sm text-muted">
          <input type="checkbox" checked={lower} onChange={(e) => setLower(e.target.checked)} />
          Force lowercase and underscores (keeps GA4 reports clean)
        </label>
      </Card>
      <div className="space-y-4">
        <Card>
          <p className="label">Your tracking URL</p>
          <p className="break-all rounded-lg bg-bg p-4 font-mono text-sm text-cyan">
            {result || "Enter a valid URL"}
          </p>
          <button
            disabled={!result}
            onClick={() => {
              navigator.clipboard.writeText(result);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            className="mt-4 rounded-full bg-text px-5 py-2 text-sm font-medium text-bg disabled:opacity-40"
          >
            {copied ? "Copied ✓" : "Copy URL"}
          </button>
          {missing.length > 0 && (
            <p className="mt-3 text-sm text-warn">Missing required: {missing.join(", ")}</p>
          )}
        </Card>
        <Card>
          <h2 className="font-display font-semibold">Naming tips</h2>
          <ul className="mt-2 space-y-1.5 text-sm text-muted">
            <li>Use GA4’s default channel values for medium: cpc, paid_social, email, display.</li>
            <li>For Google Ads, auto-tagging (gclid) already works. Use UTMs mainly for non-GA tools.</li>
            <li>Placeholders like {"{keyword}"} and {"{{ad.name}}"} are filled by the ad platform.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
