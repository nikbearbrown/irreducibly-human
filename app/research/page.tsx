import type { Metadata } from 'next'
import Link from 'next/link'
import { researchBaseUrl, researchSections } from '@/lib/research-papers'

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
          Working papers on human capabilities, how AI affects jobs, and what the evidence can tell us about work and learning.
          Each entry links to the current draft or brief and explains what the evidence supports.
        </p>
      </header>
      <nav aria-label="Research topics" className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
        {researchSections.map(({ id, title }) => (
          <a key={id} href={'#' + id} className="text-sm underline underline-offset-4">{title}</a>
        ))}
      </nav>
      {researchSections.map(({ id, title, entries }) => (
        <section key={id} id={id} aria-labelledby={id + '-heading'} className="mt-10 scroll-mt-24">
          <h2 id={id + '-heading'} className="text-2xl font-bold tracking-tight">{title}</h2>
          <ul className="mt-4 space-y-4">
            {entries.map((paper) => (
              <li key={paper.slug} className="rounded-lg border bg-card px-5 py-6 md:px-8">
                <p className="text-sm font-semibold text-muted-foreground">{paper.status}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  <Link className="underline-offset-4 hover:underline focus-visible:underline" href={'/research/' + paper.slug}>
                    {paper.title}<span className="mt-1 block text-base font-medium">{paper.subtitle}</span>
                  </Link>
                </h3>
                <p className="mt-2 text-muted-foreground">{paper.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="mt-12 border-t pt-6">
        <h2 className="text-xl font-semibold">Related material</h2>
        <p className="mt-2 text-muted-foreground">The book and courses are separate from the working-paper series.</p>
        <Link href="/irreducibly-human" className="mt-3 inline-block underline underline-offset-4">Explore the courses</Link>
      </section>
    </div>
  )
}
