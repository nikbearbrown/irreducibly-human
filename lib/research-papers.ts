export const researchBaseUrl = 'https://www.irreducibly.xyz'
export const workLexiconLinks = {
  draft: 'https://github.com/nikbearbrown/irreducibly-human-work-lexicon/blob/main/Papers/irreducibly-human-work-lexicon-an-auditable-vocabulary-for-matching-skills-across-job-postings-and-curricula/critiq-output/work-lexicon-draft.md',
  critique: 'https://github.com/nikbearbrown/irreducibly-human-work-lexicon/blob/main/Papers/irreducibly-human-work-lexicon-an-auditable-vocabulary-for-matching-skills-across-job-postings-and-curricula/critiq-output/work-lexicon-review.md',
  repository: 'https://github.com/nikbearbrown/irreducibly-human-work-lexicon',
  replication: 'https://github.com/nikbearbrown/irreducibly-human-work-lexicon/tree/9e6fb2b4f125b22c45bc4d0ccd074e1c3189cfcf/replication',
} as const

type Paper = {
  slug: string
  title: string
  subtitle: string
  status: string
  summary: string
  question: string
  approach: string
  evidence: string
  links: ReadonlyArray<{ label: string; href: string }>
}

export const researchPapers: readonly Paper[] = [
  {
    slug: 'reading-work-through-seven-facets',
    title: 'Reading Work Through Seven Facets',
    subtitle: 'Mapping Job Postings and Work Concepts to the Irreducibly Human Facets',
    status: 'Working manuscript',
    summary: 'A coding method for identifying which kinds of human work are described in job postings and occupational concepts.',
    question: 'When a job posting describes work, which of the seven facets does it give us evidence for?',
    approach: 'The project documents the facet definitions, instructions for coders, and an annotation workflow. The coding kit is a companion to this manuscript, not a separate paper.',
    evidence: 'The public manuscript is a rough draft with interim model-coded evidence. Treat its results as provisional, not independently validated human coding. Follow the coding kit’s blinding instructions before opening interim outputs if you intend to code independently.',
    links: [
      { label: 'Open the working manuscript', href: 'https://github.com/nikbearbrown/reading-work-through-seven-facets/blob/main/paper/manuscript.md' },
      { label: 'Open the facet coding kit', href: 'https://github.com/nikbearbrown/irreducibly-human-facets' },
    ],
  },
  {
    slug: 'the-human-share',
    title: 'The Human Share',
    subtitle: 'Measuring What AI-Era Jobs Ask of People, and Whether Courses Teach It',
    status: 'Methods draft',
    summary: 'A proposed way to compare the human work described in job postings with what courses say they teach or assess.',
    question: 'Do the human capabilities named in job postings show up in the objectives and assessments of courses?',
    approach: 'The proposed method codes evidence from jobs and curricula separately before comparing them. A course’s stated coverage is not a measure of what students learned, and an ad is not a measure of how workers spend their time.',
    evidence: 'The linked draft describes a study design. This page does not report study results or claim that employers or courses were measured.',
    links: [
      { label: 'Open the methods draft', href: 'https://github.com/nikbearbrown/the-human-share/blob/main/critiq-output/the-human-share-draft.md' },
      { label: 'Open the project and course corpus', href: 'https://github.com/nikbearbrown/the-human-share' },
    ],
  },
  {
    slug: 'irreducibly-human-work-lexicon',
    title: 'Irreducibly Human Work Lexicon',
    subtitle: 'An Auditable Vocabulary for Matching Skills Across Job Postings and Curricula',
    status: 'Revised rough manuscript · Held-out evaluation pending',
    summary: 'A vocabulary and evidence format for describing work requirements that are phrased differently across sources.',
    question: 'How can reviewers compare terms for work and skills without assuming that similar wording means the same thing?',
    approach: 'The project records terms and their source evidence in a shared entry format. Its replication instructions support independent versions that can be compared before reconciliation.',
    evidence: 'The revised rough manuscript is not a published paper. Held-out evaluation is pending. Independent drafters should start with the blind replication kit instead of opening the draft or critique.',
    links: [
      { label: 'Start with the blind replication kit (independent drafters)', href: workLexiconLinks.replication },
      { label: 'Read the revised rough manuscript', href: workLexiconLinks.draft },
      { label: 'Read the critique', href: workLexiconLinks.critique },
      { label: 'Browse the lexicon repository', href: workLexiconLinks.repository },
    ],
  },
]
