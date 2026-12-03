import Link from "next/link";
import { Eyebrow } from "./ui";

export function ToolShell({
  tag,
  title,
  intro,
  children,
}: {
  tag: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <Link href="/tools" className="text-sm text-muted hover:text-text">← All tools</Link>
      <div className="mt-6 mb-10 max-w-2xl">
        <Eyebrow>{tag}</Eyebrow>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-3 text-muted">{intro}</p>
      </div>
      {children}
    </div>
  );
}
