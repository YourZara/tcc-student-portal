import { subjectTitle, subjectDescription } from '../../lib/metadata'
import { ArrowLeft, BookOpen, ChevronRight, Info } from 'lucide-react'
import { useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { MaterialCard } from '../../components/study/MaterialCard'
import { EmptyState, ErrorState, PageSkeleton } from '../../components/ui/States'
import { useAsyncData } from '../../hooks/useAsyncData'
import { fetchPublishedMaterials, fetchSubjectBySlug } from '../../lib/repository'
import { usePageSeo } from '../../lib/seo'
import { MATERIAL_TABS, type MaterialCategory } from '../../types/academic'

export function SubjectDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>()
  const [params, setParams] = useSearchParams()
  return <Course key={slug} slug={slug} tab={params.get('tab')}
    setActiveTab={tab => setParams({ tab }, { replace: true, preventScrollReset: true })} />
}

function Course({slug, tab, setActiveTab}: {
  slug: string
  tab: string | null
  setActiveTab: (tab: MaterialCategory) => void
}) {
  const [selectedChapter, setSelectedChapter] = useState<string>('')
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const { data, loading, error, reload: loadSubject } = useAsyncData(
    async () => {
      const sub = await fetchSubjectBySlug(slug)
      const mats = sub ? await fetchPublishedMaterials(sub.slug) : []
      return { subject: sub, materials: mats }
    },
    'Failed to load subject resources.',
    [slug],
  )

  const subject = data?.subject ?? null
  const materials = useMemo(() => data?.materials ?? [], [data])

  usePageSeo({
    title: subject ? subjectTitle(subject) : 'Subject Resources',
    description: subject ? subjectDescription(subject) : 'Browse the IOE course catalog.',
    noIndex: !loading && !error && !subject,
    subject: subject ?? undefined,
  })

  const linkedChapters = subject?.chapters.filter(chapter => materials.some(m => m.chapter === chapter)) ?? []
  const tabCounts = useMemo(() => {
    const counts = {} as Record<MaterialCategory, number>
    for (const tab of MATERIAL_TABS) {
      counts[tab.key] = materials.filter(
        (m) => m.category === tab.key && (!selectedChapter || m.chapter === selectedChapter),
      ).length
    }
    return counts
  }, [materials, selectedChapter])

  const activeTab = MATERIAL_TABS.find(t => t.key === tab)?.key
    ?? MATERIAL_TABS.find(t => tabCounts[t.key])?.key ?? 'syllabus'
  const syllabus = materials.find(m => m.category === 'syllabus')
  const activeMaterials = useMemo(
    () =>
      materials.filter(
        (m) => m.category === activeTab && (!selectedChapter || m.chapter === selectedChapter),
      ),
    [materials, activeTab, selectedChapter],
  )

  const activeTabMeta = MATERIAL_TABS.find((t) => t.key === activeTab) ?? MATERIAL_TABS[0]

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? MATERIAL_TABS.length - 1 :
      event.key === 'ArrowRight'
        ? (index + 1) % MATERIAL_TABS.length
        : (index - 1 + MATERIAL_TABS.length) % MATERIAL_TABS.length
    const nextTab = MATERIAL_TABS[nextIndex]
    if (nextTab) {
      setActiveTab(nextTab.key)
      tabRefs.current[nextIndex]?.focus()
    }
  }

  if (loading) return <PageSkeleton />
  if (error) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <ErrorState message={error} onRetry={loadSubject} />
      </div>
    )
  }

  if (!subject) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <EmptyState
          title="Subject not found"
          description="The requested subject could not be located in our academic catalog."
          action={
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 py-2 text-xs font-semibold text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Study Dashboard
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs">
        <Link to="/dashboard" className="font-semibold text-[var(--color-primary)] hover:underline">
          Dashboard
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-[var(--color-text-muted)]" aria-hidden="true" />
        <Link
          to={`/dashboard?faculty=${encodeURIComponent(subject.faculty)}`}
          className="font-semibold text-[var(--color-primary)] hover:underline"
        >
          {subject.faculty}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-[var(--color-text-muted)]" aria-hidden="true" />
        <Link
          to={`/dashboard?faculty=${encodeURIComponent(subject.faculty)}&semester=${subject.semester}`}
          className="font-semibold text-[var(--color-primary)] hover:underline"
        >
          Semester {subject.semester}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-[var(--color-text-muted)]" aria-hidden="true" />
        <span className="font-semibold text-[var(--color-text)]">{subject.code}</span>
      </nav>

      {/* Subject Overview Banner */}
      <section className="academic-card rounded-2xl p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[var(--color-primary)] px-2.5 py-0.5 text-xs font-bold text-white">
                {subject.code}
              </span>
              <span className="rounded-md bg-[var(--color-primary-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-primary)]">
                {subject.level} · Semester {subject.semester}
              </span>
              <span className="rounded-md border border-[var(--color-border)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-text-muted)]">
                {subject.credits} Credits
              </span>
              {subject.is_sample && (
                <span className="rounded-md bg-[var(--color-accent-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--color-accent)]">
                  Sample Subject
                </span>
              )}
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--color-secondary)] sm:text-3xl">
              {subject.name} ({subject.faculty})
            </h1>
            {subject.description && (
              <p className="max-w-3xl text-sm leading-relaxed text-[var(--color-text-muted)]">
                {subject.description}
              </p>
            )}
          </div>

          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2 text-xs font-semibold text-[var(--color-text)] hover:border-[var(--color-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Subjects
          </Link>
        </div>

        {/* Drive viewer hint */}
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-[var(--color-accent-border)]/50 bg-[var(--color-accent-soft)] px-3.5 py-2.5 text-xs text-[var(--color-text)]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
          <span>
            {syllabus && <a href={syllabus.url} target="_blank" rel="noopener noreferrer"
              className="mr-2 font-bold underline">View syllabus</a>}
            {materials.length} published {materials.length === 1 ? 'resource' : 'resources'} ·
            Open a file in a new tab or save it in this browser.
          </span>
        </div>

        {/* Optional Chapter Filter */}
        {subject.chapters.length > 0 && (
          <details className="mt-4 text-sm">
            <summary className="cursor-pointer font-semibold">Course outline</summary>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {subject.chapters.map(chapter => <li key={chapter}>{chapter}</li>)}
            </ul>
          </details>
        )}
        {linkedChapters.length > 0 && (
          <div className="mt-5 border-t border-[var(--color-border)] pt-4">
            <p className="text-xs font-bold text-[var(--color-secondary)]">Filter by Chapter</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedChapter('')}
                aria-pressed={!selectedChapter}
                className={[
                  'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                  !selectedChapter
                    ? 'bg-[var(--color-secondary)] text-white'
                    : 'border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-primary)]',
                ].join(' ')}
              >
                All Chapters ({materials.length})
              </button>
              {linkedChapters.map((chapter) => (
                <button
                  key={chapter}
                  type="button"
                  onClick={() => {
                    setSelectedChapter(chapter)
                    if (!materials.some(m => m.chapter === chapter && m.category === activeTab)) {
                      const first = materials.find(m => m.chapter === chapter)
                      if (first) setActiveTab(first.category)
                    }
                  }}
                  aria-pressed={selectedChapter === chapter}
                  className={[
                    'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                    selectedChapter === chapter
                      ? 'bg-[var(--color-secondary)] text-white'
                      : 'border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-primary)]',
                  ].join(' ')}
                >
                  {chapter}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 8 Subject Resource Tabs */}
      <section aria-label="Subject Resource Categories" className="space-y-5">
        <div
          role="tablist"
          aria-label="Resource categories"
          className="flex flex-wrap gap-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-2"
        >
          {MATERIAL_TABS.map((tab, index) => {
            const isSelected = activeTab === tab.key
            return (
              <button
                key={tab.key}
                ref={(el) => {
                  tabRefs.current[index] = el
                }}
                id={`tab-${tab.key}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="resource-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.key)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={[
                  'inline-flex min-h-10 items-center gap-1.5 rounded-xl px-2 py-2 text-xs font-bold transition-colors sm:px-3',
                  isSelected
                    ? 'bg-[var(--color-primary)] text-white shadow-xs'
                    : 'text-[var(--color-text-muted)] hover:bg-[var(--color-bg)] hover:text-[var(--color-text)]',
                ].join(' ')}
              >
                <span className="sm:hidden">{tab.shortLabel}</span><span className="hidden sm:inline">{tab.label}</span>
                <span
                  className={[
                    'rounded-full px-1.5 py-0.5 text-[10px]',
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-[var(--color-bg)] text-[var(--color-text-muted)]',
                  ].join(' ')}
                >
                  {tabCounts[tab.key]}
                </span>
              </button>
            )
          })}
        </div>

        <div
          id="resource-panel"
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className="space-y-4"
        >
          <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
            <BookOpen className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
            <span>{activeTab === 'syllabus' ? 'Course documents and outlines for this subject.' : activeTabMeta.description}</span>
          </div>

          {activeMaterials.length === 0 ? (
            <EmptyState
              title={`No items in "${activeTabMeta.label}" yet`}
              description={
                selectedChapter
                  ? `No resources matched "${selectedChapter}" under this tab. Try switching back to All Chapters.`
                  : 'Nothing published in this category yet. Choose a tab with a count above zero.'
              }
              action={
                selectedChapter ? (
                  <button
                    type="button"
                    onClick={() => setSelectedChapter('')}
                    className="rounded-lg bg-[var(--color-primary)] px-4 py-2 text-xs font-semibold text-white"
                  >
                    Show All Chapters
                  </button>
                ) : undefined
              }
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {activeMaterials.map((mat) => (
                <MaterialCard key={mat.id} material={mat} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
