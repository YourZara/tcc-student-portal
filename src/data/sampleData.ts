import bctPyqCatalog from '../../bct-pyq.json'
import committeeData from '../../committee.json'
import eventCatalog from '../../events.json'
import programCatalog from '../../program.json'
import type {
  CommitteeMember,
  EventItem,
  Material,
  Notice,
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

const BCT_SUBJECTS_BY_SLUG = new Map(CATALOG_SUBJECTS.map((subject) => [subject.slug, subject]))

export const BCT_PYQ_MATERIALS: Material[] = (bctPyqCatalog as BctPyqCatalog).papers.map(
  (paper) => {
    const subject = BCT_SUBJECTS_BY_SLUG.get(paper.subject_slug)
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

export const SUBJECT_MATERIALS: Material[] = [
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

export const SAMPLE_MATERIALS: Material[] = [
  {
    id: 'mat-1',
    subject_id: 'bct-enct252',
    subject_slug: 'bct-data-structure-and-algorithm-enct252',
    subject_name: 'Data Structure and Algorithm',
    subject_code: 'ENCT 252',
    subject_faculty: 'BCT',
    category: 'notes',
    title: 'Complete DSA Lecture Notes (Unit 1–4 Handwritten Compilation)',
    chapter: 'Ch 1: Asymptotic Analysis & ADTs',
    description:
      'Clean handwritten notes covering Big-O proofs, stack/queue implementations, AVL rotations, and Dijkstra/Kruskal trace tables.',
    url: 'https://drive.google.com/file/d/1SAMPLE_DSA_NOTES_FILE_ID/view',
    resource_type: 'drive',
    uploaded_at: '2026-12-05T12:00:00',
    author_or_source: 'TCC Academic Team [SAMPLE]',
    is_published: true,
    is_sample: true,
  },
  {
    id: 'mat-2',
    subject_id: 'bct-enct252',
    subject_slug: 'bct-data-structure-and-algorithm-enct252',
    subject_name: 'Data Structure and Algorithm',
    subject_code: 'ENCT 252',
    subject_faculty: 'BCT',
    category: 'textbooks',
    title: 'Data Structures Using C and C++ — Tanenbaum Reference Guide',
    chapter: 'Ch 2: Stacks, Queues & Linked Lists',
    description: 'Reference guide summary and key algorithmic pseudo-code excerpts.',
    url: 'https://drive.google.com/file/d/1SAMPLE_DSA_BOOK_FILE_ID/view',
    resource_type: 'drive',
    uploaded_at: '2026-11-28T12:00:00',
    author_or_source: 'Reference Archive [SAMPLE]',
    is_published: true,
    is_sample: true,
  },
  {
    id: 'mat-3',
    subject_id: 'bct-enct252',
    subject_slug: 'bct-data-structure-and-algorithm-enct252',
    subject_name: 'Data Structure and Algorithm',
    subject_code: 'ENCT 252',
    subject_faculty: 'BCT',
    category: 'syllabus',
    title: 'IOE ENCT 252 Official Syllabus & Marks Distribution',
    chapter: 'Ch 1: Asymptotic Analysis & ADTs',
    description: 'Official hour-wise breakdown, reference textbook list, and internal/final weightage.',
    url: 'https://drive.google.com/file/d/1SAMPLE_DSA_SYLLABUS_ID/view',
    resource_type: 'drive',
    uploaded_at: '2026-11-15T12:00:00',
    author_or_source: 'IOE Curriculum [SAMPLE]',
    is_published: true,
    is_sample: true,
  },
  {
    id: 'mat-4',
    subject_id: 'bct-enct252',
    subject_slug: 'bct-data-structure-and-algorithm-enct252',
    subject_name: 'Data Structure and Algorithm',
    subject_code: 'ENCT 252',
    subject_faculty: 'BCT',
    category: 'old_questions',
    title: 'IOE Past Questions Collection (2074–2082 BS Regular & Back)',
    chapter: 'Ch 3: Trees, BST & AVL Balancing',
    description: 'Compiled board exam question papers with chapter tags.',
    url: 'https://drive.google.com/file/d/1SAMPLE_DSA_OLDQ_ID/view',
    resource_type: 'drive',
    uploaded_at: '2026-12-03T12:00:00',
    author_or_source: 'Exam Cell Archive [SAMPLE]',
    is_published: true,
    is_sample: true,
  },
  {
    id: 'mat-5',
    subject_id: 'bct-enct252',
    subject_slug: 'bct-data-structure-and-algorithm-enct252',
    subject_name: 'Data Structure and Algorithm',
    subject_code: 'ENCT 252',
    subject_faculty: 'BCT',
    category: 'model_solutions',
    title: 'AVL Tree, Heap Sort & Graph Traversal Step-by-Step Solutions',
    chapter: 'Ch 4: Sorting, Hashing & Graphs',
    description: 'Worked solutions to the most frequently repeated 8-mark and 10-mark problems.',
    url: 'https://drive.google.com/file/d/1SAMPLE_DSA_SOLUTIONS_ID/view',
    resource_type: 'drive',
    uploaded_at: '2026-12-06T12:00:00',
    author_or_source: 'TCC Senior Batch [SAMPLE]',
    is_published: true,
    is_sample: true,
  },
  {
    id: 'mat-6',
    subject_id: 'bct-enct252',
    subject_slug: 'bct-data-structure-and-algorithm-enct252',
    subject_name: 'Data Structure and Algorithm',
    subject_code: 'ENCT 252',
    subject_faculty: 'BCT',
    category: 'lab_reports',
    title: 'DSA Lab 1–8 Manual & C/C++ Implementation Templates',
    chapter: 'Ch 2: Stacks, Queues & Linked Lists',
    description: 'Complete practical sheet including infix-to-postfix, circular queue, BST, and BFS/DFS.',
    url: 'https://drive.google.com/file/d/1SAMPLE_DSA_LAB_ID/view',
    resource_type: 'drive',
    uploaded_at: '2026-11-22T12:00:00',
    author_or_source: 'WRC Lab Desk [SAMPLE]',
    is_published: true,
    is_sample: true,
  },
  {
    id: 'mat-7',
    subject_id: 'bct-enct252',
    subject_slug: 'bct-data-structure-and-algorithm-enct252',
    subject_name: 'Data Structure and Algorithm',
    subject_code: 'ENCT 252',
    subject_faculty: 'BCT',
    category: 'project_samples',
    title: 'Mini-Project Sample: Campus Route Shortest-Path Visualizer',
    chapter: 'Ch 4: Sorting, Hashing & Graphs',
    description: 'Sample report structure, complexity analysis, and presentation slides.',
    url: 'https://drive.google.com/file/d/1SAMPLE_DSA_PROJECT_ID/view',
    resource_type: 'drive',
    uploaded_at: '2026-11-18T12:00:00',
    author_or_source: 'BCT Project Showcase [SAMPLE]',
    is_published: true,
    is_sample: true,
  },
  {
    id: 'mat-8',
    subject_id: 'bct-enct252',
    subject_slug: 'bct-data-structure-and-algorithm-enct252',
    subject_name: 'Data Structure and Algorithm',
    subject_code: 'ENCT 252',
    subject_faculty: 'BCT',
    category: 'youtube_courses',
    title: 'Algorithms & Data Structures Full Course (Abdul Bari / MIT OCW Playlist)',
    chapter: 'Ch 1: Asymptotic Analysis & ADTs',
    description: 'Highly recommended conceptual video playlist covering asymptotic notation, trees, and graphs.',
    url: 'https://www.youtube.com/watch?v=0IAPZzGSbME',
    resource_type: 'youtube',
    uploaded_at: '2026-12-01T12:00:00',
    author_or_source: 'YouTube Curated [SAMPLE]',
    is_published: true,
    is_sample: true,
  },
  {
    id: 'mat-9',
    subject_id: 'bct-enct101',
    subject_slug: 'bct-computer-programming-enct101',
    subject_name: 'Computer Programming',
    subject_code: 'ENCT 101',
    subject_faculty: 'BCT',
    category: 'notes',
    title: 'Pointers, Structures & File I/O Simplified Revision Sheet',
    chapter: 'Ch 4: Pointers & Dynamic Memory',
    description: 'Quick-reference C syntax notes with memory diagrams and exam pitfalls.',
    url: 'https://drive.google.com/file/d/1SAMPLE_C_POINTERS_ID/view',
    resource_type: 'drive',
    uploaded_at: '2026-12-07T12:00:00',
    author_or_source: 'TCC Academic Team [SAMPLE]',
    is_published: true,
    is_sample: true,
  },
  {
    id: 'mat-10',
    subject_id: 'bct-enct301',
    subject_slug: 'bct-database-management-system-enct301',
    subject_name: 'Database Management System',
    subject_code: 'ENCT 301',
    subject_faculty: 'BCT',
    category: 'model_solutions',
    title: 'Normalization (1NF to BCNF) & Serializability Solved Examples',
    chapter: 'Ch 3: Normalization (1NF–BCNF)',
    description: 'Solved numerical problems on canonical cover, lossless join, and conflict-serializable schedules.',
    url: 'https://drive.google.com/file/d/1SAMPLE_DBMS_SOL_ID/view',
    resource_type: 'drive',
    uploaded_at: '2026-12-06T12:00:00',
    author_or_source: 'TCC Academic Team [SAMPLE]',
    is_published: true,
    is_sample: true,
  },
  {
    id: 'mat-11',
    subject_id: 'bce-ence101',
    subject_slug: 'bce-engineering-mechanics-ence101',
    subject_name: 'Engineering Mechanics',
    subject_code: 'ENCE 101',
    subject_faculty: 'BCE',
    category: 'old_questions',
    title: 'Engineering Mechanics Truss & Friction Past Numericals (2075–2082)',
    chapter: 'Ch 2: Analysis of Trusses & Frames',
    description: 'Method of joints, method of sections, and ladder/wedge friction past problems.',
    url: 'https://drive.google.com/file/d/1SAMPLE_CE401_OLDQ_ID/view',
    resource_type: 'drive',
    uploaded_at: '2026-12-04T12:00:00',
    author_or_source: 'Civil Archive [SAMPLE]',
    is_published: true,
    is_sample: true,
  },
  {
    id: 'mat-12',
    subject_id: 'bei-enex152',
    subject_slug: 'bei-digital-logic-enex152',
    subject_name: 'Digital Logic',
    subject_code: 'ENEX 152',
    subject_faculty: 'BEI',
    category: 'notes',
    title: 'K-Map Minimization & Synchronous Counter Design Notes',
    chapter: 'Ch 4: Counters & Shift Registers',
    description: 'Step-by-step excitation table derivations for JK, D, and T flip-flop counters.',
    url: 'https://drive.google.com/file/d/1SAMPLE_DL_NOTES_ID/view',
    resource_type: 'drive',
    uploaded_at: '2026-12-02T12:00:00',
    author_or_source: 'BEI Study Group [SAMPLE]',
    is_published: true,
    is_sample: true,
  },
]

export const SAMPLE_NOTICES: Notice[] = [
  {
    id: 'not-1',
    slug: 'even-semester-internal-assessment-routine-2083',
    title: '[SAMPLE] Even Semester Internal Assessment Routine — Mangsir/Poush 2083',
    category: 'Exam',
    published_date: '2026-12-07T10:00:00',
    summary:
      'Department-wise internal assessment dates, reporting time, and seating instructions for BCT, BCE, and BEI batches.',
    body: [
      'All undergraduate students of IOE Pashchimanchal Campus (Lamachaur) are notified that the internal assessment examinations for the current semester will commence from Poush 03, 2083 BS.',
      'Students must bring their valid Campus ID card to the examination hall at least 15 minutes before the scheduled start time. Programmable calculators without clearing memory are strictly prohibited.',
      'Check the attached Google Drive schedule PDF for room-by-room roll number allocations.',
    ],
    drive_url: 'https://drive.google.com/file/d/1SAMPLE_EXAM_ROUTINE_PDF/view',
    is_pinned: true,
    is_published: true,
    is_sample: true,
  },
  {
    id: 'not-2',
    slug: 'tcc-merit-and-need-based-scholarship-call-2083',
    title: '[SAMPLE] Call for Applications: Student Book Bank & Merit Aid 2083',
    category: 'Scholarship',
    published_date: '2026-12-05T10:00:00',
    summary:
      'Terai Creative Committee invites applications for semester textbook kits and fee-support recommendations.',
    body: [
      'Terai Creative Committee is opening applications for the 2083 BS Academic Book Bank and Merit Support initiative for deserving students across all faculties.',
      'Interested applicants should prepare their latest semester marksheet copy and brief statement of need and submit them through the committee desk before Poush 12, 2083 BS.',
    ],
    is_pinned: true,
    is_published: true,
    is_sample: true,
  },
  {
    id: 'not-3',
    slug: 'bct-iii-i-practical-result-published-2083',
    title: '[SAMPLE] Practical & Sessional Marks Verification Notice — BCT & BEI',
    category: 'Result',
    published_date: '2026-12-02T10:00:00',
    summary:
      'Students can verify sessional attendance and lab marks with respective department coordinators before final submission.',
    body: [
      'Provisional sessional and practical evaluation sheets for BCT and BEI semesters have been posted on the departmental notice boards.',
      'Any discrepancy in lab submission records or attendance percentages must be reported to the subject instructor within 3 working days.',
    ],
    drive_url: 'https://drive.google.com/file/d/1SAMPLE_RESULT_SHEET_PDF/view',
    is_pinned: false,
    is_published: true,
    is_sample: true,
  },
  {
    id: 'not-4',
    slug: 'git-linux-and-technical-writing-bootcamp-registration',
    title: '[SAMPLE] Free Weekend Workshop: Git, LaTeX & Technical Report Writing',
    category: 'General',
    published_date: '2026-11-26T10:00:00',
    summary:
      'Hands-on session organized by TCC Technical Wing for 1st to 3rd year students preparing lab and project reports.',
    body: [
      'Join us this Saturday at Seminar Hall B from 10:00 AM to 2:00 PM for a practical workshop covering Git workflows, LaTeX project formatting for IOE minor/major reports, and effective exam note-taking.',
      'Bring your laptop if available. Workshop starter templates will be shared directly on the Study Dashboard.',
    ],
    is_pinned: false,
    is_published: true,
    is_sample: true,
  },
]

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
