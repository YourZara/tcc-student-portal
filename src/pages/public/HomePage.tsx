import { rankSubjects } from '../../lib/search'
import {
  ArrowRight,
  Bell,
  BookOpen,
  Compass,
  GraduationCap,
  Search,
  Sparkles,
  Users,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CardGridSkeleton, EmptyState, ErrorState } from '../../components/ui/States'
import { useAsyncData } from '../../hooks/useAsyncData'
import {
  fetchPublishedMaterials,
  fetchPublishedNotices,
  fetchPublishedPrograms,
  fetchPublishedSubjects,
} from '../../lib/repository'
import { usePageSeo } from '../../lib/seo'

export function HomePage() {
  const [expanded, setExpanded] = useState(false)
  const [query, setQuery] = useState('')

  usePageSeo({
    title: 'Home',
    description:
      'TCC Academic Hub — Free study notes, syllabus, old questions, model solutions, and campus notices for IOE Campus Lamachaur, Pokhara-16.',
  })

  const { data, loading, error, reload: loadData } = useAsyncData(
    async () => {
      const [subjects, materials, programs] = await Promise.all([
        fetchPublishedSubjects(),
        fetchPublishedMaterials(),
        fetchPublishedPrograms(),
      ])
      return { subjects, materials, programs }
    },
    'Unable to load academic resources right now. Please try again.',
  )

  const subjects = useMemo(() => data?.subjects ?? [], [data])
  const materials = useMemo(() => data?.materials ?? [], [data])
  const feed = useAsyncData(fetchPublishedNotices, 'Campus notices could not load.')
  const notices = useMemo(() => feed.data ?? [], [feed.data])
  const programs = useMemo(() => data?.programs ?? [], [data])

  const popularSubjects = useMemo(() => {
    const featured = subjects.filter((s) => s.is_popular)
    return (featured.length > 0 ? featured : subjects).slice(0, 6)
  }, [subjects])

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return null

    const matchedSubjects = rankSubjects(subjects, q)
    const matchedMaterials = materials
      .filter(
        (m) =>
          m.subject_code.toLowerCase().replace(/[\s-]/g, '') === q.replace(/[\s-]/g, '') ||
          m.title.toLowerCase().includes(q) ||
          m.subject_name.toLowerCase().includes(q) ||
          m.chapter.toLowerCase().includes(q),
      )
      .sort((a, b) => Number(b.subject_name.toLowerCase() === q) - Number(a.subject_name.toLowerCase() === q))
    const matchedNotices = notices
      .filter((n) => n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q))

    const matchedPrograms = programs
      .filter((p) => p.name.toLowerCase().includes(q) || p.short_code.toLowerCase().includes(q))

    return {
      total:
        matchedSubjects.length +
        matchedMaterials.length +
        matchedNotices.length +
        matchedPrograms.length,
      subjects: matchedSubjects,
      materials: matchedMaterials,
      notices: matchedNotices,
      programs: matchedPrograms,
    }
  }, [query, subjects, materials, notices, programs])

  return (
    <div className="space-y-12 pb-10">
      {/* Hero + Global Search */}
      <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[#060B44] text-white">
        <img
          src="/images/home/hero-background.jpg"
          fetchPriority="high"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(4,8,32,0.92),rgba(4,8,32,0.62))]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D6B06A]/50 bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#FDF6E7]">
                <Sparkles className="h-3.5 w-3.5 text-[#D6B06A]" aria-hidden="true" />
                <span>Terai Creative Committee · Est. 2059 BS · Free &amp; Open Student Archive</span>
              </div>

              <h1 className="font-nepali text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl" lang="ne">
                तराई क्रिएटिभ कमिटी · इन्जिनियरिङ अध्ययन संस्थान, पश्चिमाञ्चल क्याम्पस लामाचौर (पोखरा-१६)
              </h1>

              <p className="text-sm font-medium text-white/90 sm:text-base">
                Find IOE syllabi, past papers and study resources
              </p>

              {/* Global Search */}
              <div className="relative max-w-2xl">
                <label htmlFor="global-portal-search" className="sr-only">
                  Search subjects, notes, chapters, programs, or notices
                </label>
                <div className="relative flex items-center">
                  <Search
                    className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#4A5173]"
                    aria-hidden="true"
                  />
                  <input
                    id="global-portal-search"
                    type="search" enterKeyHint="search"
                    value={query}
                    onChange={(e) => { setQuery(e.target.value); setExpanded(false) }}
                    onKeyDown={e => {
                      if (e.key === 'Escape') setQuery('')
                      if (e.key === 'Enter') setExpanded(true)
                    }}
                    placeholder="Subject or code, e.g. ENSH101"
                    className="w-full rounded-xl border border-white/25 bg-white py-3 pr-10 pl-10 text-sm font-medium text-[#0B1033] placeholder-[#4A5173] shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B06A]"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-md text-[#4A5173] hover:bg-[#E8ECFF]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {feed.error && <p role="status" className="mt-2 text-sm text-white">
                  {feed.error} <button className="underline" onClick={feed.reload}>Retry notices</button>
                </p>}
                {/* Instant Search Results Panel */}
                {searchResults && (
                  <div
                    className="academic-card mt-2 max-h-96 overflow-y-auto rounded-2xl p-4 text-[var(--color-text)] shadow-2xl"
                    role="region"
                    aria-label="Search results"
                  >
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span role="status">{searchResults.subjects.length} subjects · {searchResults.total} total matches</span>
                      {Object.values(searchResults).some(v => Array.isArray(v) && v.length > 6) &&
                        <button type="button" className="min-h-10 font-bold text-[var(--color-primary)] underline"
                          aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
                          {expanded ? 'Show fewer' : 'View all results'}
                        </button>}
                    </div>
                    {searchResults.total === 0 ? (
                      <p className="py-3 text-center text-sm text-[var(--color-text-muted)]">
                        No matches for &ldquo;{query}&rdquo;. Try a subject code like{' '}
                        <button
                          type="button"
                          onClick={() => setQuery('ENSH 101')}
                          className="font-bold text-[var(--color-primary)] underline"
                        >
                          ENSH 101
                        </button>{' '}
                        or browse the{' '}
                        <Link to="/dashboard" className="font-bold text-[var(--color-primary)] underline">
                          Study Dashboard
                        </Link>
                        .
                      </p>
                    ) : (
                      <div className="space-y-4">
                        {searchResults.subjects.length > 0 && (
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                              Subjects
                            </p>
                            <ul className="mt-1.5 space-y-1">
                              {searchResults.subjects.slice(0, expanded ? undefined : 6).map((sub) => (
                                <li key={sub.id}>
                                  <Link
                                    to={`/subjects/${sub.slug}`}
                                    className="flex items-center justify-between rounded-lg px-2.5 py-2 text-sm font-semibold hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)]"
                                  >
                                    <span>
                                      {sub.code} · {sub.name} ({sub.faculty})
                                    </span>
                                    <span className="shrink-0 whitespace-nowrap text-xs text-[var(--color-text-muted)]">
                                      Sem {sub.semester}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {searchResults.materials.length > 0 && (
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                              Study Materials
                            </p>
                            <ul className="mt-1.5 space-y-1">
                              {searchResults.materials.slice(0, expanded ? undefined : 6).map((mat) => (
                                <li key={mat.id}>
                                  <Link
                                    to={`/subjects/${mat.subject_slug}?tab=${mat.category}`}
                                    className="block rounded-lg px-2.5 py-2 text-sm hover:bg-[var(--color-primary-soft)]"
                                  >
                                    <span className="font-semibold text-[var(--color-text)]">
                                      {mat.title}
                                    </span>
                                    <span className="block text-xs text-[var(--color-text-muted)]">
                                      {mat.subject_code} · {mat.subject_faculty}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {searchResults.notices.length > 0 && (
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                              Notices
                            </p>
                            <ul className="mt-1.5 space-y-1">
                              {searchResults.notices.slice(0, expanded ? undefined : 6).map((not) => (
                                <li key={not.id}>
                                  <Link
                                    to={`/notices/${not.slug}`}
                                    className="block rounded-lg px-2.5 py-2 text-sm font-semibold hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)]"
                                  >
                                    {not.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {searchResults.programs.length > 0 && (
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                              Programs
                            </p>
                            <ul className="mt-1.5 space-y-1">
                              {searchResults.programs.slice(0, expanded ? undefined : 6).map((prog) => (
                                <li key={prog.id}>
                                  <Link
                                    to="/programs"
                                    className="block rounded-lg px-2.5 py-2 text-sm font-semibold hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)]"
                                  >
                                    {prog.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#060F9E] shadow-md transition-colors hover:bg-[#E8ECFF]"
                >
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  Explore Study Dashboard
                </Link>
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Browse Programs
                </Link>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-4 lg:justify-end">
              <div className="rounded-3xl border border-[#D6B06A]/45 bg-white/10 p-5 text-center backdrop-blur-sm">
                <img
                  src="/logo.jpg"
                  alt="Terai Creative Committee official seal"
                  width={176}
                  height={176}
                  className="mx-auto h-36 w-36 rounded-full border-2 border-[#D6B06A] bg-white object-contain p-1 shadow-lg sm:h-44 sm:w-44"
                />
                <p className="mt-3 text-xs font-semibold tracking-wide text-[#FDF6E7]">
                  IOE Campus Lamachaur · Pokhara-16
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6" aria-label="Quick Links">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            {
              to: '/dashboard',
              label: 'Study Dashboard',
              hint: 'Faculty · Semester · Subject',
              icon: BookOpen,
            },
            {
              to: '/notices',
              label: 'Exam & Result Notices',
              hint: 'Latest campus bulletins',
              icon: Bell,
            },
            {
              to: '/programs',
              label: 'Faculties & Programs',
              hint: 'Bachelor (B.E.) syllabi',
              icon: GraduationCap,
            },
            {
              to: '/committee',
              label: 'Our Committee',
              hint: 'Executive team & contacts',
              icon: Users,
            },
          ].map((tile) => {
            const Icon = tile.icon
            return (
              <Link
                key={tile.to}
                to={tile.to}
                className="academic-card academic-card-interactive flex items-center gap-3 rounded-2xl p-4"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[var(--color-text)]">{tile.label}</p>
                  <p className="truncate text-xs text-[var(--color-text-muted)]">{tile.hint}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Featured Subjects */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6" aria-labelledby="popular-subjects-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
              IOE course catalog
            </span>
            <h2
              id="popular-subjects-heading"
              className="mt-1 text-xl font-extrabold text-[var(--color-secondary)] sm:text-2xl"
            >
              Featured Subjects
            </h2>
          </div>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1 text-xs font-bold text-[var(--color-primary)] hover:underline"
          >
            View all subjects
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-5">
          {loading ? (
            <CardGridSkeleton count={6} />
          ) : error ? (
            <ErrorState message={error} onRetry={loadData} />
          ) : popularSubjects.length === 0 ? (
            <EmptyState
              title="No popular subjects yet"
              description="Browse the Study Dashboard to explore all faculties and semesters."
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {popularSubjects.map((subject) => {
                const count = materials.filter((m) => m.subject_id === subject.id).length
                return (
                  <Link
                    key={subject.id}
                    to={`/subjects/${subject.slug}`}
                    className="academic-card academic-card-interactive group flex flex-col justify-between rounded-2xl p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md bg-[var(--color-primary-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--color-primary)]">
                          {subject.code}
                        </span>
                        <span className="text-xs font-semibold text-[var(--color-text-muted)]">
                          {subject.faculty} · Sem {subject.semester}
                        </span>
                      </div>
                      <h3 className="mt-3 text-base font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)]">
                        {subject.name} ({subject.faculty})
                      </h3>
                      {subject.description && (
                        <p className="mt-1.5 line-clamp-2 text-sm text-[var(--color-text-muted)]">
                          {subject.description}
                        </p>
                      )}
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border)] pt-3 text-xs">
                      <span className="font-medium text-[var(--color-text-muted)]">
                        {count} {count === 1 ? 'resource' : 'resources'}
                      </span>
                      <span className="font-bold text-[var(--color-primary)]">Open subject →</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
