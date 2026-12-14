import type { ReactNode } from "react";
import { experience, features, profile, skills, TOP_COUNT, type Feature } from "@/content/site";
import { PaginationDemo } from "@/components/PaginationDemo";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { PrivateNetworkingE2EDiagram } from "@/components/PrivateNetworkingE2EDiagram";

const visuals: Record<string, ReactNode> = {
  "statement-pagination": <PaginationDemo />,
  "networking-e2e": <PrivateNetworkingE2EDiagram />,
};

function Section({ id, kicker, title, children }: { id: string; kicker: string; title?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 py-10">
      <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">{kicker}</p>
      {title ? <h2 className="mb-10 text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2> : <div className="mb-6" />}
      {children}
    </section>
  );
}

function FeatureCard({ f, bare = false }: { f: Feature; bare?: boolean }) {
  return (
    <article id={f.id} className={`flex scroll-mt-24 flex-col ${bare ? "" : "rounded-2xl border border-line bg-panel p-6"}`}>
      <div className="mb-3 flex items-start justify-between gap-3">
        <h4 className="text-lg font-semibold tracking-tight">{f.title}</h4>
        {f.metric && (
          <span className="shrink-0 rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">{f.metric}</span>
        )}
      </div>
      <p className="mb-4 text-sm leading-relaxed text-fg/80">{f.summary}</p>
      {f.points.length > 0 && (
        <ul className="mb-4 space-y-2">
          {f.points.map((p) => (
            <li key={p} className="flex gap-3 text-sm leading-relaxed text-fg/80">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {p}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-auto space-y-3 pt-2">
        <div className="flex flex-wrap gap-1.5">
          {f.tags.map((t) => (
            <span key={t} className="rounded-full border border-line px-2 py-0.5 text-[11px] text-muted">
              {t}
            </span>
          ))}
        </div>
        {f.links.length > 0 && (
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {f.links.map((l) => (
              <a key={l.href + l.label} href={l.href} target="_blank" rel="noreferrer" className="text-sm text-accent-2 underline-offset-4 hover:underline">
                {l.label} ↗
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

function FeatureRow({ f }: { f: Feature }) {
  return (
    <li id={f.id} className="grid scroll-mt-24 gap-3 border-t border-line py-6 md:grid-cols-[1fr_2fr]">
      <div>
        <h4 className="font-semibold tracking-tight">{f.title}</h4>
        {f.metric && <div className="mt-1 font-mono text-xs text-accent">{f.metric}</div>}
      </div>
      <div>
        <p className="text-sm leading-relaxed text-fg/80">{f.summary}</p>
        {f.points.length > 0 && (
          <ul className="mt-2 space-y-1">
            {f.points.map((p) => (
              <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-fg/75">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {p}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          <div className="flex flex-wrap gap-1.5">
            {f.tags.map((t) => (
              <span key={t} className="rounded-full border border-line px-2 py-0.5 text-[11px] text-muted">
                {t}
              </span>
            ))}
          </div>
          {f.links.map((l) => (
            <a key={l.href + l.label} href={l.href} target="_blank" rel="noreferrer" className="text-sm text-accent-2 underline-offset-4 hover:underline">
              {l.label} ↗
            </a>
          ))}
        </div>
      </div>
    </li>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-line/60 bg-bg/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3 text-sm">
          <a href="#top" className="font-semibold tracking-tight">
            {profile.name}
          </a>
          <div className="hidden gap-6 text-muted sm:flex">
            {[
              ["Work", "#work"],
              ["Skills", "#skills"],
              ["Experience", "#experience"],
              ["Contact", "#contact"],
            ].map(([l, h]) => (
              <a key={h} href={h} className="hover:text-fg">
                {l}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main id="top" className="relative">
        <div className="grid-bg pointer-events-none absolute inset-x-0 top-0 h-[640px]" />
        <div className="relative mx-auto max-w-6xl px-6 pb-12">
          {/* Hero */}
          <section className="max-w-3xl pb-16 pt-20 md:pt-28">
            <div className="fade-up">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-xs text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {profile.role} · {profile.location}
              </p>
              <h1 className="mb-6 text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl">
                Building <span className="text-accent">fast, reliable</span> products, end to end.
              </h1>
              
              <div className="flex flex-wrap gap-3">
                <a href="#work" className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg">
                  See the work
                </a>
                <a href={profile.links.github} target="_blank" rel="noreferrer" className="rounded-lg border border-line px-4 py-2 text-sm hover:border-fg/40">
                  GitHub
                </a>
                <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="rounded-lg border border-line px-4 py-2 text-sm hover:border-fg/40">
                  LinkedIn
                </a>
              </div>
            </div>
          </section>

          <Section id="work" kicker="Work">
            <div className="space-y-10">
              {features.slice(0, TOP_COUNT).map((f, i) => (
                <div
                  key={f.id}
                  className={`grid overflow-hidden rounded-2xl border border-line bg-panel ${visuals[f.id] ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]" : ""}`}
                >
                  <div className="p-6">
                    <div className="mb-2 font-mono text-xs text-muted">0{i + 1}</div>
                    <FeatureCard f={f} bare />
                  </div>
                  {/* The visual sits inside the same card: strip its own frame. */}
                  {visuals[f.id] && (
                    <div className="border-t border-line bg-bg/40 p-5 lg:border-l lg:border-t-0 [&>div]:rounded-none [&>div]:border-0 [&>div]:bg-transparent [&>div]:p-0">
                      {visuals[f.id]}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <h3 className="mb-2 mt-16 text-sm font-medium uppercase tracking-wider text-muted">More of my work</h3>
            <ul className="border-b border-line">
              {features.slice(TOP_COUNT).map((f) => (
                <FeatureRow key={f.id} f={f} />
              ))}
            </ul>
          </Section>

          <Section id="skills" kicker="Skills">
            <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {Object.entries(skills).map(([group, items]) => (
                <div key={group} className="flex gap-3 text-sm">
                  <dt className="w-28 shrink-0 text-muted">{group}</dt>
                  <dd className="text-fg/85">{items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="experience" kicker="Experience">
            <ol className="relative max-w-3xl space-y-8 border-l border-line pl-6">
              {experience.map((e) => (
                <li key={e.title + e.org} className="relative">
                  <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border border-accent bg-bg" />
                  <h3 className="font-semibold">
                    {e.title} <span className="font-normal text-muted">· {e.org}</span>
                  </h3>
                  {e.points.map((p) => (
                    <p key={p} className="mt-1 text-sm text-fg/75">
                      {p}
                    </p>
                  ))}
                </li>
              ))}
            </ol>
          </Section>

          <section id="contact" className="rounded-2xl border border-line bg-panel p-10 text-center">
            <h2 className="mb-3 text-3xl font-semibold tracking-tight">Let&apos;s talk.</h2>
            <p className="mx-auto mb-6 max-w-lg text-muted">Open to conversations about full-stack product engineering and developer platforms.</p>
            <div className="flex flex-wrap justify-center gap-3">
              {profile.links.email && <CopyEmailButton email={profile.links.email} />}
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="rounded-lg border border-line px-4 py-2 text-sm">
                LinkedIn
              </a>
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="rounded-lg border border-line px-4 py-2 text-sm">
                GitHub
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
