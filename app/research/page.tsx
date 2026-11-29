import type { Metadata } from 'next'
import Link from 'next/link'
import { researchBaseUrl, researchPapers } from '@/lib/research-papers'

export const metadata: Metadata = {
  title: 'Research Papers | Irreducibly Human',
  description: 'Working papers and research resources from the Irreducibly Human series.',
  alternates: { canonical: researchBaseUrl + '/research' },
}

export default function ResearchPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-20">
      <header className="max-w-3xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Irreducibly Human</p>
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">Research papers</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Three working papers on describing human work, reading job ads, and comparing what jobs ask for with what courses teach.
          Each page links to the manuscript and explains what has and has not been validated.
        </p>
      </header>
      <ul className="mt-10 space-y-5">
        {researchPapers.map((paper, index) => (
          <li key={paper.slug} className="rounded-lg border bg-card px-5 py-6 md:px-8">
            <p className="text-sm font-semibold text-muted-foreground">0{index + 1} / {paper.status}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              <Link className="underline-offset-4 hover:underline focus-visible:underline" href={'/research/' + paper.slug}>
                {paper.title}
              </Link>
            </h2>
            <p className="mt-2 font-medium">{paper.subtitle}</p>
            <p className="mt-2 text-muted-foreground">{paper.summary}</p>
          </li>
        ))}
      </ul>
      <section className="mt-12 border-t pt-6">
        <h2 className="text-xl font-semibold">Related material</h2>
        <p className="mt-2 text-muted-foreground">The book and courses are separate from the working-paper series.</p>
        <Link href="/irreducibly-human" className="mt-3 inline-block underline underline-offset-4">Explore the courses</Link>
      </section>
    </div>
  )
}
