import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CATALOG_SUBJECTS } from '../src/data/sampleData.ts'
import { origin, pages } from '../src/lib/metadata.ts'
import notices from '../Notice/notice.json' with { type: 'json' }

const read = file => readFileSync('dist/' + file, 'utf8')
const urls = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1])
assert.equal(urls.length, new Set(urls).size)
assert.equal(urls.length, Object.keys(pages).length + CATALOG_SUBJECTS.filter(s => s.is_published).length + notices.length)
assert.ok(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'))
assert.ok(read('404.html').includes('content="noindex"'))
assert.deepEqual(JSON.parse(read('Notice/notice.json')), notices)
for (const url of urls) {
  assert.ok(url.startsWith(origin + '/'))
  const path = new URL(url).pathname.slice(1)
  const html = read((path || 'index') + '.html')
  assert.equal(html.match(/rel="canonical"/g)?.length, 1, url)
  assert.ok(html.includes(`rel="canonical" href="${url}"`), url)
  assert.ok(html.includes(`property="og:url" content="${url}"`), url)
  assert.match(html, /<title>[^<]+<\/title>/)
  assert.match(html, /name="description" content="[^"]+"/)
  assert.doesNotMatch(html, /1SAMPLE_|\[SAMPLE\]|content="noindex"/)
  if (path.startsWith('subjects/')) {
    assert.ok(html.includes('href="/syllabus/'), path)
    const trail = JSON.parse(html.match(/id="course-trail">(.*?)<\/script>/)[1])
    assert.equal(trail.itemListElement.at(-1).item, url)
  }
}
console.log('Static metadata, sitemap and course trails verified.')
