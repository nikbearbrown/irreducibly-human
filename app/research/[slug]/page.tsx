import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { researchBaseUrl, researchPapers } from '@/lib/research-papers'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return researchPapers.map(({ slug }) => ({ slug }))
}

async function getPaper(params: Props['params']) {
  const { slug } = await params
  return researchPapers.find((paper) => paper.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const paper = await getPaper(params)
  return {
    title: paper.title + ' | Irreducibly Human',
    description: paper.summary,
    alternates: { canonical: researchBaseUrl + '/research/' + paper.slug },
  }
}

export default async function PaperPage({ params }: Props) {
  const paper = await getPaper(params)
  return (
    <article className="container mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-20">
      <Link href="/research" className="underline underline-offset-4">All research papers</Link>
      <header className="mt-8 border-b pb-8">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">{paper.status}</p>
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">{paper.title}</h1>
        <p className="mt-3 text-xl font-medium">{paper.subtitle}</p>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{paper.summary}</p>
      </header>
      <div className="mt-8 space-y-7">
        {([
          ['Research question', paper.question],
          ['Approach', paper.approach],
          ['What the draft supports', paper.evidence],
        ] as const).map(([heading, prose]) => (
          <section key={heading}>
            <h2 className="text-xl font-semibold">{heading}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{prose}</p>
          </section>
        ))}
        <section className="rounded-lg border bg-card p-5 md:p-7">
          <h2 className="text-xl font-semibold">Manuscript and materials</h2>
          <ul className="mt-3 space-y-2">
            {paper.links.map(({ label, href }) => (
              <li key={href}><a className="underline underline-offset-4" href={href}>{label}</a></li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  )
}
