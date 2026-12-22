import {
  CATALOG_PROGRAMS,
  CATALOG_SUBJECTS,
  COMMITTEE_MEMBERS,
  EVENTS,
  SAMPLE_MATERIALS,
  SUBJECT_MATERIALS,
} from '../data/sampleData'
import { isSafeHttpUrl, parseGoogleDriveUrl } from '../lib/validators'
import type {
  CommitteeMember,
  EventItem,
  Material,
  Notice,
  Program,
  Subject,
} from '../types/academic'

/**
 * Manually maintained notices live in Notice/notice.json (served via public/Notice).
 * Each entry needs only: title, description, category, url.
 * An optional `date` (YYYY-MM-DD) can be added for ordering/display.
 */
interface ManualNoticeEntry {
  title: string
  description: string
  category: string
  url: string
  date?: string
}

let noticesCache: Notice[] | null = null
let noticesPromise: Promise<Notice[]> | null = null

function toSlug(title: string, url: string): string {
  const ascii = title
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-{2,}/g, '-')
    .slice(0, 60)

  // Stable short hash keeps slugs unique even for duplicate or non-Latin titles.
  const key = `${title}|${url}`
  let hash = 0
  for (let i = 0; i < key.length; i += 1) {
    hash = (Math.imul(hash, 31) + key.charCodeAt(i)) | 0
  }
  const suffix = (hash >>> 0).toString(36).padStart(6, '0').slice(0, 6)
  return ascii ? `${ascii}-${suffix}` : `notice-${suffix}`
}

function isDirectImageUrl(url: string): boolean {
  return /\.(jpe?g|png|webp|gif)(\?|#|$)/i.test(url)
}

function mapManualNotice(entry: ManualNoticeEntry, index: number): Notice {
  const title = String(entry.title || '').trim()
  const description = String(entry.description || '').trim()
  const category = String(entry.category || 'General').trim() || 'General'
  const url = String(entry.url || '').trim()
  const date = String(entry.date || '').trim()

  if (!isSafeHttpUrl(url)) {
    throw new Error(`Invalid notice URL for "${title || `entry ${index + 1}`}" in Notice/notice.json`)
  }

  const imageUrl = isDirectImageUrl(url) ? url : undefined
  const driveUrl = parseGoogleDriveUrl(url).valid ? url : undefined

  return {
    id: `notice-${index + 1}-${toSlug(title, url)}`,
    slug: toSlug(title, url),
    title: title || `Notice ${index + 1}`,
    category,
    published_date: date,
    summary: description,
    body: [],
    url,
    source_url: driveUrl || imageUrl ? undefined : url,
    drive_url: driveUrl,
    image_url: imageUrl,
    is_pinned: false,
    is_published: true,
  }
}

async function loadManualNotices(): Promise<Notice[]> {
  if (noticesCache) return noticesCache
  if (!noticesPromise) {
    noticesPromise = fetch('/Notice/notice.json')
      .then(async (res) => {
        if (!res.ok) throw new Error(`Failed to load notices (${res.status})`)
        const payload = (await res.json()) as unknown
        if (!Array.isArray(payload)) {
          throw new Error('Notice/notice.json must contain a JSON array of notices')
        }
        // Order in notice.json is the display order (add newest entries first).
        const mapped = (payload as ManualNoticeEntry[]).map(mapManualNotice)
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
  const all = [...SUBJECT_MATERIALS, ...SAMPLE_MATERIALS]
  return all.filter((m) => m.is_published && (!subjectSlug || m.subject_slug === subjectSlug))
}

export async function fetchPublishedNotices(): Promise<Notice[]> {
  return loadManualNotices()
}

export async function fetchNoticeBySlug(slug: string): Promise<Notice | null> {
  const notices = await loadManualNotices()
  return notices.find((n) => n.slug === slug.trim() && n.is_published) ?? null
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
