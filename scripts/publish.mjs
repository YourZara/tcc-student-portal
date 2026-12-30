import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import sharp from 'sharp'
import { CATALOG_PROGRAMS, CATALOG_SUBJECTS, SUBJECT_MATERIALS, EVENTS } from '../src/data/sampleData.ts'
import { pages, origin, metadata, subjectTitle, subjectDescription, breadcrumbs } from '../src/lib/metadata.ts'
import { toSlug } from '../src/lib/noticeSlug.ts'
import noticeData from '../Notice/notice.json' with { type: 'json' }

const template = readFileSync('dist/index.html', 'utf8')
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const urls = new Set()
const link = (url, title) => `<a href="${escape(url)}">${escape(title)}</a>`
const list = items => '<ul>' + items.map(item => '<li>' + item + '</li>').join('') + '</ul>'
const notices = noticeData.map(n => ({ ...n, path: '/notices/' + toSlug(n.title.trim(), n.url.trim()) }))

function render(path, title, description, content, subject) {
  const { fullTitle, url, tags, trail } = metadata(path, title, description, subject)
  const missing = path === '/404'
  if (urls.has(url)) throw new Error('Duplicate route ' + path)
  if (!missing) urls.add(url)
  const head = [
    `<title>${escape(fullTitle)}</title>`,
    ...Object.entries(tags).map(([key, value]) =>
      `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${escape(value)}">`),
    missing ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${escape(url)}">`,
    trail ? `<script type="application/ld+json" id="course-trail">${JSON.stringify(trail).replaceAll('<','\\u003c')}</script>` : '',
  ].join('\n    ')
  const body = `<main class="static-catalog"><a href="/">TCC Academic Hub</a><h1>${escape(title)}</h1><p>${escape(description)}</p>${content}</main>`
  const file = 'dist' + (path === '/' ? '/index' : path) + '.html'
  mkdirSync(dirname(file), {recursive: true})
  writeFileSync(file, template.replace(/<title>[\s\S]*?<meta name="twitter:card"[^>]*>/, () => head)
    .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>'))
}

const subjects = CATALOG_SUBJECTS.filter(s => s.is_published)
const directory = CATALOG_PROGRAMS.map(p => `<h2>${escape(p.name)}</h2>` +
  list(subjects.filter(s => s.program_id === p.id).map(s =>
    link('/subjects/' + s.slug, `Semester ${s.semester} · ${s.code} · ${s.name}`)))).join('')
const navigation = list(Object.entries(pages).map(([path, [name]]) => link(path, name)))
const content = {
  '/': navigation, '/programs': directory, '/dashboard': directory,
  '/notices': list(notices.map(n => link(n.path, n.title))),
}
for (const [path, [title, description]] of Object.entries(pages)) {
  render(path, title, description, content[path] ?? navigation)
}
for (const s of subjects) {
  const files = SUBJECT_MATERIALS.filter(m => m.subject_slug === s.slug)
  const nav = breadcrumbs(s).map(([name, href]) => link(href, name)).join(' / ')
  render('/subjects/' + s.slug, subjectTitle(s), subjectDescription(s),
    `<nav aria-label="Breadcrumb">${nav}</nav><p>${escape(s.description)}</p><h2>Study resources</h2>`
    + list(files.map(m => link(m.url, m.title))) + link('/programs', 'Browse all programs'), s)
}
for (const n of notices) {
  render(n.path, n.title, n.description, link(n.url, 'Open announcement') + ' · ' + link('/notices','All notices'))
}
render('/404', 'Page not found', 'This page could not be found.', link('/dashboard', 'Study dashboard'))
writeFileSync('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + Array.from(urls, url => '  <url><loc>' + escape(url) + '</loc></url>').join('\n') + '\n</urlset>\n')
writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: ' + origin + '/sitemap.xml\n')
console.log(urls.size, 'canonical pages generated')

const images = new Set(EVENTS.flatMap(e => [e.cover_image_url, ...(e.images ?? [])]))
for (const image of images) {
  if (!image?.startsWith('/Event/')) continue
  const file = 'dist' + decodeURIComponent(image)
  await sharp(file).rotate().resize({width: 480, withoutEnlargement: true}).webp({quality: 78}).toFile(file + '.webp')
}
