"use client";

import { adLength, findDuplicates } from "@/lib/rsa";

export function RsaList({ title, lines, limit, max }: { title: string; lines: string[]; limit: number; max: number }) {
  const dups = findDuplicates(lines);
  const filled = lines.filter((l) => l.trim()).length;
  const over = lines.filter((l) => adLength(l) > limit).length;
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <h3 className="font-display font-semibold">{title}</h3>
        <p className="font-mono text-xs text-muted">
          <span className={filled > max ? "text-bad" : filled === max ? "text-good" : ""}>{filled}</span>/{max}
          {over > 0 && <span className="ml-2 text-bad">{over} too long</span>}
          {dups.size > 0 && <span className="ml-2 text-warn">{dups.size} duplicate</span>}
        </p>
      </div>
      <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line">
        {lines.map((l, i) => {
          const n = adLength(l);
          const pct = Math.min(100, (n / limit) * 100);
          const bad = n > limit;
          return (
            <li key={i} className="relative flex items-center justify-between gap-4 bg-bg px-4 py-2.5 text-sm">
              <span
                className={`absolute inset-y-0 left-0 ${bad ? "bg-bad/10" : "bg-violet/[0.06]"}`}
                style={{ width: `${pct}%` }}
              />
              <span className="relative">
                {l || <span className="text-muted">(empty)</span>}
                {dups.has(i) && <span className="ml-2 text-xs text-warn">duplicate</span>}
              </span>
              <span className={`relative shrink-0 font-mono text-xs ${bad ? "text-bad" : "text-muted"}`}>
                {n}/{limit}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
