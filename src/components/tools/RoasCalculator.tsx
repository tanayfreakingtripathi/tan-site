"use client";

import { useState } from "react";
import { NumberField, fmt } from "@/components/NumberField";
import { Card, Stat } from "@/components/ui";

export function RoasCalculator() {
  const [spend, setSpend] = useState<number | "">(5000);
  const [revenue, setRevenue] = useState<number | "">(18000);
  const [conversions, setConversions] = useState<number | "">(240);
  const [margin, setMargin] = useState<number | "">(35);

  const s = Number(spend) || 0;
  const r = Number(revenue) || 0;
  const c = Number(conversions) || 0;
  const m = (Number(margin) || 0) / 100;

  const roas = s ? r / s : NaN;
  const cpa = c ? s / c : NaN;
  const aov = c ? r / c : NaN;
  const breakEvenRoas = m ? 1 / m : NaN;
  const maxCpa = aov * m;
  const profit = r * m - s;
  const poas = s ? (r * m) / s : NaN;

  const status = !Number.isFinite(roas) || !Number.isFinite(breakEvenRoas)
    ? null
    : roas >= breakEvenRoas * 1.2
      ? { label: "Profitable, with headroom to scale", cls: "text-good border-good/40" }
      : roas >= breakEvenRoas
        ? { label: "Just above break-even, scale carefully", cls: "text-warn border-warn/40" }
        : { label: "Below break-even on first purchase", cls: "text-bad border-bad/40" };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
      <Card className="space-y-4">
        <NumberField label="Ad spend" value={spend} onChange={setSpend} suffix="€" />
        <NumberField label="Revenue from ads" value={revenue} onChange={setRevenue} suffix="€" />
        <NumberField label="Conversions (orders)" value={conversions} onChange={setConversions} step="1" />
        <NumberField label="Gross margin" value={margin} onChange={setMargin} suffix="%" />
        <p className="text-xs text-muted">
          Gross margin = revenue minus cost of goods, shipping and payment fees, as a share of revenue.
        </p>
      </Card>
      <div className="space-y-4">
        {status && (
          <div className={`rounded-xl border px-4 py-3 text-sm ${status.cls}`}>{status.label}</div>
        )}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Stat label="ROAS" value={fmt.x(roas)} />
          <Stat label="Break-even ROAS" value={fmt.x(breakEvenRoas)} />
          <Stat label="POAS" value={fmt.x(poas)} />
          <Stat label="CPA" value={fmt.money(cpa)} />
          <Stat label="Max CPA" value={fmt.money(maxCpa)} />
          <Stat label="AOV" value={fmt.money(aov)} />
        </div>
        <Card>
          <p className="text-sm text-muted">Gross profit after ad spend</p>
          <p className={`mt-1 font-mono text-3xl font-semibold ${profit >= 0 ? "text-good" : "text-bad"}`}>
            {fmt.money(profit)}
          </p>
          <p className="mt-3 text-xs text-muted">
            This is first-purchase profit only. If customers come back, your real break-even ROAS is lower:
            divide by your expected repeat-purchase multiple.
          </p>
        </Card>
      </div>
    </div>
  );
}
