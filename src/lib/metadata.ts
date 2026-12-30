import type { Subject } from '../types/academic'

export const origin = 'https://tcc-student-portal.vercel.app'
export const pages: Record<string, [string, string]> = {
  '/': ['IOE syllabi and past papers', 'Search IOE courses, syllabi, past questions and campus notices from Terai Creative Committee at Pashchimanchal Campus, Lamachaur, Pokhara.'],
  '/dashboard': ['Study Dashboard', 'Find study materials, previous-year questions and syllabi by IOE faculty and semester.'],
  '/programs': ['IOE engineering programs', 'Explore undergraduate engineering programs, eligibility and semester-wise course lists at IOE Pashchimanchal Campus.'],
  '/notices': ['Campus notices', 'Read notices and announcements for students at IOE Pashchimanchal Campus.'],
  '/events': ['Events', 'Explore Terai Creative Committee events and campus photo galleries.'],
  '/committee': ['Our Committee', 'Meet the Terai Creative Committee team at IOE Pashchimanchal Campus.'],
  '/contact': ['Contact', 'Contact Terai Creative Committee in Lamachaur, Pokhara about academic resources or campus activities.'],
  '/about': ['About', 'Learn about Terai Creative Committee and the student resource portal.'],
  '/help': ['Help & FAQ', 'Get help finding syllabi, saving resources and reporting broken links.'],
  '/privacy': ['Privacy Policy', 'Learn how TCC Academic Hub handles browser storage and personal information.'],
  '/terms': ['Terms of Use', 'Read the terms for using TCC Academic Hub and its study resources.'],
  '/copyright': ['Copyright & Takedown', 'Find copyright information and how to request removal of a resource.'],
}

export function subjectTitle(s: Subject) {
  return `${s.code} ${s.name} – ${s.program_id.replace(/^prog-/, '').toUpperCase()} Sem ${s.semester}`
}
export function subjectDescription(s: Subject) {
  return `View the IOE syllabus for ${s.name} (${s.code}), ${s.faculty}, semester ${s.semester}. Browse related courses and available study resources.`
}
export function breadcrumbs(s: Subject) {
  const faculty = '/dashboard?faculty=' + encodeURIComponent(s.faculty)
  return [
    ['Dashboard', '/dashboard'], [s.faculty, faculty],
    ['Semester ' + s.semester, faculty + '&semester=' + s.semester],
    [s.code, '/subjects/' + s.slug],
  ]
}

export function metadata(path: string, title: string, description: string, subject?: Subject) {
  const [heading, summary] = pages[path] ?? [title, description]
  const fullTitle = heading + ' | TCC Academic Hub'
  const url = origin + path
  const image = origin + '/logo.jpg'
  return {
    fullTitle, url,
    tags: {
      description: summary,
      'og:title': fullTitle, 'og:description': summary, 'og:url': url,
      'og:type': 'website', 'og:image': image, 'og:image:alt': 'Terai Creative Committee seal',
      'twitter:card': 'summary', 'twitter:title': fullTitle,
      'twitter:description': summary, 'twitter:image': image,
    },
    trail: subject && {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs(subject).map(([name, href], index) => ({
        '@type': 'ListItem', position: index + 1, name, item: origin + href,
      })),
    },
  }
}
