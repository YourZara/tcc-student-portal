import links from './dashboard-links.json' with { type: 'json' }
import { isSafeResourceUrl, parseGoogleDriveUrl, parseYouTubeUrl } from '../lib/validators.ts'
import bctPyqCatalog from '../../bct-pyq.json' with { type: 'json' }
import committeeData from '../../committee.json' with { type: 'json' }
import eventCatalog from '../../events.json' with { type: 'json' }
import programCatalog from '../../program.json' with { type: 'json' }
import type {
  CommitteeMember,
  EventItem,
  Material,
  Program,
  Subject,
} from '../types/academic'

export const SITE_CONTACT_INFO = {
  isSample: false,
  portalName: 'TCC Academic Hub',
  organizationName: 'Terai Creative Committee',
  institutionName: 'IOE Pashchimanchal Campus (WRC), Lamachaur, Pokhara-16',
  address: 'IOE Pashchimanchal Campus, Lamachaur, Pokhara-16, Kaski, Nepal',
  email: 'tcc.ioewrc@gmail.com',
  facebookUrl: 'https://www.facebook.com/profile.php?id=100089129521114',
  mapsUrl: 'https://maps.google.com/?q=IOE+Pashchimanchal+Campus+Lamachaur+Pokhara',
  socials: [
    {
      label: 'Facebook Page',
      url: 'https://www.facebook.com/profile.php?id=100089129521114',
    },
  ],
} as const

interface CatalogSubjectEntry {
  id: string
  slug: string
  code: string
  name: string
  semester: number
  credits: number
  is_elective?: boolean
}

interface CatalogProgramEntry {
  id: string
  short_code: string
  slug: string
  name: string
  faculty: string
  level: string
  duration: string
  total_semesters: number
  eligibility: string
  description: string
  source_url: string
  subjects: CatalogSubjectEntry[]
}

const catalogPrograms = programCatalog.programs as CatalogProgramEntry[]

export const CATALOG_PROGRAMS: Program[] = catalogPrograms.map((program) => ({
  id: program.id,
  slug: program.slug,
  name: program.name,
  short_code: program.short_code,
  level: program.level,
  faculty: program.faculty,
  duration: program.duration,
  eligibility: program.eligibility,
  total_semesters: program.total_semesters,
  description: program.description,
  is_published: true,
}))

const SUBJECT_DETAILS: Record<string, { description: string; chapters: string[]; is_popular?: boolean }> = {
  'bce-engineering-mathematics-i-ensh101': {
    description:
      'Equips students with essential mathematical skills and techniques relevant to engineering fields, enabling them to solve engineering problems using derivatives, integrals, differential equations, and analytic geometry (IOE BCE Year I, Part I).',
    chapters: [
      'Ch 1: Derivatives and its Applications (10 hrs)',
      'Ch 2: Antiderivatives and its Applications (11 hrs)',
      'Ch 3: Ordinary Differential Equations and its Applications (10 hrs)',
      'Ch 4: Plane Analytic Geometry (4 hrs)',
      'Ch 5: Three Dimensional Geometry (10 hrs)',
    ],
    is_popular: true,
  },
}

export const CATALOG_SUBJECTS: Subject[] = catalogPrograms.flatMap((program) =>
  program.subjects.map((subject) => {
    const details = SUBJECT_DETAILS[subject.slug]
    return {
      id: subject.id,
      slug: subject.slug,
      code: subject.code,
      name: subject.name,
      program_id: program.id,
      program_slug: program.slug,
      program_name: program.name,
      level: program.level,
      faculty: program.faculty,
      semester: subject.semester,
      credits: subject.credits,
      description: details?.description ?? '',
      chapters: details?.chapters ?? [],
      is_popular: details?.is_popular ?? false,
      is_published: true,
    }
  }),
)

interface BctPyqEntry {
  id: string
  subject_id: string
  subject_slug: string
  title: string
  url: string
  source: string
  uploaded_at: string
  is_published: boolean
}

interface BctPyqCatalog {
  papers: BctPyqEntry[]
}

const subjectsBySlug = new Map(CATALOG_SUBJECTS.map((subject) => [subject.slug, subject]))

export const BCT_PYQ_MATERIALS: Material[] = (bctPyqCatalog as BctPyqCatalog).papers.map(
  (paper) => {
    const subject = subjectsBySlug.get(paper.subject_slug)
    if (!subject) {
      throw new Error(`Unknown BCT subject for PYQ: ${paper.subject_slug}`)
    }

    return {
      id: paper.id,
      subject_id: subject.id,
      subject_slug: subject.slug,
      subject_name: subject.name,
      subject_code: subject.code,
      subject_faculty: subject.faculty,
      category: 'old_questions',
      title: paper.title,
      chapter: 'All Years (New Course)',
      description: `IOE past question papers for ${subject.name} (${subject.code}), BCT Semester ${subject.semester} (new course). Source: ${paper.source}.`,
      url: paper.url,
      resource_type: 'pdf',
      uploaded_at: paper.uploaded_at,
      author_or_source: paper.source,
      is_published: paper.is_published,
    }
  },
)

const curated: Material[] = [
  {
    id: 'bce-ensh101-syllabus',
    subject_id: 'bce-ensh101',
    subject_slug: 'bce-engineering-mathematics-i-ensh101',
    subject_name: 'Engineering Mathematics I',
    subject_code: 'ENSH 101',
    subject_faculty: 'BCE',
    category: 'syllabus',
    title: 'IOE Official Syllabus — Engineering Mathematics I (ENSH 101)',
    chapter: 'Full Syllabus (All 5 Units)',
    description:
      'Official IOE/TU syllabus PDF covering derivatives & applications, antiderivatives, ODEs, plane analytic geometry, and three-dimensional geometry with marks distribution and references.',
    url: 'https://portal.tu.edu.np/downloads/2025_10_06_14_20_14.pdf',
    resource_type: 'drive',
    uploaded_at: '2025-10-06T14:20:14',
    author_or_source: 'IOE TU (official portal)',
    is_published: true,
  },
  {
    id: 'bce-ensh101-textbook-thomas',
    subject_id: 'bce-ensh101',
    subject_slug: 'bce-engineering-mathematics-i-ensh101',
    subject_name: 'Engineering Mathematics I',
    subject_code: 'ENSH 101',
    subject_faculty: 'BCE',
    category: 'textbooks',
    title: 'Reference: Thomas & Finney — Calculus and Analytic Geometry (8th ed.)',
    chapter: 'Full Course Reference',
    description:
      'Syllabus-listed reference for ENSH 101 (Thomas, Finny — Calculus and Analytic Geometry, Addison-Wesley). This Archive.org copy is the 8th ed. (Thomas & Finney, Addison-Wesley, 1992) for theory and practice problems.',
    url: 'https://archive.org/details/calculusanalytic00thom',
    resource_type: 'drive',
    uploaded_at: '1992-01-01T00:00:00',
    author_or_source: 'George B. Thomas Jr. & Ross L. Finney (syllabus reference; 8th ed. on Archive.org)',
    is_published: true,
  },
  {
    id: 'bce-ensh101-textbook-kreyszig',
    subject_id: 'bce-ensh101',
    subject_slug: 'bce-engineering-mathematics-i-ensh101',
    subject_name: 'Engineering Mathematics I',
    subject_code: 'ENSH 101',
    subject_faculty: 'BCE',
    category: 'textbooks',
    title: 'Reference: Erwin Kreyszig — Advanced Engineering Mathematics (7th ed.)',
    chapter: 'Full Course Reference',
    description:
      'Syllabus-listed reference for ENSH 101 (Kreyszig, Advanced Engineering Mathematics, John Wiley & Sons, 1993/latest). This Archive.org copy is the 7th ed. (Wiley, 1993).',
    url: 'https://archive.org/details/advancedengineer0000krey_v5q8',
    resource_type: 'drive',
    uploaded_at: '1993-01-01T00:00:00',
    author_or_source: 'Erwin Kreyszig (syllabus reference; 7th ed. 1993 on Archive.org)',
    is_published: true,
  },
  {
    id: 'bce-ensh101-oldq-ioe-exam',
    subject_id: 'bce-ensh101',
    subject_slug: 'bce-engineering-mathematics-i-ensh101',
    subject_name: 'Engineering Mathematics I',
    subject_code: 'ENSH 101',
    subject_faculty: 'BCE',
    category: 'old_questions',
    title: 'IOE Exam Portal — Past Question Papers (Official)',
    chapter: 'All Years (Regular & Back)',
    description:
      'Official IOE Examination Control Division portal. Browse/download past question papers for BE first year subjects including Engineering Mathematics I (ENSH 101).',
    url: 'https://exam.ioe.tu.edu.np/',
    resource_type: 'drive',
    uploaded_at: '2026-01-01T00:00:00',
    author_or_source: 'IOE Examination Control Division (official)',
    is_published: true,
  },
  {
    id: 'bce-ensh101-yt-aakhyaan',
    subject_id: 'bce-ensh101',
    subject_slug: 'bce-engineering-mathematics-i-ensh101',
    subject_name: 'Engineering Mathematics I',
    subject_code: 'ENSH 101',
    subject_faculty: 'BCE',
    category: 'youtube_courses',
    title: 'Engineering Mathematics I (New Course) — Complete Playlist',
    chapter: 'Full Syllabus Video Course',
    description:
      'Aakhyaan Academy playlist covering Engineering Mathematics I topics aligned to the IOE/TU new course (ENSH 101). Good for chapter-wise revision.',
    url: 'https://www.youtube.com/playlist?list=PLy1mDW7GNBPgKqHKTNyfcUdDbLO_f81yU',
    resource_type: 'youtube',
    uploaded_at: '2024-06-01T00:00:00',
    author_or_source: 'Aakhyaan Academy (YouTube)',
    is_published: true,
  },
  {
    id: 'bce-ensh101-yt-ioesq',
    subject_id: 'bce-ensh101',
    subject_slug: 'bce-engineering-mathematics-i-ensh101',
    subject_name: 'Engineering Mathematics I',
    subject_code: 'ENSH 101',
    subject_faculty: 'BCE',
    category: 'youtube_courses',
    title: 'Engineering Math 1 — IOE SQ (playlist, problem-solving)',
    chapter: 'Problem Solving & Tutorials',
    description:
      'IOE SQ YouTube playlist for Engineering Mathematics I (BE first year) with problem-solving/tutorial videos. Verify the playlist contents on YouTube (titles are not fully exposed to non-JS crawlers).',
    url: 'https://www.youtube.com/playlist?list=PLmpvnm8m4zUWepMXedYtsFdpkFSuEWVfV',
    resource_type: 'youtube',
    uploaded_at: '2024-01-01T00:00:00',
    author_or_source: 'IOE SQ (YouTube, oEmbed-verified channel)',
    is_published: true,
  },
  ...BCT_PYQ_MATERIALS,
]

const categories = { Syllabus: 'syllabus', PYQ: 'old_questions', Resources: 'notes' } as const

// Shared links belong to the published catalog. Browser drafts never enter it.
const shared: Material[] = links.map(({ subject, category, title, url }) => {
  const course = subjectsBySlug.get(subject)
  if (!course || !Object.hasOwn(categories, category) || !title.trim() || !isSafeResourceUrl(url)) {
    throw new Error('Invalid dashboard entry for ' + subject)
  }
  return {
    id: [subject, category, url].join('|'),
    subject_id: course.id,
    subject_slug: subject,
    subject_name: course.name,
    subject_code: course.code,
    subject_faculty: course.faculty,
    category: categories[category as keyof typeof categories],
    title, url,
    chapter: '',
    description: '',
    uploaded_at: '',
    author_or_source: '',
    resource_type: /\.pdf(?:$|[?#])/i.test(url) ? 'pdf'
      : parseGoogleDriveUrl(url).valid ? 'drive'
      : parseYouTubeUrl(url).valid ? 'youtube' : 'link',
    is_published: true,
  }
})

export const SUBJECT_MATERIALS = [...shared, ...curated].filter(
  m => m.is_published && !m.is_sample && subjectsBySlug.get(m.subject_slug)?.is_published,
)

function resolveEventImage(event: EventItem, image: string): string {
  if (/^https?:\/\//.test(image) || image.startsWith('/')) return image
  const folder = event.image_folder?.replace(/\/$/, '')
  return folder ? `${folder}/${image}` : image
}

export const EVENTS: EventItem[] = (eventCatalog.events as EventItem[]).map((event) => ({
  ...event,
  cover_image_url: event.cover_image_url
    ? resolveEventImage(event, event.cover_image_url)
    : undefined,
  images: event.images?.map((image) => resolveEventImage(event, image)),
}))

interface CommitteeEntry {
  id: string
  name: string
  role_title: string
  role_group: CommitteeMember['role_group']
  batch: string
  message?: string
  photo_url?: string
  email?: string
  phone?: string
  show_contact: boolean
  sort_order: number
  is_published: boolean
}

export const COMMITTEE_MEMBERS: CommitteeMember[] = (committeeData.members as CommitteeEntry[]).map(
  (member) => ({
    ...member,
    message: member.message ?? '',
  }),
)
