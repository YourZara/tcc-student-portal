import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { CATALOG_SUBJECTS as courses, SUBJECT_MATERIALS as files } from '../src/data/sampleData.ts'
import links from '../src/data/dashboard-links.json' with { type: 'json' }
import notices from '../Notice/notice.json' with { type: 'json' }
import { rankSubjects } from '../src/lib/search.ts'
import { subjectTitle, subjectDescription } from '../src/lib/metadata.ts'
import { isSafeHttpUrl, isSafeResourceUrl } from '../src/lib/validators.ts'
import { toSlug } from '../src/lib/noticeSlug.ts'

function unique(values: string[]) {
  assert.equal(new Set(values).size, values.length)
}

test('published IDs, references and files are valid', () => {
  unique(courses.map(s => s.slug))
  unique(courses.map(s => s.id))
  unique(files.map(m => m.id))
  unique(files.map(m => JSON.stringify([m.subject_slug, m.category, m.url])))
  for (const file of files) {
    assert.ok(courses.some(s => s.slug === file.subject_slug && s.id === file.subject_id), file.id)
    assert.ok(!file.is_sample && !file.url.includes('1SAMPLE_') && isSafeResourceUrl(file.url), file.id)
    if (file.url.startsWith('/')) {
      const path = decodeURIComponent(file.url.split(/[?#]/)[0])
      assert.ok(existsSync('public' + path), path)
    }
  }
})

test('every dashboard entry is published and every course has a syllabus', () => {
  for (const link of links) {
    assert.ok(files.some(m => m.subject_slug === link.subject && m.url === link.url), link.title)
  }
  for (const course of courses) {
    assert.ok(files.some(m => m.subject_slug === course.slug && m.category === 'syllabus'), course.slug)
  }
  unique(courses.map(subjectTitle))
  unique(courses.map(subjectDescription))
})

test('exact titles precede longer names and course codes ignore separators', () => {
  const name = 'Engineering Mathematics I'
  const exact = courses.filter(s => s.name === name)
  assert.ok(exact.some(s => s.slug === 'bel-engineering-mathematics-i-ensh101'))
  assert.deepEqual(rankSubjects(courses, name).slice(0, exact.length), exact)
  for (const query of ['ENSH101', 'ensh 101', 'ENSH-101']) {
    assert.deepEqual(rankSubjects(courses, query).slice(0, exact.length), exact)
  }
})

test('notices have valid destinations, content and unique routes', () => {
  unique(notices.map(n => {
    assert.ok(n.title.trim() && n.description.trim() && isSafeHttpUrl(n.url))
    return toSlug(n.title.trim(), n.url.trim())
  }))
})
