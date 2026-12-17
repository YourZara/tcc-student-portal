import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronDown,
  HelpCircle,
  LayoutDashboard,
  Mail,
  Search,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { SITE_CONTACT_INFO } from '../../data/sampleData'
import { usePageSeo } from '../../lib/seo'

type FaqCategory =
  | 'Getting Started'
  | 'Study Materials'
  | 'Events & Community'
  | 'Privacy & Settings'

interface FaqItem {
  id: string
  category: FaqCategory
  q: string
  a: string
}

const FAQ_CATEGORIES: Array<'All' | FaqCategory> = [
  'All',
  'Getting Started',
  'Study Materials',
  'Events & Community',
  'Privacy & Settings',
]

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'no-account',
    category: 'Getting Started',
    q: 'Do students need to create an account or log in?',
    a: 'No. All study materials, notices, programs, events, and committee pages are completely open without student login.',
  },
  {
    id: 'find-subject',
    category: 'Getting Started',
    q: 'How do I find notes for a specific subject?',
    a: 'Open the Study Dashboard, then choose Level, Faculty, Semester, and Subject. Matching notes, syllabi, past papers, lab manuals, and video lectures appear together with direct preview links.',
  },
  {
    id: 'bookmarks',
    category: 'Privacy & Settings',
    q: 'How do browser bookmarks work without an account?',
    a: 'Clicking Save on any note, textbook, or video course stores that bookmark in your current browser (localStorage). Click the Bookmarks button in the top header anytime to open or manage your saved list.',
  },
  {
    id: 'drive-access',
    category: 'Study Materials',
    q: 'Why does a Google Drive preview say "Request Access" or fail to load?',
    a: 'If an uploaded Drive file is not set to "Anyone with the link: Viewer", Google Drive blocks previewing. Click the Report button on that card so our committee admins can fix the permission right away.',
  },
  {
    id: 'contribute',
    category: 'Study Materials',
    q: 'How can I contribute my notes, lab reports, or project samples?',
    a: 'Reach out via the Contact page with a Google Drive link (set to "Anyone with the link: Viewer") and mention the Level, Faculty, Semester, and Subject.',
  },
  {
    id: 'report-link',
    category: 'Study Materials',
    q: 'What should I do if a resource link is broken?',
    a: 'Use the Report button on the resource card. Your message is prepared as an email to the committee, so we can check the link and update the catalog.',
  },
  {
    id: 'event-photos',
    category: 'Events & Community',
    q: 'Can I open event photos in full size?',
    a: 'Yes. On the Events page, click any cover image or gallery thumbnail. The photo viewer supports previous/next buttons, arrow keys, Escape, and backdrop click.',
  },
  {
    id: 'committee-contacts',
    category: 'Events & Community',
    q: 'Where can I find committee contact numbers?',
    a: 'The Committee page lists office bearers, batches, and photos. Phone numbers appear only for members who agreed to publish their contact details.',
  },
  {
    id: 'contact-form',
    category: 'Events & Community',
    q: 'What happens when I send a message through the Contact page?',
    a: 'The form validates your message, opens a ready-to-send email draft addressed to the committee, and copies the draft to your clipboard. Nothing is submitted to our servers; the message is sent only when you send that email from your own mail app.',
  },
  {
    id: 'nepali-dates',
    category: 'Privacy & Settings',
    q: 'Are the Nepali Bikram Sambat date and clock based on my phone timezone?',
    a: 'No — the header clock and AD/BS calendar are locked to Nepal Standard Time (Asia/Kathmandu), so dates always reflect campus time in Pokhara regardless of where you open the site.',
  },
  {
    id: 'theme',
    category: 'Privacy & Settings',
    q: 'How do I switch between light and dark theme?',
    a: 'Use the theme toggle in the header. Your choice is stored only in your browser and applies again the next time you visit.',
  },
]

const QUICK_LINKS = [
  {
    to: '/dashboard',
    label: 'Study Dashboard',
    description: 'Notes, syllabi, past papers, and video lectures',
    icon: LayoutDashboard,
  },
  {
    to: '/events',
    label: 'Events & Photos',
    description: 'TCC programs, achievements, and galleries',
    icon: CalendarDays,
  },
  {
    to: '/committee',
    label: 'Our Committee',
    description: 'Office bearers, batches, and published contacts',
    icon: Users,
  },
  {
    to: '/contact',
    label: 'Contact TCC',
    description: 'Ask a question or share a study resource',
    icon: Mail,
  },
] as const

export function HelpPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<'All' | FaqCategory>('All')
  const [openIds, setOpenIds] = useState<Set<string>>(new Set([FAQ_ITEMS[0].id]))

  usePageSeo({
    title: 'Help & FAQ',
    description:
      'Search TCC Academic Hub help: bookmarks, Google Drive previews, study resources, event photos, committee contacts, and privacy.',
  })

  const normalizedQuery = query.trim().toLowerCase()
  const filtered = useMemo(
    () =>
      FAQ_ITEMS.filter((item) => {
        const matchesCategory = category === 'All' || item.category === category
        const haystack = `${item.q} ${item.a} ${item.category}`.toLowerCase()
        return matchesCategory && haystack.includes(normalizedQuery)
      }),
    [category, normalizedQuery],
  )

  const allOpen = filtered.length > 0 && filtered.every((item) => openIds.has(item.id))
  const noneOpen = filtered.every((item) => !openIds.has(item.id))

  const toggleItem = (id: string) => {
    setOpenIds((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const clearSearch = () => {
    setQuery('')
    setCategory('All')
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
      <section className="academic-card relative overflow-hidden rounded-3xl border-[var(--color-accent-border)] p-6 sm:p-9">
        <div
          className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-[var(--color-primary)] opacity-10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-[var(--color-accent)] opacity-10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            TCC Student Support · Self-Service Guide
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--color-secondary)] sm:text-4xl">
            How can we help?
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
            Find quick answers about study materials, bookmarks, events, committee contacts, and the
            contact form — no login needed.
          </p>

          <div className="relative mt-6 max-w-2xl">
            <label htmlFor="help-search" className="sr-only">
              Search help topics
            </label>
            <Search
              className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]"
              aria-hidden="true"
            />
            <input
              id="help-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search bookmarks, Drive access, event photos…"
              className="w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] py-3 pl-11 pr-11 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] shadow-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[var(--color-text-muted)] hover:bg-[var(--color-bg)] hover:text-[var(--color-text)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="quick-links-heading">
        <h2 id="quick-links-heading" className="text-lg font-extrabold text-[var(--color-secondary)]">
          Start here
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_LINKS.map(({ to, label, description, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="academic-card academic-card-interactive group relative flex flex-col gap-2 rounded-2xl p-5"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold text-[var(--color-text)]">{label}</span>
              <span className="text-xs leading-relaxed text-[var(--color-text-muted)]">
                {description}
              </span>
              <ArrowRight
                className="absolute right-4 top-6 h-4 w-4 text-[var(--color-text-muted)] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Frequently Asked Questions
            </span>
            <h2 id="faq-heading" className="mt-1 text-xl font-extrabold text-[var(--color-secondary)]">
              Answers to common questions
            </h2>
            <p className="mt-1 text-xs text-[var(--color-text-muted)]" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? 'answer' : 'answers'} found
              {normalizedQuery ? ` for “${query.trim()}”` : ''}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setOpenIds(new Set(filtered.map((item) => item.id)))}
              disabled={filtered.length === 0 || allOpen}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-bold text-[var(--color-text)] hover:border-[var(--color-primary)] disabled:opacity-40"
            >
              Expand all
            </button>
            <button
              type="button"
              onClick={() => setOpenIds(new Set())}
              disabled={filtered.length === 0 || noneOpen}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-bold text-[var(--color-text)] hover:border-[var(--color-primary)] disabled:opacity-40"
            >
              Collapse all
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter help topics by category">
          {FAQ_CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={[
                'rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors',
                category === item
                  ? 'bg-[var(--color-primary)] text-white'
                  : 'border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-primary)]',
              ].join(' ')}
            >
              {item}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="academic-card rounded-2xl p-8 text-center">
            <Search className="mx-auto h-7 w-7 text-[var(--color-text-muted)]" aria-hidden="true" />
            <p className="mt-3 text-sm font-bold text-[var(--color-text)]">No matching answers</p>
            <p className="mt-1 text-xs text-[var(--color-text-muted)]">
              Try a different keyword or clear the filters.
            </p>
            <button
              type="button"
              onClick={clearSearch}
              className="mt-4 rounded-xl bg-[var(--color-primary)] px-4 py-2 text-xs font-bold text-white hover:bg-[var(--color-primary-hover)]"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((item) => {
              const isOpen = openIds.has(item.id)
              return (
                <div key={item.id} className="academic-card overflow-hidden rounded-2xl">
                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[var(--color-bg)]"
                    >
                      <span className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent)]">
                          {item.category}
                        </span>
                        <span className="mt-0.5 block text-sm font-bold text-[var(--color-text)] sm:text-base">
                          {item.q}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[var(--color-primary)] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${item.id}`}
                    hidden={!isOpen}
                    className="border-t border-[var(--color-border)] bg-[var(--color-bg)] px-5 py-4 text-sm leading-relaxed text-[var(--color-text-muted)]"
                  >
                    {item.a}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>

      <section className="academic-card rounded-3xl bg-[var(--color-topbar-bg)] p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-lg font-extrabold">Still need a hand?</h2>
            <p className="mt-0.5 text-sm text-white/80">
              Email the committee or send a message through the Contact page. We are happy to help.
            </p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={`mailto:${SITE_CONTACT_INFO.email}`}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[var(--color-secondary)] hover:bg-white/90"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Email {SITE_CONTACT_INFO.email}
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10"
          >
            Open Contact page
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
