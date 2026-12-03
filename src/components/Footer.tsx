import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {site.year} {site.name} · {site.location}
        </p>
        <div className="flex gap-6">
          <a href={site.linkedin} className="hover:text-text">LinkedIn</a>
          <a href={site.github} className="hover:text-text">GitHub</a>
          <a href={`mailto:${site.email}`} className="hover:text-text">Email</a>
          <a href="/impressum" className="hover:text-text">Impressum</a>
        </div>
      </div>
    </footer>
  );
}
