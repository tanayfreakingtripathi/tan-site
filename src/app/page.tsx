import Link from "next/link";
import { site, stats, expertise, projects, tools, brands, audiences } from "@/content/site";
import { LeadForm } from "@/components/LeadForm";
import { Card, Eyebrow, ProjectCard, SectionTitle, ToolCard } from "@/components/ui";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="grid-bg absolute inset-0" />
        <div className="pointer-events-none absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-violet/20 blur-[120px]" />
        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-20 sm:pt-28">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div>
          <Eyebrow>{site.role} · {site.location}</Eyebrow>
          <h1 className="mt-5 max-w-4xl font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
            Senior marketing leadership, <span className="accent-text">without hiring a full-time CMO.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">{site.tagline}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/#contact" className="rounded-full bg-text px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90">
              Book an intro call
            </Link>
            <Link href="/work" className="rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-violet">
              See my work
            </Link>
          </div>
          </div>
          <div className="relative mx-auto w-56 sm:w-64 lg:w-72">
            <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-violet to-cyan opacity-60 blur-md" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/tanay.jpg"
              alt={site.fullName}
              width={400}
              height={400}
              className="relative aspect-square w-full rounded-[2rem] border border-line object-cover"
            />
          </div>
          </div>
          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="bg-bg/90 p-6">
                <p className="font-display text-3xl font-semibold">{s.value}</p>
                <p className="mt-1 text-sm text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Worked with */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-6">
          <p className="text-center font-mono text-xs uppercase tracking-[0.2em] text-muted">Brands I’ve worked with</p>
        </div>
        <div className="marquee group relative overflow-hidden pb-10">
          <div className="marquee-track flex w-max gap-14 pr-14 group-hover:[animation-play-state:paused]">
            {[...brands, ...brands].map((b, i) => (
              <span
                key={i}
                aria-hidden={i >= brands.length}
                className="whitespace-nowrap font-display text-xl font-semibold tracking-tight text-text/45 transition-colors hover:text-text sm:text-2xl"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Who I help */}
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <SectionTitle
          eyebrow="Who I help"
          title="For founders and leadership teams who need marketing to deliver."
          sub="You don’t need to know the jargon. You need someone who has done this before and can own it."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {audiences.map((a) => (
            <Card key={a.title}>
              <h3 className="font-display text-lg font-semibold">{a.title}</h3>
              <p className="mt-2 text-sm text-muted">{a.body}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Expertise */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <SectionTitle eyebrow="What I do" title="What I take off your plate." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((e, i) => (
            <Card key={e.title}>
              <p className="font-mono text-xs text-muted">0{i + 1}</p>
              <h3 className="mt-3 font-display text-lg font-semibold">{e.title}</h3>
              <p className="mt-2 text-sm text-muted">{e.body}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Work */}
      <section className="border-y border-line bg-surface/40">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle eyebrow="Selected work" title="Teams I’ve led, brands I’ve built, results I’ve delivered." />
            <Link href="/work" className="mb-10 text-sm text-cyan hover:underline">All projects →</Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {projects.slice(0, 6).map((p) => (
              <ProjectCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle
            eyebrow="Free tools"
            title="Tools I use every week. Free, no sign-up."
            sub="Small things I built for my own work. Free to use, no sign-up."
          />
          <Link href="/tools" className="mb-10 text-sm text-cyan hover:underline">All tools →</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <ToolCard key={t.slug} t={t} />
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-5 pb-24">
        <Card className="relative overflow-hidden p-8 sm:p-12">
          <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-cyan/15 blur-[100px]" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Need a marketing leader?
              </h2>
              <p className="mt-3 text-muted">
                Whether you need a fractional CMO, a growth audit or help setting up your marketing team, tell
                me where you are and I’ll get back to you within two working days.
              </p>
              <a href={site.linkedin} className="mt-6 inline-block text-sm text-cyan hover:underline">
                Or connect on LinkedIn →
              </a>
            </div>
            <LeadForm />
          </div>
        </Card>
      </section>
    </>
  );
}
