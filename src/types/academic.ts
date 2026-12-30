export type MaterialCategory =
  | 'notes'
  | 'textbooks'
  | 'syllabus'
  | 'old_questions'
  | 'model_solutions'
  | 'lab_reports'
  | 'project_samples'
  | 'youtube_courses'

export interface MaterialTabMeta {
  key: MaterialCategory
  label: string
  shortLabel: string
  description: string
}

export const MATERIAL_TABS: MaterialTabMeta[] = [
  {
    key: 'notes',
    label: 'Notes',
    shortLabel: 'Notes',
    description: 'Chapter-wise lecture notes, handwritten PDFs, and class slides.',
  },
  {
    key: 'textbooks',
    label: 'Textbooks and References',
    shortLabel: 'Textbooks',
    description: 'Recommended textbooks, reference manuals, and formula sheets.',
  },
  {
    key: 'syllabus',
    label: 'Syllabus and Course Outline',
    shortLabel: 'Syllabus',
    description: 'Official IOE course structure, chapter weights, and evaluation scheme.',
  },
  {
    key: 'old_questions',
    label: 'Old Questions',
    shortLabel: 'Old Questions',
    description: 'Past IOE regular and back exam question papers sorted by year.',
  },
  {
    key: 'model_solutions',
    label: 'Model Questions and Solutions',
    shortLabel: 'Model & Solutions',
    description: 'Solved question banks, tutorial solutions, and model sets.',
  },
  {
    key: 'lab_reports',
    label: 'Lab Reports and Practicals',
    shortLabel: 'Lab Reports',
    description: 'Lab sheets, experiment manuals, viva prep, and sample reports.',
  },
  {
    key: 'project_samples',
    label: 'Project Samples',
    shortLabel: 'Projects',
    description: 'Minor/major project reports, templates, and proposal formats.',
  },
  {
    key: 'youtube_courses',
    label: 'Best YouTube Courses',
    shortLabel: 'YouTube Courses',
    description: 'Curated full video lecture playlists aligned with the IOE syllabus.',
  },
]

export interface Program {
  id: string
  slug: string
  name: string
  short_code: string
  level: string
  faculty: string
  duration: string
  eligibility: string
  total_semesters: number
  description: string
  is_published: boolean
  is_sample?: boolean
}

export interface Subject {
  id: string
  slug: string
  code: string
  name: string
  program_id: string
  program_slug: string
  program_name: string
  level: string
  faculty: string
  semester: number
  credits: number
  description: string
  chapters: string[]
  is_popular: boolean
  is_published: boolean
  is_sample?: boolean
}

export interface Material {
  id: string
  subject_id: string
  subject_slug: string
  subject_name: string
  subject_code: string
  subject_faculty?: string
  category: MaterialCategory
  title: string
  chapter: string
  description: string
  url: string
  resource_type: 'drive' | 'youtube' | 'pdf' | 'link'
  uploaded_at: string
  author_or_source: string
  is_published: boolean
  is_sample?: boolean
}

export type NoticeCategory = 'Exam' | 'Result' | 'Scholarship' | 'General'

export interface Notice {
  id: string
  slug: string
  title: string
  category: string
  published_date: string
  summary: string
  body: string[]
  url?: string
  source_url?: string
  drive_url?: string
  image_url?: string
  is_pinned: boolean
  is_published: boolean
  is_sample?: boolean
}

export type EventCategory = 'Orientation' | 'Sport' | 'Competition' | 'Cultural' | 'Achievement'

export interface EventItem {
  id: string
  slug: string
  title: string
  category: EventCategory
  date: string
  end_date?: string
  time?: string
  venue: string
  summary: string
  description: string[]
  registration_url?: string
  cover_image_url?: string
  image_folder?: string
  images?: string[]
  is_published: boolean
  is_sample?: boolean
}

export type CommitteeRoleGroup =
  | 'President'
  | 'Vice President'
  | 'Secretary'
  | 'Treasurer'
  | 'Members'
  | 'Other Roles'

export const COMMITTEE_ROLE_ORDER: CommitteeRoleGroup[] = [
  'President',
  'Vice President',
  'Secretary',
  'Treasurer',
  'Members',
  'Other Roles',
]

export interface CommitteeMember {
  id: string
  name: string
  role_title: string
  role_group: CommitteeRoleGroup
  batch: string
  message: string
  photo_url?: string
  email?: string
  phone?: string
  show_contact: boolean
  sort_order: number
  is_published: boolean
  is_sample?: boolean
}
