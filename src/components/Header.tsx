import Link from "next/link";
import { site } from "@/content/site";

const nav = [
  { href: "/work", label: "Work" },
  { href: "/tools", label: "Free tools" },
  { href: "/about", label: "About" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line/70 bg-bg/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="font-display text-lg font-semibold tracking-tight">
          {site.name}
          <span className="text-cyan">.</span>
        </Link>
        <nav className="flex items-center gap-5 text-sm text-muted sm:gap-7">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="transition-colors hover:text-text">
              {n.label}
            </Link>
          ))}
          <a
            href={`mailto:${site.email}`}
            className="hidden rounded-full border border-line px-4 py-1.5 text-text transition-colors hover:border-violet sm:inline-block"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
