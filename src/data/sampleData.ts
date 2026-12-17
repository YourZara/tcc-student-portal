import committeeData from '../../committee.json'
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

export const CATALOG_SUBJECTS: Subject[] = catalogPrograms.flatMap((program) =>
  program.subjects.map((subject) => ({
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
    description: '',
    chapters: [],
    is_popular: false,
    is_published: true,
  })),
)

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
    uploaded_at: '2026-12-05',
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
    uploaded_at: '2026-11-28',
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
    uploaded_at: '2026-11-15',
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
    uploaded_at: '2026-12-03',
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
    uploaded_at: '2026-12-06',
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
    uploaded_at: '2026-11-22',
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
    uploaded_at: '2026-11-18',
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
    uploaded_at: '2026-12-01',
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
    uploaded_at: '2026-12-07',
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
    uploaded_at: '2026-12-06',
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
    uploaded_at: '2026-12-04',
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
    uploaded_at: '2026-12-02',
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
    published_date: '2026-12-07',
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
    published_date: '2026-12-05',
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
    published_date: '2026-12-02',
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
    published_date: '2026-11-26',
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

export const SAMPLE_EVENTS: EventItem[] = [
  {
    id: 'evt-1',
    slug: 'sample-orientation-welcome-session',
    title: '[SAMPLE] New Batch Orientation & Welcome Session',
    category: 'Orientation',
    date: '2026-11-18',
    time: '10:00 AM – 1:00 PM (NPT)',
    venue: 'IOE Pashchimanchal Campus, Lamachaur, Pokhara-16',
    summary:
      'Introductory session for incoming students covering campus resources, committee activities, and how to use the TCC Academic Hub.',
    description: [
      'This is sample placeholder content (no real event record). Replace with verified TCC event details when available.',
      'Planned agenda: welcome remarks, campus resource walkthrough, mentoring sign-up, and Q&A.',
    ],
    registration_url: 'https://www.facebook.com/profile.php?id=100089129521114',
    is_published: true,
    is_sample: true,
  },
  {
    id: 'evt-2',
    slug: 'sample-technical-workshop-git-latex',
    title: '[SAMPLE] Technical Workshop: Git, LaTeX & Project Reporting',
    category: 'Workshop',
    date: '2026-12-06',
    time: '11:00 AM – 3:00 PM (NPT)',
    venue: 'Seminar Hall, IOE Pashchimanchal Campus',
    summary:
      'Hands-on practice session for version control, LaTeX report formatting, and engineering project documentation.',
    description: [
      'This is sample placeholder content (no real event record). Replace with verified TCC event details when available.',
      'Participants should bring a laptop if available. Materials will be shared through the portal.',
    ],
    registration_url: 'https://www.facebook.com/profile.php?id=100089129521114',
    is_published: true,
    is_sample: true,
  },
  {
    id: 'evt-3',
    slug: 'sample-exam-prep-seminar',
    title: '[SAMPLE] Exam Prep Seminar: IOE Old Questions Strategy',
    category: 'Seminar',
    date: '2026-12-20',
    time: '2:00 PM – 4:30 PM (NPT)',
    venue: 'IOE Pashchimanchal Campus, Lamachaur',
    summary:
      'Senior-led discussion on solving IOE past questions, chapter prioritization, and practical exam preparation.',
    description: [
      'This is sample placeholder content (no real event record). Replace with verified TCC event details when available.',
      'Focus areas: common question patterns, time management, and resource picks from the Study Dashboard.',
    ],
    registration_url: 'https://www.facebook.com/profile.php?id=100089129521114',
    is_published: true,
    is_sample: true,
  },
  {
    id: 'evt-4',
    slug: 'sample-sports-meet-community-day',
    title: '[SAMPLE] Community Sports & Networking Day',
    category: 'Community',
    date: '2027-01-10',
    time: '9:00 AM – 5:00 PM (NPT)',
    venue: 'Campus Grounds, IOE Pashchimanchal Campus',
    summary:
      'Community-building day for students across batches with sports, networking, and volunteer sign-ups.',
    description: [
      'This is sample placeholder content (no real event record). Replace with verified TCC event details when available.',
      'Open to TCC community members and participating students.',
    ],
    registration_url: 'https://www.facebook.com/profile.php?id=100089129521114',
    is_published: true,
    is_sample: true,
  },
]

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
