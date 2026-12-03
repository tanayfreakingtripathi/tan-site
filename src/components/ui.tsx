import Link from "next/link";
import type { Project, Tool } from "@/content/site";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">{children}</p>
  );
}

export function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-muted">{sub}</p>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="grid-bg absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-16 sm:pt-20">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          {title}
        </h1>
        {sub && <p className="mt-4 max-w-2xl text-lg text-muted">{sub}</p>}
      </div>
    </section>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-line bg-surface p-6 ${className}`}>{children}</div>
  );
}

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] text-muted">
      {children}
    </span>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs text-violet">{p.kind}</span>
        {p.link && (
          <a href={p.link.href} target="_blank" rel="noreferrer" className="text-xs text-cyan hover:underline">
            {p.link.label} ↗
          </a>
        )}
      </div>
      <h3 className="mt-3 font-display text-xl font-semibold leading-snug">{p.title}</h3>
      <p className="mt-2 text-sm text-muted">{p.summary}</p>
      <ul className="mt-4 space-y-1.5 text-sm">
        {p.points.map((pt) => (
          <li key={pt} className="flex gap-2">
            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-cyan" />
            <span>{pt}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
        {p.stack.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </div>
    </Card>
  );
}

export function ToolCard({ t }: { t: Tool }) {
  const inner = (
    <>
      <div className="flex items-center justify-between">
        <Chip>{t.tag}</Chip>
        <span className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-cyan">
          {t.external ? "↗" : "→"}
        </span>
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold">{t.title}</h3>
      <p className="mt-1.5 text-sm text-muted">{t.blurb}</p>
    </>
  );
  const cls =
    "group block rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-violet/60";
  return t.external ? (
    <a href={t.href} target="_blank" rel="noreferrer" className={cls}>{inner}</a>
  ) : (
    <Link href={t.href} className={cls}>{inner}</Link>
  );
}

export function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-bg p-4">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 font-mono text-2xl font-semibold tabular-nums">{value}</p>
    </div>
  );
}
