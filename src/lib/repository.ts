import {
  CATALOG_PROGRAMS,
  CATALOG_SUBJECTS,
  COMMITTEE_MEMBERS,
  EVENTS,
  SAMPLE_MATERIALS,
} from '../data/sampleData'
import type {
  CommitteeMember,
  EventItem,
  Material,
  Notice,
  NoticeCategory,
  Program,
  Subject,
} from '../types/academic'

interface WrcNoticeImage {
  source_url: string
  local_path: string
  filename: string
}

interface WrcNoticeRecord {
  id: number
  slug: string
  title: string
  date: string
  published_at: string
  source_url: string
  categories: string[]
  category_label: string
  content_text: string
  image_urls: string[]
  pdf_urls: string[]
  other_links: string[]
  images: WrcNoticeImage[]
  image: string | null
}

interface WrcNoticePayload {
  notices: WrcNoticeRecord[]
}

let noticesCache: Notice[] | null = null
let noticesPromise: Promise<Notice[]> | null = null

function mapNoticeCategory(record: WrcNoticeRecord): NoticeCategory {
  const hay = `${record.category_label} ${record.title} ${record.categories.join(' ')}`.toLowerCase()
  if (/result|marks|merit|pass|fail|re-total|retotal|backlog/.test(hay)) return 'Result'
  if (/exam|routine|form|admit|registration|entrance|schedule|center|centre/.test(hay)) return 'Exam'
  if (/scholarship|stipend|fee|free-?ship/.test(hay)) return 'Scholarship'
  return 'General'
}

function toBody(text: string): string[] {
  const parts = text
    .split(/\n{2,}/)
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
  return parts.length > 0 ? parts : []
}

function toSummary(text: string, title: string): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (!clean) return title
  return clean.length > 180 ? `${clean.slice(0, 177).trimEnd()}...` : clean
}

function toLocalPublicPath(localPath: string | null | undefined): string | undefined {
  if (!localPath) return undefined
  // Stored as "Notice/images/..." in scraped JSON; served from public/Notice/...
  const normalized = localPath.replace(/^\/+/, '')
  return `/${normalized}`
}

function isDirectImageUrl(url: string): boolean {
  return /\.(jpg|jpeg|png|webp|gif)(\?|#|$)/i.test(url)
}

function isDrivePreviewUrl(url: string): boolean {
  return /drive\.google\.com\/.+\/preview/i.test(url)
}

function mapWrcNotice(record: WrcNoticeRecord): Notice {
  const sourceLink = record.other_links.find((l) => /^https?:\/\//.test(l)) || record.pdf_urls[0]
  const localImage = toLocalPublicPath(record.image)
  const remoteImage = record.image_urls.find((u) => /^https?:\/\//.test(u) && isDirectImageUrl(u))
  const drivePreview = record.image_urls.find((u) => isDrivePreviewUrl(u))
  return {
    id: `wrc-${record.id}`,
    slug: String(record.slug || `notice-${record.id}`),
    title: record.title || `Notice ${record.id}`,
    category: mapNoticeCategory(record),
    published_date: record.published_at || record.date || '',
    summary: toSummary(record.content_text, record.title || 'Notice'),
    body: toBody(record.content_text),
    source_url: record.source_url,
    drive_url: sourceLink || drivePreview,
    image_url: localImage || remoteImage,
    is_pinned: false,
    is_published: true,
  }
}

async function loadWrcNotices(): Promise<Notice[]> {
  if (noticesCache) return noticesCache
  if (!noticesPromise) {
    noticesPromise = fetch('/Notice/notice.json')
      .then(async (res) => {
        if (!res.ok) throw new Error(`Failed to load notices (${res.status})`)
        const payload = (await res.json()) as WrcNoticePayload
        const mapped = (payload.notices || []).map(mapWrcNotice)
        mapped.sort((a, b) => {
          if (a.is_pinned !== b.is_pinned) return a.is_pinned ? -1 : 1
          return b.published_date.localeCompare(a.published_date)
        })
        noticesCache = mapped
        return mapped
      })
      .catch((err) => {
        noticesPromise = null
        throw err
      })
  }
  return noticesPromise
}

export async function fetchPublishedPrograms(): Promise<Program[]> {
  return CATALOG_PROGRAMS.filter((p) => p.is_published)
}

export async function fetchPublishedSubjects(): Promise<Subject[]> {
  return CATALOG_SUBJECTS.filter((s) => s.is_published)
}

export async function fetchSubjectBySlug(slug: string): Promise<Subject | null> {
  return CATALOG_SUBJECTS.find((s) => s.slug === slug && s.is_published) ?? null
}

export async function fetchPublishedMaterials(subjectSlug?: string): Promise<Material[]> {
  return SAMPLE_MATERIALS.filter(
    (m) => m.is_published && (!subjectSlug || m.subject_slug === subjectSlug),
  )
}

export async function fetchPublishedNotices(): Promise<Notice[]> {
  return loadWrcNotices()
}

export async function fetchNoticeBySlug(slug: string): Promise<Notice | null> {
  const notices = await loadWrcNotices()
  const raw = slug.trim()
  let decoded = raw
  try { decoded = decodeURIComponent(raw) } catch { /* keep raw */ }
  return (
    notices.find((n) => n.slug === raw && n.is_published) ||
    notices.find((n) => n.slug === decoded && n.is_published) ||
    notices.find((n) => {
      try { return decodeURIComponent(n.slug) === decoded && n.is_published } catch { return false }
    }) ||
    null
  )
}

export async function fetchPublishedEvents(): Promise<EventItem[]> {
  return [...EVENTS]
    .filter((e) => e.is_published)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export async function fetchPublishedCommittee(): Promise<CommitteeMember[]> {
  return [...COMMITTEE_MEMBERS]
    .filter((c) => c.is_published)
    .sort((a, b) => a.sort_order - b.sort_order)
}
