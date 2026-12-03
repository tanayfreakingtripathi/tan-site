"use client";

import { useEffect, useState } from "react";
import { NumberField, fmt } from "@/components/NumberField";
import { Card, Stat } from "@/components/ui";

function todayISO() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

export function BudgetPacing() {
  const [budget, setBudget] = useState<number | "">(10000);
  const [spent, setSpent] = useState<number | "">(3200);
  const [date, setDate] = useState("2026-01-15");
  // Set today on the client only (avoids a build-time date).
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setDate(todayISO()), []);
  const [includesToday, setIncludesToday] = useState(false);

  const d = new Date(date + "T12:00:00");
  const daysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  const elapsed = Math.max(0, d.getDate() - (includesToday ? 0 : 1));
  const remaining = daysInMonth - elapsed;

  const b = Number(budget) || 0;
  const s = Number(spent) || 0;
  const expected = (b * elapsed) / daysInMonth;
  const pace = expected ? (s / expected) * 100 : NaN;
  const projected = elapsed ? (s / elapsed) * daysInMonth : NaN;
  const requiredDaily = remaining ? Math.max(0, b - s) / remaining : NaN;
  const currentDaily = elapsed ? s / elapsed : NaN;

  const tone = !Number.isFinite(pace) ? "" : pace > 110 ? "text-bad" : pace < 90 ? "text-warn" : "text-good";
  const verdict = !Number.isFinite(pace)
    ? "Enter spend to date"
    : pace > 110
      ? "Overspending: cut daily budgets"
      : pace < 90
        ? "Underspending: raise daily budgets"
        : "On pace";

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
      <Card className="space-y-4">
        <NumberField label="Monthly budget" value={budget} onChange={setBudget} suffix="€" />
        <NumberField label="Spent so far this month" value={spent} onChange={setSpent} suffix="€" />
        <label className="block">
          <span className="label">Date</span>
          <input type="date" className="field font-mono" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label className="flex items-center gap-2 text-sm text-muted">
          <input type="checkbox" checked={includesToday} onChange={(e) => setIncludesToday(e.target.checked)} />
          Spend figure already includes today
        </label>
      </Card>
      <div className="space-y-4">
        <Card>
          <p className="text-sm text-muted">Pace vs. linear spend</p>
          <p className={`mt-1 font-mono text-4xl font-semibold ${tone}`}>{fmt.pct(pace)}</p>
          <p className={`mt-1 text-sm ${tone}`}>{verdict}</p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface-2">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet to-cyan"
              style={{ width: `${Math.min(100, b ? (s / b) * 100 : 0)}%` }}
            />
          </div>
          <p className="mt-2 font-mono text-xs text-muted">
            {fmt.money(s)} of {fmt.money(b)} · day {elapsed} of {daysInMonth}
          </p>
        </Card>
        <div className="grid grid-cols-2 gap-3">
          <Stat label="Daily budget needed from now" value={fmt.money(requiredDaily)} />
          <Stat label="Current avg. daily spend" value={fmt.money(currentDaily)} />
          <Stat label="Expected spend by now" value={fmt.money(expected)} />
          <Stat label="Projected month-end" value={fmt.money(projected)} />
        </div>
        <p className="text-xs text-muted">
          Google Ads can spend up to 2× a campaign’s daily budget on a given day, but bills no more than
          30.4× the daily budget per month.
        </p>
      </div>
    </div>
  );
}
