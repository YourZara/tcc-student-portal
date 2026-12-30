import type { Subject } from '../types/academic'

export function rankSubjects(subjects: Subject[], query: string) {
  const q = query.trim().toLowerCase()
  const compact = q.replace(/[\s-]/g, '')
  const matches = subjects.map(subject => {
    const name = subject.name.toLowerCase()
    const code = subject.code.toLowerCase().replace(/[\s-]/g, '')
    const rank = name === q || code === compact ? 0
      : name.startsWith(q) || (compact && code.startsWith(compact)) ? 1
      : [name, subject.faculty, ...subject.chapters].some(s => s.toLowerCase().includes(q)) ? 2 : 3
    return { subject, rank }
  })
  return matches.filter(m => m.rank < 3).sort((a, b) => a.rank - b.rank).map(m => m.subject)
}
