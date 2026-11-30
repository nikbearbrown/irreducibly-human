export const researchBaseUrl = 'https://www.irreducibly.xyz'
export const workLexiconLinks = {
  draft: 'https://github.com/nikbearbrown/irreducibly-human-work-lexicon/blob/main/Papers/irreducibly-human-work-lexicon-an-auditable-vocabulary-for-matching-skills-across-job-postings-and-curricula/critiq-output/work-lexicon-draft.md',
  critique: 'https://github.com/nikbearbrown/irreducibly-human-work-lexicon/blob/main/Papers/irreducibly-human-work-lexicon-an-auditable-vocabulary-for-matching-skills-across-job-postings-and-curricula/critiq-output/work-lexicon-review.md',
  repository: 'https://github.com/nikbearbrown/irreducibly-human-work-lexicon',
  replication: 'https://github.com/nikbearbrown/irreducibly-human-work-lexicon/tree/9e6fb2b4f125b22c45bc4d0ccd074e1c3189cfcf/replication',
} as const

type Study = {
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

const corePapers: readonly Study[] = [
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
      { label: 'Read the critique', href: 'https://github.com/nikbearbrown/the-human-share/blob/main/critiq-output/the-human-share-review.md' },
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

const workPapers: readonly Study[] = [
  {
    slug: 'a-new-shape-for-work',
    title: 'A New Shape for Work',
    subtitle: 'What Jobs Involve, What Employers Advertise, and Where AI Use Is Visible',
    status: 'Revised rough manuscript · Prototype evidence',
    summary: 'Compare the mix of activities in an occupation with what job ads emphasize and where published evidence shows people using Claude.',
    question: 'How does the picture of an occupation change when we look separately at its listed tasks, job advertisements, and evidence of AI use?',
    approach: 'The prototype uses six phases of work: understand, plan, produce, check, sustain, and coordinate. It compares O*NET activity profiles and recruiting language, with a separate overlay based on published Claude usage evidence. The six phases describe what a task does; the seven facets describe the kind of intelligence it draws on.',
    evidence: 'The revised draft carries forward the original prototype analysis. The profiles do not measure hours worked or how AI changed employment, and the revision does not add independent validation.',
    links: [
      { label: 'Read the revised rough manuscript', href: 'https://github.com/nikbearbrown/a-new-shape-for-work/blob/main/critiq-output/a-new-shape-for-work-draft.md' },
      { label: 'Read the critique', href: 'https://github.com/nikbearbrown/a-new-shape-for-work/blob/main/critiq-output/a-new-shape-for-work-review.md' },
      { label: 'Browse the repository and analysis data', href: 'https://github.com/nikbearbrown/a-new-shape-for-work' },
      { label: 'Compare two occupations in the AI Exposure Explorer', href: '/onet' },
    ],
  },
  {
    slug: 'the-shape-of-the-first-rung',
    title: 'The Shape of the First Rung',
    subtitle: 'How AI Changes What Entry-Level Jobs Ask People to Do',
    status: 'Rough methods draft · No cohort results',
    summary: 'A proposed comparison of the work emphasized in junior and senior job ads within the same occupations.',
    question: 'Do junior and senior postings differ in how often they ask people to produce work or check it, and is that gap associated with evidence of AI use?',
    approach: 'Apply the six phases to comparable ads at different seniority levels. Compare the gap within occupations, keeping vendor-specific AI-use measures separate and checking whether changes in the set of observed employers explain any apparent trends.',
    evidence: 'The manuscript proposes descriptive comparisons. It does not yet report cohort results or show that AI changed what people learn on the job.',
    links: [
      { label: 'Read the methods draft', href: 'https://github.com/nikbearbrown/the-shape-of-the-first-rung/blob/main/critiq-output/the-shape-of-the-first-rung-draft.md' },
      { label: 'Read the critique', href: 'https://github.com/nikbearbrown/the-shape-of-the-first-rung/blob/main/critiq-output/the-shape-of-the-first-rung-review.md' },
      { label: 'Browse the repository', href: 'https://github.com/nikbearbrown/the-shape-of-the-first-rung' },
    ],
  },
  {
    slug: 'the-juniors-curve-employer-demand',
    title: 'The Junior’s Curve',
    subtitle: 'What Employers Ask of Entry-Level STEM Workers',
    status: 'Methods draft · Author review',
    summary: 'A proposed study of duties and requirements explicitly stated in entry-level STEM job postings.',
    question: 'What tasks do employers ask new entrants to perform, and does the language change within comparable job families?',
    approach: 'Use the description to check whether a job is genuinely open to new entrants. Code duties separately from qualifications and compare the share of eligible ads that mention checking or verification across comparable recruiting windows.',
    evidence: 'This is a proposed protocol, not a preregistration or a report of findings. An ad that does not mention a task does not show that the task is absent from the job.',
    links: [
      { label: 'Read the author-review manuscript', href: 'https://github.com/nikbearbrown/the-juniors-curve-employer-demand/blob/7abf893e3fcea46de5383ced967f00c9ca96a428/paper/manuscript-author-review.md' },
      { label: 'Read the critique', href: 'https://github.com/nikbearbrown/the-juniors-curve-employer-demand/blob/7abf893e3fcea46de5383ced967f00c9ca96a428/critiq-output/author-review.md' },
      { label: 'Browse the repository', href: 'https://github.com/nikbearbrown/the-juniors-curve-employer-demand' },
    ],
  },
  {
    slug: 'the-juniors-curve-coding-agents',
    title: 'The Junior’s Curve',
    subtitle: 'How Coding Agents Change the Work of First-Year Developers',
    status: 'Study protocol · Author review',
    summary: 'A proposed study of how coding-agent access affects what first-year developers do and what they can later do unaided.',
    question: 'Does access to a coding agent change how first-year developers allocate their time, the quality of their fixes, or how well they solve a later problem without help?',
    approach: 'Randomly assign agent access during a controlled maintenance task. Measure active human work by phase and assess patch quality separately. Give both groups a different bug to fix a week later without an agent.',
    evidence: 'The linked protocol reports no recruitment, data collection, or results. It is separate from the employer-demand paper and can be read on its own.',
    links: [
      { label: 'Read the author-review protocol', href: 'https://github.com/nikbearbrown/the-juniors-curve-coding-agents/blob/959390df71631b1e1dbef433ff41dd23f6838635/paper/manuscript-author-review.md' },
      { label: 'Read the critique', href: 'https://github.com/nikbearbrown/the-juniors-curve-coding-agents/blob/959390df71631b1e1dbef433ff41dd23f6838635/critiq-output/author-review.md' },
      { label: 'Browse the repository', href: 'https://github.com/nikbearbrown/the-juniors-curve-coding-agents' },
    ],
  },
]

const organizationPapers: readonly Study[] = [
  {
    slug: 'ai-jobs-map-boston-hiring',
    title: 'AI Jobs Map',
    subtitle: 'Measuring What Boston-Area Organizations Signal About AI in Hiring',
    status: 'Rough methods draft · Evaluation pending',
    summary: 'A proposed way to check what Boston-area employers’ hiring materials do and do not say about AI.',
    question: 'Can human reviewers and reproducible classifiers distinguish different uses of AI in hiring materials, and how much do the map’s results depend on how it is built?',
    approach: 'Compare classifications against independent human ratings of the same evidence. Separately test how choices about employer identity, worksite, and posting coverage change the map. Keep job-ad evidence distinct from labor-condition filings.',
    evidence: 'The linked methods manuscript reports no firm ratings, classifier results, or sensitivity findings. Anyone contributing blind ratings should start with the contributor guide.',
    links: [
      { label: 'Read the contributor guide', href: 'https://github.com/nikbearbrown/ai-jobs-map/blob/main/paper/CONTRIBUTING-paper.md' },
      { label: 'Read the methods manuscript', href: 'https://github.com/nikbearbrown/ai-jobs-map/blob/79825cd75101c4a0ac20b550059a3c8cc45a32a9/paper/manuscript.md' },
      { label: 'Read the critique', href: 'https://github.com/nikbearbrown/ai-jobs-map/blob/79825cd75101c4a0ac20b550059a3c8cc45a32a9/critiq-output/ai-jobs-map-author-review.md' },
    ],
  },
  {
    slug: 'ai-jobs-map-employer-dataset',
    title: 'AI Jobs Map',
    subtitle: 'A Searchable Map of Employers Annotated from Job Listings and Public Records',
    status: 'Dataset paper draft · Author review',
    summary: 'A dataset paper on mapping organizations, with job ads and public records as evidence for each employer profile.',
    question: 'What can a job seeker or researcher reliably learn about an employer from its job listings, verified sites, and public filings?',
    approach: 'Use the organization as the unit of the map and link it to separate worksites, recruiting records and filing evidence. Pilot profiles visualize the shape of advertised work alongside financial statements without treating spending as evidence of a particular work activity.',
    evidence: 'The draft describes existing inputs and a limited pilot. It does not announce a joined dataset release, establish company-wide AI use, or measure changes in duties over time.',
    links: [
      { label: 'Read the dataset manuscript', href: 'https://github.com/nikbearbrown/ai-jobs-map/blob/paper/dataset-author-review/paper/dataset-manuscript.md' },
      { label: 'See the company profile and figures', href: 'https://github.com/nikbearbrown/ai-jobs-map/tree/paper/dataset-author-review/docs/company-work-shape/preview' },
      { label: 'Explore the current AI Jobs Map', href: 'https://jobs.humanitarians.ai/ecosystem' },
    ],
  },
]

const frictionalPapers: readonly Study[] = [
  {
    slug: 'frictional-measuring-the-struggle',
    title: 'Frictional: Measuring the Struggle',
    subtitle: 'Without Scoring the Learner',
    status: 'Revised conceptual manuscript · Original preprint retained',
    summary: 'A framework for using evidence of how work was made without turning visible effort into a score for the learner.',
    question: 'What can a finished artifact, a revision, or a later performance task actually tell us about what someone can do?',
    approach: 'Tie each observation to a specific artifact or checkpoint, record what it supports, and document plausible alternative explanations. Use a separate performance task when the claim is about what someone can do independently.',
    evidence: 'The revision makes a conceptual argument and proposes studies. It reports no new experiment or classroom result and does not validate a measure of learning.',
    links: [
      { label: 'Read the revised conceptual manuscript', href: 'https://github.com/nikbearbrown/frictional-measuring-the-struggle/blob/main/paper/rough-draft.md' },
      { label: 'Read the critique', href: 'https://github.com/nikbearbrown/frictional-measuring-the-struggle/blob/main/critiq-output/frictional-measuring-the-struggle-review.md' },
      { label: 'Read the original preprint', href: 'https://github.com/nikbearbrown/frictional-measuring-the-struggle/blob/main/paper/preprint.md' },
      { label: 'Browse the repository', href: 'https://github.com/nikbearbrown/frictional-measuring-the-struggle' },
    ],
  },
  {
    slug: 'auditing-the-making',
    title: 'Auditing the Making',
    subtitle: 'Testing an Agent-Run Repository Audit on Synthetic Evidence',
    status: 'Synthetic benchmark protocol · No results',
    summary: 'A proposed benchmark that tests whether the Frictional audit can recover known facts from fictional repositories and say when evidence is missing.',
    question: 'Can the audit find facts specified in advance without inventing conclusions a repository cannot support?',
    approach: 'Build fictional repositories with expected findings recorded before running the audit. Compare versions with different evidence available, and measure detection, unsupported claims, abstention, repeatability, and cost separately.',
    evidence: 'The manuscript is a protocol. It reports no benchmark performance and cannot establish that repository evidence measures learning or improves assessment.',
    links: [
      { label: 'Read the benchmark protocol', href: 'https://github.com/nikbearbrown/auditing-the-making/blob/main/paper/rough-draft.md' },
      { label: 'Read the critique', href: 'https://github.com/nikbearbrown/auditing-the-making/blob/main/critiq-output/auditing-the-making-review.md' },
      { label: 'Browse the repository', href: 'https://github.com/nikbearbrown/auditing-the-making' },
    ],
  },
  {
    slug: 'process-evidence-in-practice',
    title: 'Process Evidence in Practice',
    subtitle: 'Post-Grade Review of Consented Student Projects',
    status: 'Proposed classroom protocol · No approvals or results reported',
    summary: 'A proposed study of how an instructor interprets a Frictional report on consenting students’ projects after grades are posted.',
    question: 'Which observations can an instructor verify, and when does seeing the audit report change a descriptive review note or suggest a better follow-up question?',
    approach: 'Under an approved protocol, compare an instructor’s review of permitted project materials with a second review that includes a de-identified Frictional report. Keep participation and analysis separate from grading.',
    evidence: 'The draft reports no institutional determination or approval, recruitment, consent, data access, or findings. This design cannot estimate effects on grades, grading time, or learning.',
    links: [
      { label: 'Read the proposed classroom protocol', href: 'https://github.com/nikbearbrown/process-evidence-in-practice/blob/main/paper/rough-draft.md' },
      { label: 'Read the critique', href: 'https://github.com/nikbearbrown/process-evidence-in-practice/blob/main/critiq-output/process-evidence-in-practice-review.md' },
      { label: 'Browse the repository', href: 'https://github.com/nikbearbrown/process-evidence-in-practice' },
    ],
  },
]

const researchBriefs: readonly Study[] = [
  {
    slug: 'treating-ai-as-a-macro-shock',
    title: 'Treating AI as a Macroeconomic Shock',
    subtitle: 'Applying Macro-Finance Methods to Financial Statements',
    status: 'Research brief · Proposed design',
    summary: 'A proposal to study how companies with different levels of AI exposure respond to the same economy-wide changes.',
    question: 'Can methods used to study macroeconomic shocks help explain how companies’ spending, investment, and margins respond to AI?',
    approach: 'The brief considers comparing financial-statement changes across companies with different exposure levels. Those comparisons could estimate relative changes between firms, not the total economy-wide effect of AI.',
    evidence: 'This is a research brief, not a full manuscript. It does not present a new dataset or empirical results.',
    links: [
      { label: 'Read the research brief', href: 'https://github.com/nikbearbrown/treating-ai-as-a-macro-shock/blob/main/paper/research-brief.md' },
      { label: 'Browse the repository', href: 'https://github.com/nikbearbrown/treating-ai-as-a-macro-shock' },
    ],
  },
]

export const researchSections = [
  { id: 'seven-facets-and-lexicon', title: 'Seven facets, skills, and curricula', entries: corePapers },
  { id: 'occupations-and-careers', title: 'Occupations and early careers', entries: workPapers },
  { id: 'organizations-and-hiring', title: 'Organizations and hiring', entries: organizationPapers },
  { id: 'frictional', title: 'Frictional: process evidence and learning', entries: frictionalPapers },
  { id: 'research-briefs', title: 'Research briefs', entries: researchBriefs },
] as const

export const researchPapers: readonly Study[] = [...corePapers, ...workPapers, ...organizationPapers, ...frictionalPapers]
export const researchEntries: readonly Study[] = [...researchPapers, ...researchBriefs]
