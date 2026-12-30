import { CalendarDays, Clock, ExternalLink, MapPin } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ImageLightbox } from '../../components/ui/ImageLightbox'
import { CardGridSkeleton, EmptyState, ErrorState } from '../../components/ui/States'
import { useAsyncData } from '../../hooks/useAsyncData'
import { formatAdAndBsDateTime } from '../../lib/nepaliDate'
import { fetchPublishedEvents } from '../../lib/repository'
import { usePageSeo } from '../../lib/seo'
import type { EventCategory } from '../../types/academic'

const EVENT_CATEGORIES: Array<'All' | EventCategory> = [
  'All',
  'Orientation',
  'Sport',
  'Competition',
  'Cultural',
  'Achievement',
]

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export function EventsPage() {
  const [category, setCategory] = useState<'All' | EventCategory>('All')
  const [lightbox, setLightbox] = useState<{
    images: string[]
    title: string
    index: number
  } | null>(null)

  usePageSeo({
    title: 'Events',
    description:
      'TCC orientations, sports, competitions, cultural programs, and student achievements at IOE Pashchimanchal Campus, Lamachaur, Pokhara-16.',
  })

  const { data, loading, error, reload } = useAsyncData(
    fetchPublishedEvents,
    'Unable to load events right now.',
  )
  const events = useMemo(() => data ?? [], [data])

  const visible = useMemo(
    () => (category === 'All' ? events : events.filter((e) => e.category === category)),
    [events, category],
  )

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            TCC Activities · IOE Pashchimanchal Campus
          </span>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[var(--color-secondary)] sm:text-3xl">
            Events &amp; Programs
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[var(--color-text-muted)]">
            Orientation sessions, sports, competitions, cultural programs, and student achievements at TCC.
            Event records and photos are published here after verification.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter events by category">
          {EVENT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={[
                'rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors',
                category === cat
                  ? 'bg-[var(--color-primary)] text-white'
                  : 'border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-primary)]',
              ].join(' ')}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <CardGridSkeleton count={4} />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : visible.length === 0 ? (
        <EmptyState
          title="No events in this category"
          description="Select All categories or check back after the next TCC program."
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {visible.map((event) => {
            const dates = formatAdAndBsDateTime(event.date)
            const hasExactDate = ISO_DATE_PATTERN.test(event.date)
            const eventImages = [
              ...new Set([
                ...(event.cover_image_url ? [event.cover_image_url] : []),
                ...(event.images ?? []),
              ]),
            ]
            return (
              <article key={event.id} className="academic-card flex flex-col rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md bg-[var(--color-primary-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--color-primary)]">
                      {event.category}
                    </span>
                    {event.is_sample && (
                      <span className="rounded-md bg-[var(--color-accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-accent)]">
                        Sample
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-[var(--color-text-muted)]">
                    {hasExactDate ? (
                      <>
                        <span className="font-nepali" lang="ne">
                          {dates.bsNp}
                        </span>{' '}
                        · {dates.ad}
                        · {dates.time12}
                      </>
                    ) : (
                      event.date
                    )}
                  </span>
                </div>

                <h2 className="mt-3 text-lg font-extrabold leading-snug text-[var(--color-secondary)]">
                  {event.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {event.summary}
                </p>

                <dl className="mt-4 space-y-2 text-xs text-[var(--color-text)]">
                  <div className="flex items-start gap-2">
                    <CalendarDays className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                    <div>
                      <dt className="sr-only">Date</dt>
                      <dd>
                        {hasExactDate ? `${dates.ad} · ${dates.time12}` : event.date}
                        {event.end_date ? ` – ${formatAdAndBsDateTime(event.end_date).ad} · ${formatAdAndBsDateTime(event.end_date).time12}` : ''}
                      </dd>
                    </div>
                  </div>
                  {event.time && (
                    <div className="flex items-start gap-2">
                      <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                      <div>
                        <dt className="sr-only">Time</dt>
                        <dd>{event.time}</dd>
                      </div>
                    </div>
                  )}
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                    <div>
                      <dt className="sr-only">Venue</dt>
                      <dd>{event.venue}</dd>
                    </div>
                  </div>
                </dl>

                {event.description.length > 0 && (
                  <ul className="mt-4 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[var(--color-text-muted)]">
                    {event.description.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}

                {event.cover_image_url && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({ images: eventImages, title: event.title, index: 0 })
                    }
                    aria-label={`Open ${event.title} photo`}
                    className="mt-4 block w-full overflow-hidden rounded-xl"
                  >
                    <img
                      src={import.meta.env.PROD && event.cover_image_url.startsWith('/Event/') ? event.cover_image_url + '.webp' : event.cover_image_url}
                      alt={event.title}
                      loading="lazy"
                      className="aspect-video w-full rounded-xl object-cover"
                    />
                  </button>
                )}

                {event.images && event.images.length > 0 && (
                  <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {event.images.map((image, index) => (
                      <button
                        key={`${image}-${index}`}
                        type="button"
                        onClick={() =>
                          setLightbox({
                            images: eventImages,
                            title: event.title,
                            index: Math.max(0, eventImages.indexOf(image)),
                          })
                        }
                        aria-label={`Open ${event.title} photo ${index + 1}`}
                        className="overflow-hidden rounded-lg transition-opacity hover:opacity-90"
                      >
                        <img
                          src={import.meta.env.PROD && image.startsWith('/Event/') ? image + '.webp' : image}
                          alt={`${event.title} photo ${index + 1}`}
                          loading="lazy"
                          className="aspect-square w-full rounded-lg object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}

                {event.registration_url && (
                  <div className="mt-5 border-t border-[var(--color-border)] pt-4">
                    <a
                      href={event.registration_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-primary)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--color-primary-hover)]"
                    >
                      View updates
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      )}

      {lightbox && (
        <ImageLightbox
          images={lightbox.images}
          title={lightbox.title}
          initialIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  )
}
