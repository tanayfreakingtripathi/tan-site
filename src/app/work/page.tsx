import type { Metadata } from "next";
import { projects } from "@/content/site";
import { PageHeader, ProjectCard } from "@/components/ui";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="Accounts I've built and tools I've shipped."
        sub="A mix of client Google Ads work, my own products, and the automations that run behind them."
      />
      <section className="mx-auto grid max-w-6xl gap-4 px-5 py-16 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </section>
    </>
  );
}
