import type { Metadata } from "next";
import { tools } from "@/content/site";
import { PageHeader, ToolCard } from "@/components/ui";

export const metadata: Metadata = {
  title: "Free marketing tools",
  description: "Free PPC calculators, UTM builder, RSA checker and an AI ad copy generator.",
};

export default function ToolsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Free tools"
        title="Free tools for performance marketers."
        sub="No sign-up, no tracking. Calculators run entirely in your browser."
      />
      <section className="mx-auto grid max-w-6xl gap-4 px-5 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => (
          <ToolCard key={t.slug} t={t} />
        ))}
      </section>
    </>
  );
}
