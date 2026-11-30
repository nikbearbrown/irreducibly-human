import { workLexiconLinks } from '@/lib/research-papers'
import Link from 'next/link'

const buttonStyles =
  'inline-flex h-10 items-center justify-center rounded-md px-8 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-black text-white shadow hover:bg-gray-800 dark:border dark:border-input dark:bg-background dark:text-foreground dark:shadow-sm dark:hover:bg-accent dark:hover:text-accent-foreground'

const buttonOutline =
  'inline-flex h-10 items-center justify-center rounded-md px-8 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground'

// YouTube ID of the AI Exposure Explorer walkthrough (deep-explainer episode).
// Leave empty until the video is live — the section below renders only when set.
const EXPLORER_VIDEO_ID = ''

// Compact facet strip for the home page — the full treatment lives at /idea.
const FACET_STRIP = [
  { facet: 'Facet 1 — Pattern & Association', status: 'Machines: superhuman', core: false },
  { facet: 'Facet 2 — Embodied & Sensorimotor', status: 'Machines: improving, bounded', core: false },
  { facet: 'Facet 3 — Social & Personal', status: 'Machines: simulacra only', core: false },
  { facet: 'Facet 4 — Metacognitive & Supervisory', status: 'Machines: weak', core: true },
  { facet: 'Facet 5 — Causal & Counterfactual', status: 'Machines: unreliable', core: true },
  { facet: 'Facet 6 — Collective & Distributed', status: 'Machines: absent', core: true },
  { facet: 'Facet 7 — Existential & Wisdom', status: 'Machines: absent', core: true },
]

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="w-full py-16 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="flex flex-col justify-center space-y-6">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                Irreducibly Human
              </h1>
              <p className="text-lg text-muted-foreground">
                What AI Can and Can&apos;t Do
              </p>
              <p className="max-w-[540px] text-lg leading-relaxed">
                There is a set of cognitive capacities that machines cannot reliably perform —
                and that no standard curriculum teaches systematically. Irreducibly Human names
                them in a seven-facet framework, teaches them, and tests the claim against real
                labor data. The argument evolves through conversation with conversational AI.
                What you&apos;re looking at is the working document, not the finished product.
                That&apos;s the point.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/research/irreducibly-human-work-lexicon" className={buttonStyles}>
                  Explore the Work Lexicon
                </Link>
                <Link href="/onet" className={buttonOutline}>
                  Open the AI Exposure Explorer
                </Link>
              </div>
            </div>
            <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.youtube.com/embed/R2X2-_USSVY?si=mIyL7XqejJGbtizL"
                title="Irreducibly Human"
                width="100%"
                height="100%"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured work */}
      <section id="featured-work" aria-labelledby="featured-work-title" className="w-full border-t py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <h2 id="featured-work-title" className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">Explore the work</h2>
          <p className="mb-8 max-w-2xl text-lg text-muted-foreground">A research vocabulary for comparing work requirements and a tool for exploring occupational data.</p>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-lg border bg-card p-5 md:p-7">
              <p className="text-sm font-semibold text-muted-foreground">Research resource · Revised rough manuscript</p>
              <h3 className="mt-3 text-2xl font-bold"><Link className="hover:underline focus-visible:underline underline-offset-4" href="/research/irreducibly-human-work-lexicon">Irreducibly Human Work Lexicon</Link></h3>
              <p className="mt-2 font-medium">An Auditable Vocabulary for Matching Skills Across Job Postings and Curricula</p>
              <p className="mt-3 text-muted-foreground">Held-out evaluation is pending. Independent drafters should use the <a href={workLexiconLinks.replication} className="underline underline-offset-4">blind replication kit</a> before reading the draft or critique.</p>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
                <li><a href={workLexiconLinks.draft} className="underline underline-offset-4">Revised draft</a></li>
                <li><a href={workLexiconLinks.critique} className="underline underline-offset-4">Critique</a></li>
                <li><a href={workLexiconLinks.repository} className="underline underline-offset-4">GitHub repository</a></li>
              </ul>
            </article>
            <article className="rounded-lg border bg-card p-5 md:p-7">
              <p className="text-sm font-semibold text-muted-foreground">Interactive research tool</p>
              <h3 className="mt-3 text-2xl font-bold">AI Exposure Explorer</h3>
              <p className="mt-3 text-muted-foreground">Compare occupations, employment trends and abilities using U.S. Bureau of Labor Statistics and O*NET data. Exposure is not a measure of jobs lost.</p>
              <p className="mt-3 text-sm text-muted-foreground">Built by Abisha Vadukoot, Milivoje (Mickey) Davidovic, and Nik Bear Brown.</p>
              <Link href="/onet" className={buttonStyles + ' mt-5'}>Open the AI Exposure Explorer</Link>
            </article>
          </div>
          <Link href="/research" className="mt-6 inline-block text-sm font-medium underline underline-offset-4">View all research papers</Link>
        </div>
      </section>

      {/* The Idea Section */}
      <section className="w-full py-16 md:py-24 bg-muted/40">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <h2 className="text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-3">
              The Idea
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Seven facets describe different kinds of human intelligence. In the first three shown
              here, machines compete or convincingly imitate some human abilities. The four
              highlighted facets, where machines fall short, are the focus of the curriculum.
            </p>
          </div>
          <div className="max-w-2xl mx-auto space-y-2 mb-10">
            {FACET_STRIP.map((t) => (
              <div
                key={t.facet}
                className={
                  t.core
                    ? 'flex flex-wrap items-baseline justify-between gap-2 rounded-md border-2 border-foreground bg-card px-5 py-3'
                    : 'flex flex-wrap items-baseline justify-between gap-2 rounded-md border bg-card px-5 py-3 opacity-70'
                }
              >
                <span className="font-medium">{t.facet}</span>
                <span className="text-sm text-muted-foreground uppercase tracking-wider">{t.status}</span>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/idea" className={buttonStyles}>
              Explore the Seven Facets →
            </Link>
          </div>
        </div>
      </section>

      {/* Explorer Walkthrough Video — the spot where the BotSpeak card sat.
          A YouTube embed like the hero's; hidden until EXPLORER_VIDEO_ID is set. */}
      {EXPLORER_VIDEO_ID && (
        <section className="w-full py-16 md:py-24">
          <div className="container px-4 md:px-6 mx-auto max-w-4xl">
            <div className="text-center mb-10">
              <h2 className="text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-3">
                Watch: The AI Exposure Explorer
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A walkthrough of the Explorer — what both charts mean, three comparisons,
                and how to run your own.
              </p>
            </div>
            <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
              <iframe
                src={`https://www.youtube.com/embed/${EXPLORER_VIDEO_ID}`}
                title="The AI Exposure Explorer — walkthrough"
                width="100%"
                height="100%"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </section>
      )}

      {/* Contact Section (follows another dark section, so a subtle divider) */}
      <section className="w-full py-16 md:py-24 bg-foreground text-background border-t border-background/20">
        <div className="container px-4 md:px-6 mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl mb-4">
            Bear Brown &amp; Company
          </h2>
          <p className="max-w-[600px] mx-auto text-background/70 text-lg mb-8">
            Irreducibly Human is a production of Bear Brown &amp; Company.
            For questions about the series, reach out directly.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:bear@bearbrown.co"
              className="inline-flex h-10 items-center justify-center rounded-md px-8 text-sm font-medium transition-colors border border-background/30 text-background hover:bg-background/10"
            >
              bear@bearbrown.co
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
