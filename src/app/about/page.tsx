import type { Metadata } from "next";
import { experience, site } from "@/content/site";
import { Card, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Engineer by training, CMO by trade."
        sub={`I’m ${site.fullName}, a fractional CMO and growth leader based in ${site.location}.`}
      />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-5 text-[17px] leading-relaxed text-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/tanay.jpg"
            alt={site.fullName}
            width={400}
            height={400}
            className="mb-8 h-40 w-40 rounded-3xl border border-line object-cover"
          />
          <p>
            I studied mechanical engineering at NIT Calicut and started my career writing code at
            Accenture in Mumbai, on Siebel CRM and Ab Initio data pipelines. After a business degree
            at ESCP in Paris, I moved to Berlin and into marketing at Rocket Internet.
          </p>
          <p>
            Since then I’ve led marketing at fast-growing companies. As Head of Marketing at Lingoda I
            built an 8-person team. At Grover I ran global campaigns including €1M a year of TV,
            and proved its effect with brand-uplift studies and my own TV-to-digital model. As
            Director of Growth at Advocado I led performance, SEO, content and CRM, restructured the
            whole website for search and grew the business 25% year on year. In between I co-founded
            my own brand, Nuglow.
          </p>
          <p>
            Today I work as a fractional CMO through Linkjuiced, helping scale-ups like Global Sports
            Group and Jurafuchs set strategy, build teams and grow. I’m strongest with numbers, but my
            job is the whole picture: brand, people, channels and measurement. In my spare time I build agentic AI tools for competitor research, ad
            copy, content and video. Some of them are on this site for you to use for free.
          </p>
          <p>
            I work in English and German (C1). Away from the screen: badminton, chess and a stack of
            non-fiction. I also make videos about applied AI on YouTube as @myscura.
          </p>
        </div>
        <Card>
          <h2 className="font-display text-lg font-semibold">Experience</h2>
          <ol className="mt-5 space-y-6">
            {experience.map((x) => (
              <li key={x.org} className="relative border-l border-line pl-5">
                <span className="absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full bg-violet" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <p className="font-medium">{x.role}</p>
                  <p className="font-mono text-xs text-muted">{x.period}</p>
                </div>
                <p className="text-sm text-cyan">{x.org}</p>
                {x.highlights && (
                  <ul className="mt-2 space-y-1 text-sm text-muted">
                    {x.highlights.map((h) => (
                      <li key={h}>· {h}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </Card>
      </section>
    </>
  );
}
