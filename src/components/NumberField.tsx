"use client";

export function NumberField({
  label,
  value,
  onChange,
  suffix,
  step = "any",
}: {
  label: string;
  value: number | "";
  onChange: (v: number | "") => void;
  suffix?: string;
  step?: string;
}) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <div className="relative">
        <input
          type="number"
          inputMode="decimal"
          step={step}
          className="field pr-10 font-mono"
          value={value}
          onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted">
            {suffix}
          </span>
        )}
      </div>
    </label>
  );
}

export const fmt = {
  money: (n: number, cur = "€") =>
    Number.isFinite(n) ? `${cur}${n.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 2 })}` : "–",
  x: (n: number) => (Number.isFinite(n) ? `${n.toFixed(2)}×` : "–"),
  pct: (n: number) => (Number.isFinite(n) ? `${n.toFixed(1)}%` : "–"),
};
