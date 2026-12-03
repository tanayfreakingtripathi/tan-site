"use client";

import { useState } from "react";
import { Card } from "@/components/ui";
import { LIMITS, adLength } from "@/lib/rsa";
import { RsaList } from "./RsaList";

const SAMPLE_H = `Berlin Movers You Can Trust
Same-Week Moving Slots
Fixed Price, No Surprises
Free Quote in 2 Minutes
Insured Up to €100,000
Fixed Price, No Surprises`;
const SAMPLE_D = `Licensed, insured movers for flats of every size across Berlin. Book a free survey today.
Packing, assembly and disposal in one fixed price. Get your quote in under two minutes.`;

const split = (s: string) => s.split("\n").map((l) => l.trim()).filter(Boolean);

export function RsaChecker() {
  const [h, setH] = useState(SAMPLE_H);
  const [d, setD] = useState(SAMPLE_D);
  const [keyword, setKeyword] = useState("movers");
  const [p1, setP1] = useState("berlin");
  const [p2, setP2] = useState("umzug");

  const headlines = split(h);
  const descriptions = split(d);
  const kw = keyword.trim().toLowerCase();
  const kwCount = kw ? headlines.filter((x) => x.toLowerCase().includes(kw)).length : 0;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
      <Card className="space-y-4">
        <label className="block">
          <span className="label">Headlines, one per line (max 15 × 30 chars)</span>
          <textarea className="field min-h-48 font-mono text-sm" value={h} onChange={(e) => setH(e.target.value)} />
        </label>
        <label className="block">
          <span className="label">Descriptions, one per line (max 4 × 90 chars)</span>
          <textarea className="field min-h-28 font-mono text-sm" value={d} onChange={(e) => setD(e.target.value)} />
        </label>
        <div className="grid grid-cols-2 gap-3">
          {[
            ["Path 1", p1, setP1],
            ["Path 2", p2, setP2],
          ].map(([label, v, set]) => (
            <label key={label as string} className="block">
              <span className="label">
                {label as string}{" "}
                <span className={adLength(v as string) > LIMITS.path ? "text-bad" : ""}>
                  ({adLength(v as string)}/{LIMITS.path})
                </span>
              </span>
              <input
                className="field font-mono"
                value={v as string}
                onChange={(e) => (set as (s: string) => void)(e.target.value)}
              />
            </label>
          ))}
        </div>
        <label className="block">
          <span className="label">Main keyword (to check coverage)</span>
          <input className="field" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
        </label>
      </Card>
      <div className="space-y-6">
        <div className="grid grid-cols-3 gap-3 text-sm">
          <Check ok={headlines.length >= 8} label={`${headlines.length} headlines`} hint="8+ recommended" />
          <Check ok={descriptions.length >= 3} label={`${descriptions.length} descriptions`} hint="3+ recommended" />
          <Check ok={!kw || kwCount >= 2} label={`${kwCount} with keyword`} hint="2–3 recommended" />
        </div>
        <RsaList title="Headlines" lines={headlines} limit={LIMITS.headline} max={15} />
        <RsaList title="Descriptions" lines={descriptions} limit={LIMITS.description} max={4} />
      </div>
    </div>
  );
}

function Check({ ok, label, hint }: { ok: boolean; label: string; hint: string }) {
  return (
    <div className={`rounded-xl border p-3 ${ok ? "border-good/40" : "border-warn/40"}`}>
      <p className={ok ? "text-good" : "text-warn"}>{ok ? "✓" : "!"} {label}</p>
      <p className="mt-0.5 text-xs text-muted">{hint}</p>
    </div>
  );
}
