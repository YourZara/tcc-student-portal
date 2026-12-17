import {
  CATALOG_PROGRAMS,
  CATALOG_SUBJECTS,
  COMMITTEE_MEMBERS,
  SAMPLE_GALLERY,
  SAMPLE_MATERIALS,
  SAMPLE_NOTICES,
} from '../data/sampleData'
import type {
  CommitteeMember,
  GalleryItem,
  Material,
  Notice,
  Program,
  Subject,
} from '../types/academic'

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
  return [...SAMPLE_NOTICES]
    .filter((n) => n.is_published)
    .sort((a, b) => {
      if (a.is_pinned !== b.is_pinned) return a.is_pinned ? -1 : 1
      return b.published_date.localeCompare(a.published_date)
    })
}

export async function fetchNoticeBySlug(slug: string): Promise<Notice | null> {
  return SAMPLE_NOTICES.find((n) => n.slug === slug && n.is_published) ?? null
}

export async function fetchPublishedGallery(): Promise<GalleryItem[]> {
  return [...SAMPLE_GALLERY]
    .filter((g) => g.is_published)
    .sort((a, b) => b.taken_date.localeCompare(a.taken_date))
}

export async function fetchPublishedCommittee(): Promise<CommitteeMember[]> {
  return [...COMMITTEE_MEMBERS]
    .filter((c) => c.is_published)
    .sort((a, b) => a.sort_order - b.sort_order)
}
