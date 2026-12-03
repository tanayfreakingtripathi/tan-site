import type { Metadata } from "next";
import { experience, site } from "@/content/site";
import { Card, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Engineer by training, marketer by trade."
        sub={`I'm ${site.name}, a growth and performance marketer based in ${site.location}.`}
      />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-5 text-[17px] leading-relaxed text-muted">
          <p>
            I started out writing code at Accenture in Mumbai, working on Siebel CRM and Ab Initio data
            pipelines. That habit of building things never left, even after I moved into marketing.
          </p>
          <p>
            Over the last decade I’ve run performance marketing for subscription and e-commerce
            businesses in Berlin, including Grover, Lingoda and companies in the Rocket Internet
            ecosystem. My focus is Google Ads, Meta Ads and the measurement underneath them.
          </p>
          <p>
            These days I spend my spare time building agentic AI tools: competitor research, ad copy,
            content and video pipelines running on my own server. Some of them are on this site for you
            to use for free.
          </p>
          <p>I work in English and German (C1).</p>
        </div>
        <Card>
          <h2 className="font-display text-lg font-semibold">Experience</h2>
          <ol className="mt-5 space-y-5">
            {experience.map((x) => (
              <li key={x.org} className="relative border-l border-line pl-5">
                <span className="absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full bg-violet" />
                <p className="font-medium">{x.org}</p>
                <p className="text-sm text-muted">{x.role}</p>
                {x.period && <p className="mt-0.5 font-mono text-xs text-muted">{x.period}</p>}
              </li>
            ))}
          </ol>
        </Card>
      </section>
    </>
  );
}
