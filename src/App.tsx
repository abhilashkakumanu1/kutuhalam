import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RegisterForm } from "@/components/RegisterForm";
import { useDrawOnView } from "@/lib/useDrawOnView";
import { Bulb, Book, Coin, Flask, Gear, Globe, Pi, Sprout, Squiggle, iconFor, trackIcon } from "@/components/Doodles";
import { cn } from "@/lib/utils";
import {
  WHATSAPP_NUMBER,
  contact,
  CHANGELOG_URL,
  docUrl,
  documents,
  latestRelease,
  releases,
  REPO_URL,
  openCurriculum,
  demoDay,
  faq,
  format,
  keyFacts,
  projects,
  rituals,
  site,
  tracks,
  weekFormat,
  weeks,
  why,
  type Track,
} from "@/content";

const navLinks = [
  { href: "#tracks", label: "Tracks" },
  { href: "#week", label: "A week" },
  { href: "#outline", label: "12 weeks" },
  { href: "#fee", label: "Fee" },
  { href: "#curriculum", label: "Curriculum" },
  { href: "#faq", label: "FAQ" },
];

const colorBg: Record<Track["color"], string> = {
  turmeric: "bg-turmeric",
  chilli: "bg-chilli text-white",
  leaf: "bg-leaf text-white",
  peacock: "bg-peacock text-white",
  indigo: "bg-indigo text-white",
  sky: "bg-sky",
};
const colorSoft: Record<Track["color"], string> = {
  turmeric: "bg-[#fff1c7]",
  chilli: "bg-[#fde0d6]",
  leaf: "bg-[#dcf1e2]",
  peacock: "bg-[#d5eef0]",
  indigo: "bg-[#e5e2fb]",
  sky: "bg-[#e6f4fa]",
};

function CTA({ className, children = "Register interest" }: { className?: string; children?: React.ReactNode }) {
  return (
    <a
      href="#register"
      className={cn(
        "sticker press inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-chilli px-6 font-heading text-lg font-bold text-white",
        className,
      )}
    >
      {children}
      <span aria-hidden>→</span>
    </a>
  );
}

function SectionHead({ kicker, title, sub, id }: { kicker: string; title: React.ReactNode; sub?: string; id?: string }) {
  return (
    <header className="draw-on-view mb-8 max-w-2xl md:mb-12">
      <p className="mb-2 font-heading text-sm font-bold tracking-widest text-chilli uppercase">{kicker}</p>
      <h2 id={id} className="text-3xl font-extrabold md:text-5xl">
        {title}
      </h2>
      <Squiggle className="squiggle mt-3 h-3 w-28 text-turmeric" />
      {sub && <p className="mt-4 text-lg text-muted-foreground">{sub}</p>}
    </header>
  );
}

function Section({ id, className, children, labelledBy }: { id: string; className?: string; children: React.ReactNode; labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("px-5 py-16 md:py-24", className)}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

// Mobile menu: page order, plus sections that don't fit in the desktop bar.
const mobileLinks = [
  ...navLinks.slice(0, 4),
  { href: "#demo-day", label: "Demo day" },
  ...navLinks.slice(4),
  { href: "#contact", label: "Contact" },
];

function Nav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <nav aria-label="Main" className="sticky top-0 z-40 border-b-2 border-ink bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#top" className="flex min-h-11 items-center gap-2 font-heading text-xl font-extrabold">
          <Bulb className="size-8" />
          {site.name}
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="inline-flex min-h-11 items-center rounded-full px-3 font-semibold hover:bg-accent">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href="#register"
            className="sticker-sm press inline-flex min-h-11 items-center rounded-full bg-turmeric px-4 font-heading font-bold"
          >
            Register<span className="hidden sm:inline">&nbsp;interest</span>
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border-2 border-ink bg-white md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <ul id="mobile-menu" className="grid grid-cols-2 gap-2 border-t-2 border-ink bg-paper px-5 py-4 md:hidden">
          {mobileLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-xl border-2 border-ink bg-white px-4 font-heading font-bold active:bg-accent"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="dotgrid relative overflow-hidden px-5 pt-10 pb-16 md:pt-20 md:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.15fr_1fr]">
        <div>
          <Badge className="sticker-sm mb-5 h-auto rounded-full bg-leaf px-3 py-1 text-sm text-white">
            Vijayawada · In person · Class 8–10
          </Badge>
          <h1 className="text-6xl font-extrabold md:text-8xl">{site.name}</h1>
          <p className="mt-3 flex flex-wrap items-baseline gap-x-3 text-xl md:text-2xl">
            <span lang="te" className="telugu text-3xl text-chilli md:text-4xl">
              {site.telugu}
            </span>
            <span className="text-muted-foreground">
              Telugu for <em className="font-bold text-ink not-italic">“{site.meaning}”</em>
            </span>
          </p>
          <p className="draw-on-view mt-6 font-heading text-2xl font-bold md:text-4xl">
            <span className="scribble">{site.tagline}</span>
          </p>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">{site.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <CTA />
            <a href="#tracks" className="inline-flex min-h-12 items-center px-2 font-bold underline decoration-2 underline-offset-4">
              See what they'll learn
            </a>
          </div>
        </div>

        <HeroArt />
      </div>

      <dl className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {keyFacts.map((f, i) => (
          <div
            key={f.label}
            className={cn("sticker-sm rounded-2xl bg-white p-4", i === keyFacts.length - 1 && "col-span-2 sm:col-span-1")}
          >
            <dt className="text-xs font-bold tracking-widest text-muted-foreground uppercase">{f.label}</dt>
            <dd className="mt-1 font-heading text-xl leading-tight font-extrabold">{f.value}</dd>
            <dd className="text-sm text-muted-foreground">{f.note}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function HeroArt() {
  const items = [
    { C: Coin, cls: "left-[8%] top-[6%] size-24 md:size-28 -rotate-6", label: "Money" },
    { C: Gear, cls: "right-[6%] top-[2%] size-20 md:size-24 animate-wobble", label: "Engineering" },
    { C: Flask, cls: "left-[2%] bottom-[18%] size-20 md:size-24 rotate-6", label: "Science" },
    { C: Pi, cls: "right-[38%] top-[3%] size-14 md:size-16 -rotate-12", label: "Math" },
    { C: Globe, cls: "right-[2%] bottom-[14%] size-24 md:size-28", label: "Geography" },
    { C: Sprout, cls: "left-[34%] bottom-[2%] size-24 md:size-28", label: "Farming" },
  ];
  return (
    <div aria-hidden className="relative mx-auto aspect-square w-full max-w-md">
      <div className="sticker absolute inset-[14%] rotate-3 rounded-[2.5rem] bg-turmeric" />
      <div className="absolute inset-[22%] flex -rotate-2 items-center justify-center rounded-[2rem] border-[2.5px] border-ink bg-white p-4 text-center">
        <p className="font-heading text-xl leading-snug font-extrabold md:text-2xl">
          8 fields.
          <br />
          One <span className="text-chilli">curious</span> mind.
        </p>
      </div>
      {items.map(({ C, cls, label }) => (
        <C key={label} className={cn("absolute drop-shadow-[3px_3px_0_#1f1a2e]", cls)} />
      ))}
    </div>
  );
}

function Why() {
  return (
    <Section id="why" labelledBy="why-h">
      <SectionHead id="why-h" kicker="Why Kutuhalam" title={why.heading} sub={why.body} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {why.points.map((p, i) => (
          <Card key={p.title} className={cn("sticker gap-2 rounded-2xl py-5 ring-0", ["bg-[#fff1c7]", "bg-[#dcf1e2]", "bg-[#fde0d6]", "bg-[#e5e2fb]"][i])}>
            <CardHeader className="px-5">
              <CardTitle className="font-heading text-xl font-extrabold">{p.title}</CardTitle>
            </CardHeader>
            <CardContent className="px-5 text-base text-ink/80">{p.text}</CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function TrackPanel({ t }: { t: Track }) {
  const Icon = trackIcon[t.id];
  return (
    <div className={cn("sticker rounded-3xl p-5 md:p-8", colorSoft[t.color])}>
      <div className="flex flex-col gap-6 md:flex-row md:items-start">
        <div className="md:w-2/5">
          <div className="flex items-center gap-3">
            <Icon className="size-14 shrink-0" />
            <div>
              <h3 className="text-3xl font-extrabold">{t.name}</h3>
              <p className="font-semibold text-muted-foreground">{t.sessions}</p>
            </div>
          </div>
          <div className="sticker-sm mt-5 rounded-2xl bg-white p-4">
            <p className="text-xs font-bold tracking-widest text-chilli uppercase">Thinking tool</p>
            <p className="mt-1 font-heading text-2xl font-extrabold">{t.model}</p>
            <p className="mt-2 text-base text-ink/80">{t.modelExplain}</p>
          </div>
          {t.notes?.map((n) => (
            <p key={n} className="mt-4 flex gap-2 text-base">
              <span aria-hidden>🌱</span>
              {n}
            </p>
          ))}
        </div>
        <ol className="grid flex-1 gap-3">
          {t.modules.map((m, i) => (
            <li key={m.title} className="flex gap-3 rounded-2xl border-2 border-ink bg-white p-4">
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-ink font-heading font-extrabold",
                  colorBg[t.color],
                )}
              >
                {i + 1}
              </span>
              <div>
                <p className="leading-snug font-bold">{m.title}</p>
                {m.activity && (
                  <p className="mt-1 text-base text-muted-foreground">
                    <span className="font-semibold text-ink">Do: </span>
                    {m.activity}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function Tracks() {
  return (
    <Section id="tracks" labelledBy="tracks-h" className="bg-white">
      <SectionHead
        id="tracks-h"
        kicker="Curriculum"
        title={
          <>
            Six tracks, each with a <span className="scribble">thinking tool</span>
          </>
        }
        sub="22 track sessions, a rehearsal and demo day. Finance is the pivot: its ideas show up in every other track."
      />
      <Tabs defaultValue="finance" className="gap-6">
        <div className="-mx-5 overflow-x-auto px-5 pt-2 pb-3 [scrollbar-width:thin]">
          <TabsList className="h-auto w-max gap-2 bg-transparent p-0">
            {tracks.map((t) => {
              const Icon = trackIcon[t.id];
              return (
                <TabsTrigger
                  key={t.id}
                  value={t.id}
                  className="sticker-sm h-auto min-h-12 flex-none gap-2 rounded-full bg-paper px-4 py-2 font-heading text-base font-bold text-ink hover:text-ink data-[state=active]:bg-ink data-[state=active]:text-white data-[state=active]:shadow-[3px_3px_0_var(--turmeric)]"
                >
                  <Icon className="size-6" />
                  {t.name}
                  {t.featured && (
                    <span className="rounded-full bg-turmeric px-2 py-0.5 text-xs text-ink">Featured</span>
                  )}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </div>
        {tracks.map((t) => (
          <TabsContent key={t.id} value={t.id} className="text-base">
            <TrackPanel t={t} />
          </TabsContent>
        ))}
      </Tabs>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" labelledBy="projects-h">
      <SectionHead
        id="projects-h"
        kicker="What they take home"
        title="Eight real projects"
        sub="Some built in teams, some on their own. All shown to someone."
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((p) => {
          const Icon = iconFor[p.icon];
          return (
            <li key={p.name} className="sticker flex flex-col rounded-2xl bg-white p-5">
              <Icon className="size-12" />
              <h3 className="mt-3 text-xl font-extrabold">{p.name}</h3>
              <div className="mt-auto flex flex-wrap gap-2 pt-4 text-sm">
                <span className={cn("rounded-full border-2 border-ink px-2.5 py-0.5 font-bold", p.who === "Team" ? "bg-sky" : "bg-[#fff1c7]")}>
                  {p.who}
                </span>
                <span className="rounded-full border-2 border-dashed border-ink/50 px-2.5 py-0.5">Shown at: {p.shown}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

function DayCard({ d, accent }: { d: (typeof weekFormat)["wednesday"]; accent: string }) {
  const total = d.blocks.reduce((s, b) => s + b.mins, 0);
  return (
    <article className="sticker rounded-3xl bg-white p-5 md:p-7">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-3xl font-extrabold">{d.day}</h3>
        <span className={cn("rounded-full border-2 border-ink px-3 py-1 font-heading font-bold", accent)}>{d.length}</span>
      </div>
      {/* timeline bar */}
      <div className="mt-5 flex h-10 overflow-hidden rounded-xl border-2 border-ink" aria-hidden>
        {d.blocks.map((b, i) => (
          <div
            key={b.label}
            style={{ flexGrow: b.mins }}
            className={cn(
              "flex items-center justify-center text-xs font-bold",
              i > 0 && "border-l-2 border-ink",
              ["bg-turmeric", "bg-peacock text-white", "bg-chilli text-white"][i],
            )}
          >
            {b.mins}′
          </div>
        ))}
      </div>
      <ul className="mt-5 grid gap-3">
        {d.blocks.map((b) => (
          <li key={b.label} className="flex gap-3">
            <span className="w-16 shrink-0 font-heading text-lg font-extrabold">{b.mins} min</span>
            <span>
              <span className="font-bold">{b.label}</span>
              <span className="block text-muted-foreground">{b.detail}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="sr-only">Total {total} minutes.</p>
    </article>
  );
}

function Week() {
  return (
    <Section id="week" labelledBy="week-h" className="bg-sky/50">
      <SectionHead id="week-h" kicker="Rhythm" title="How a week runs" sub="Two sessions a week. Short enough to sit next to school, regular enough to build habits." />
      <div className="grid gap-6 md:grid-cols-2">
        <DayCard d={weekFormat.wednesday} accent="bg-turmeric" />
        <DayCard d={weekFormat.saturday} accent="bg-chilli text-white" />
      </div>
    </Section>
  );
}

function Outline() {
  return (
    <Section id="outline" labelledBy="outline-h">
      <SectionHead id="outline-h" kicker="The plan" title="12 weeks at a glance" sub="Track sessions only. Saturday rituals run alongside every week." />
      <ol className="grid gap-3 md:grid-cols-2">
        {weeks.map((w) => (
          <li
            key={w.week}
            className={cn("sticker-sm grid grid-cols-[3.5rem_1fr] overflow-hidden rounded-2xl bg-white", w.week === 12 && "md:col-span-2 bg-[#fff1c7]")}
          >
            <div className="flex flex-col items-center justify-center border-r-2 border-ink bg-ink py-3 text-white">
              <span className="text-[0.65rem] font-bold tracking-widest uppercase opacity-80">Week</span>
              <span className="font-heading text-2xl font-extrabold">{w.week}</span>
            </div>
            <dl className="grid gap-2 p-3 text-base sm:grid-cols-2 sm:gap-4">
              <div>
                <dt className="text-xs font-bold tracking-widest text-peacock uppercase">Wed</dt>
                <dd className="leading-snug font-semibold">{w.wed}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-widest text-chilli uppercase">Sat</dt>
                <dd className="leading-snug font-semibold">{w.sat}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Rituals() {
  return (
    <Section id="rituals" labelledBy="rituals-h" className="bg-ink text-white">
      <header className="draw-on-view mb-10 max-w-2xl">
        <p className="mb-2 font-heading text-sm font-bold tracking-widest text-turmeric uppercase">Every Saturday</p>
        <h2 id="rituals-h" className="text-3xl font-extrabold md:text-5xl">
          Weekly rituals
        </h2>
        <Squiggle className="squiggle mt-3 h-3 w-28 text-turmeric" />
        <p className="mt-4 text-lg text-white/80">{rituals.intro}</p>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2">
        {rituals.items.map((r) => {
          const Icon = iconFor[r.icon as keyof typeof iconFor];
          return (
            <li key={r.name} className="flex gap-4 rounded-2xl border-2 border-white/80 bg-white/5 p-5 shadow-[5px_5px_0_var(--turmeric)]">
              <Icon className="size-14 shrink-0 rounded-xl bg-paper p-1.5" />
              <div>
                <h3 className="text-2xl font-extrabold">{r.name}</h3>
                <p className="font-semibold text-turmeric">{r.freq}</p>
                <p className="mt-2 text-white/85">{r.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

function Fee() {
  return (
    <Section id="fee" labelledBy="fee-h">
      <SectionHead id="fee-h" kicker="Format & fee" title="Simple and transparent" />
      <div className="grid gap-6 md:grid-cols-[1fr_1.2fr]">
        <div className="sticker rotate-[-1deg] rounded-3xl bg-turmeric p-6 md:p-8">
          <p className="font-bold tracking-widest uppercase">Full program</p>
          <p className="mt-2 font-heading text-5xl font-extrabold md:text-6xl">{format.fee}</p>
          <p className="mt-3 text-lg">{format.feeNote}</p>
          <p className="mt-5 font-bold tracking-widest uppercase">The fee covers</p>
          <ul className="mt-6 grid gap-2">
            {format.covers.map((x) => (
              <li key={x} className="flex items-center gap-2 font-semibold">
                <span aria-hidden className="flex size-6 items-center justify-center rounded-full border-2 border-ink bg-white text-sm">
                  ✓
                </span>
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-6">
        <dl className="sticker grid rounded-3xl bg-white sm:grid-cols-2">
          {format.details.map((d, i) => (
            <div key={d.k} className={cn("border-ink p-5", i > 0 && "border-t-2", i === 1 && "sm:border-t-0", i % 2 === 1 && "sm:border-l-2")}>
              <dt className="text-xs font-bold tracking-widest text-muted-foreground uppercase">{d.k}</dt>
              <dd className="mt-1 font-heading text-xl font-extrabold">{d.v}</dd>
            </div>
          ))}
        </dl>
        <div className="sticker-sm rounded-3xl bg-[#dcf1e2] p-5 md:p-6">
          <p className="font-heading text-xl font-extrabold">Materials: students source them</p>
          <p className="mt-2">{format.materialsNote}</p>
        </div>
        </div>
      </div>
    </Section>
  );
}

function DemoDay() {
  return (
    <Section id="demo-day" labelledBy="demo-h" className="dotgrid bg-[#dcf1e2]">
      <div className="grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <SectionHead id="demo-h" kicker="Week 12" title={demoDay.heading} sub={demoDay.body} />
          <CTA>Save a seat for your child</CTA>
        </div>
        <ul className="flex flex-wrap gap-3">
          {demoDay.items.map((x, i) => (
            <li
              key={x}
              className={cn(
                "sticker-sm rounded-full bg-white px-5 py-3 font-heading text-lg font-bold",
                ["-rotate-2", "rotate-1", "rotate-2", "-rotate-1", "rotate-1"][i],
              )}
            >
              {x}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function OpenCurriculum() {
  return (
    <Section id="curriculum" labelledBy="curriculum-h" className="overflow-hidden bg-white">
      <div className="grid items-start gap-8 md:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHead
            id="curriculum-h"
            kicker="Open source"
            title={
              <>
                The whole curriculum is <span className="scribble">open</span>
              </>
            }
            sub={openCurriculum.body}
          />
          <div className="flex flex-wrap items-center gap-4">
            {latestRelease?.files.curriculum && (
              <a
                href={docUrl("curriculum")}
                className="sticker press inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 font-heading text-lg font-bold text-white"
              >
                Download curriculum (PDF)
              </a>
            )}
            {REPO_URL && (
              <a href={REPO_URL} className="inline-flex min-h-12 items-center px-2 font-bold underline decoration-2 underline-offset-4">
                Source on GitHub
              </a>
            )}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{openCurriculum.license}: use it, adapt it, share it, with credit.</p>
        </div>
        <div className="sticker relative rotate-1 rounded-3xl bg-paper p-6 md:p-8">
          <Book className="absolute -top-8 -right-2 size-16 rotate-12 md:-right-4" />
          <p className="font-heading text-sm font-bold tracking-widest text-chilli uppercase">Inside the PDF</p>
          <ul className="mt-4 grid gap-3">
            {openCurriculum.contents.map((c) => (
              <li key={c} className="flex gap-3 font-semibold">
                <span aria-hidden className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-turmeric text-sm">
                  ✓
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Documents />
    </Section>
  );
}

const fmtDate = (d: string) =>
  new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

function Documents() {
  return (
    <div className="mt-12">
      <ul className="grid gap-4 md:grid-cols-3">
        {documents.map((d) => {
          const ready = Boolean(latestRelease?.files[d.key]);
          return (
            <li key={d.key} className="sticker flex flex-col rounded-2xl bg-paper p-5">
              <span className="text-xs font-bold tracking-widest text-chilli uppercase">{d.who}</span>
              <h3 className="mt-1 font-heading text-xl font-extrabold">{d.title}</h3>
              <p className="mt-2 flex-1 text-sm text-ink/80">{d.desc}</p>
              {ready ? (
                <a
                  href={docUrl(d.key)}
                  className="press mt-4 inline-flex min-h-11 items-center justify-center rounded-full border-2 border-ink bg-turmeric px-5 font-heading font-bold"
                >
                  Open PDF
                </a>
              ) : (
                <span className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full border-2 border-dashed border-ink/40 px-5 text-sm font-bold text-ink/60">
                  Coming soon · in review
                </span>
              )}
            </li>
          );
        })}
      </ul>
      {latestRelease && (
        <div className="mt-5 text-sm">
          <p className="text-muted-foreground">
            Latest: <strong className="text-ink">v{latestRelease.version}</strong> · {fmtDate(latestRelease.date)} ·{" "}
            <a href={CHANGELOG_URL} className="inline-flex min-h-11 items-center font-bold text-ink underline decoration-2 underline-offset-4">
              What changed
            </a>
          </p>
          <details className="mt-1 max-w-2xl">
            <summary className="inline-flex min-h-11 cursor-pointer items-center font-bold">All versions</summary>
            <p className="mb-3 text-muted-foreground">
              Every version stays online at its own link, so you can always find the one you taught from.
            </p>
            <ul className="grid gap-2">
              {releases.map((r) => (
                <li key={r.version} className="rounded-xl border-2 border-ink/15 bg-white p-3">
                  <p>
                    <strong>v{r.version}</strong> <span className="text-muted-foreground">· {fmtDate(r.date)}</span>
                  </p>
                  <p className="text-ink/80">{r.summary}</p>
                  <p className="mt-1 flex flex-wrap gap-x-4">
                    {documents
                      .filter((d) => r.files[d.key])
                      .map((d) => (
                        <a key={d.key} href={docUrl(d.key, `v${r.version}`)} className="inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-4">
                          {d.title}
                        </a>
                      ))}
                  </p>
                </li>
              ))}
            </ul>
          </details>
        </div>
      )}
    </div>
  );
}

function FAQ() {
  return (
    <Section id="faq" labelledBy="faq-h">
      <SectionHead id="faq-h" kicker="Questions parents ask" title="FAQ" />
      <Accordion type="single" collapsible className="sticker max-w-3xl rounded-3xl bg-white">
        {faq.map((f, i) => (
          <AccordionItem key={f.q} value={`q${i}`} className="border-ink not-last:border-b-2">
            <AccordionTrigger className="min-h-14 items-center px-5 py-4 font-heading text-lg font-bold hover:no-underline">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="px-5 pb-5 text-base text-ink/85">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}

function Register() {
  return (
    <Section id="register" labelledBy="register-h">
      <div className="grid gap-8 md:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionHead
            id="register-h"
            kicker="First batch"
            title="Register interest"
            sub="Fill this in and we'll message you on WhatsApp with dates, venue and the final fee as soon as they're fixed. No payment now."
          />
        </div>
        <RegisterForm />
      </div>
    </Section>
  );
}

function Contact() {
  const items = [
    contact.phone && { label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}`, bg: "bg-[#fff1c7]" },
    WHATSAPP_NUMBER && { label: "WhatsApp", value: "Message on WhatsApp", href: `https://wa.me/${WHATSAPP_NUMBER}`, bg: "bg-[#dcf1e2]" },
    contact.email && { label: "Email", value: contact.email, href: `mailto:${contact.email}`, bg: "bg-[#e6f4fa]" },
  ].filter(Boolean) as { label: string; value: string; href: string; bg: string }[];
  if (!items.length) return null;
  return (
    <Section id="contact" labelledBy="contact-h" className="bg-white">
      <SectionHead id="contact-h" kicker="Questions?" title="Talk to us directly" sub="Call, WhatsApp or email. Happy to answer anything about the program." />
      <ul className="grid gap-4 sm:grid-cols-3">
        {items.map((i) => (
          <li key={i.label}>
            <a
              href={i.href}
              {...(i.href.startsWith("https") ? { target: "_blank", rel: "noopener" } : {})}
              className={cn("sticker press flex min-h-24 flex-col justify-center rounded-2xl p-5", i.bg)}
            >
              <span className="text-xs font-bold tracking-widest text-muted-foreground uppercase">{i.label}</span>
              <span className="mt-1 font-heading text-lg font-extrabold break-all">{i.value}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-ink px-5 py-10 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-heading text-2xl font-extrabold">
            {site.name}{" "}
            <span lang="te" className="telugu text-xl text-turmeric">
              {site.telugu}
            </span>
          </p>
          <p className="text-white/75">{site.tagline}</p>
        </div>
        <div className="text-white/75 md:text-right">
          <p>In person in Vijayawada · © {new Date().getFullYear()}</p>
          <p>
            <a href={docUrl("curriculum")} className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4 hover:text-white">
              Open curriculum (PDF)
            </a>
            {REPO_URL && (
              <>
                {" · "}
                <a href={REPO_URL} className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4 hover:text-white">
                  GitHub
                </a>
              </>
            )}
            {" · "}
            {openCurriculum.license}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useDrawOnView();
  // Shared links like /#register: scroll once React has rendered the target
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-ink px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Why />
        <Tracks />
        <Projects />
        <Week />
        <Outline />
        <Rituals />
        <Fee />
        <DemoDay />
        <OpenCurriculum />
        <FAQ />
        <Register />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
