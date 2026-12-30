import { Building2, Monitor, Cpu, Zap, Settings, MapPinned, ArrowUpRight, FolderOpen, Plus, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CATALOG_PROGRAMS, CATALOG_SUBJECTS, SUBJECT_MATERIALS } from '../../data/sampleData'
import published from '../../data/dashboard-links.json'
import { usePageSeo } from '../../lib/seo'
import { isSafeResourceUrl } from '../../lib/validators'

const faculties = [
  ['BCE', 'Civil', Building2, '#087e83'],
  ['BCT', 'Computer', Monitor, '#3662c4'],
  ['BEI', 'Electronics', Cpu, '#8354ba'],
  ['BEL', 'Electrical', Zap, '#b25b0b'],
  ['BME', 'Mechanical', Settings, '#bc455d'],
  ['BGE', 'Geomatics', MapPinned, '#258353'],
] as const
const categories = ['Resources', 'PYQ', 'Syllabus'] as const
type Entry = { subject: string; category: typeof categories[number]; title: string; url: string }
const shared = published as Entry[]
const entries: Entry[] = SUBJECT_MATERIALS.map(m => ({
  subject: m.subject_slug, title: m.title, url: m.url,
  category: m.category === 'syllabus' ? 'Syllabus' : m.category === 'old_questions' ? 'PYQ' : 'Resources',
}))
const storageKey = 'tcc-dashboard-drafts-v1'
function valid(entry: Entry) {
  return entry && typeof entry.url === 'string' && typeof entry.title === 'string' && entry.title.trim() &&
    categories.includes(entry.category) && isSafeResourceUrl(entry.url) &&
    CATALOG_SUBJECTS.some(s => s.slug === entry.subject)
}
function readDrafts(): Entry[] {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || '[]')
    return Array.isArray(data) ? data.filter(valid) : []
  } catch { return [] }
}
const panel = 'rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]'
const field = 'min-w-0 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm'
const action = 'inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white'
const muted = 'text-[var(--color-text-muted)]'

export function DashboardPage() {
  usePageSeo({title: 'Study Dashboard', description: 'Find resources, previous-year questions and syllabi by faculty and semester.'})
  const [params, setParams] = useSearchParams()
  const [drafts, setDrafts] = useState(readDrafts)
  const [message, setMessage] = useState('')
  const [editing, setEditing] = useState(false)
  const program = CATALOG_PROGRAMS.find(p => [p.faculty,p.short_code].includes(params.get('faculty') || ''))
  const semester = Number(params.get('semester'))
  const subjects = CATALOG_SUBJECTS.filter(s => s.program_id === program?.id && s.semester === semester)
  const selected = subjects.find(s => s.slug === params.get('subject'))
  const pending = drafts.filter(d => !entries.some(e => e.url === d.url && e.subject === d.subject && e.category === d.category))
  const available = [...entries,...pending].filter(e => subjects.some(s => s.slug === e.subject) && (!selected || selected.slug === e.subject))
  const category = categories.find(c => c === params.get('category'))
    ?? categories.find(c => available.some(e => e.category === c))
    ?? 'Resources'
  const visible = available.filter(e => e.category === category)
  function navigate(next: Record<string,string>) {
    setParams(next)
    setMessage('')
    setEditing(false)
  }
  function save(next: Entry[], feedback: string) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setDrafts(next)
      setEditing(false)
      setMessage(feedback)
    } catch { setMessage('Could not save changes. Check your browser storage permissions and space.') }
  }
  const faculty = program?.short_code || ''
  return (
    <div className="mx-auto max-w-6xl space-y-7 px-4 py-8 sm:px-6 sm:py-12">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-primary)]">Academic library</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Study Dashboard</h1>
        <p className={'mt-2 ' + muted}>Choose a faculty and semester to find study materials, previous-year questions and syllabi.</p>
      </header>
      <section aria-label="Faculty" className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {faculties.map(([code,name,Icon,color]) => (
          <button key={code} aria-pressed={faculty === code} onClick={() => navigate({faculty:code})}
            className={panel + ' flex flex-col items-start gap-3 p-4 text-left transition hover:shadow-md aria-pressed:ring-2 aria-pressed:ring-[var(--color-primary)] sm:flex-row sm:items-center sm:p-5'}>
            <span style={{backgroundColor:color}} className="rounded-xl p-3 text-white"><Icon size={23}/></span>
            <span><strong className="block sm:text-lg">{name}</strong><span className={'text-xs ' + muted}>{code} · 8 semesters</span></span>
            <ChevronRight className="ml-auto hidden sm:block" size={18}/>
          </button>
        ))}
      </section>
      {program && <section aria-label="Semester">
        <h2 className="mb-3 text-xl font-bold">{program.faculty}</h2>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
          {Array.from({length:8},(_,i)=>i+1).map(n =>
            <button key={n} aria-pressed={semester === n} onClick={() => navigate({faculty,semester:String(n)})}
              className={semester === n ? action : panel + ' py-3 text-sm font-semibold hover:border-[var(--color-primary)]'}>Sem {n}</button>)}
        </div>
      </section>}
      {!!subjects.length && <section className={panel + ' space-y-5 p-4 sm:p-6'}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">{faculty} · Semester {semester}</h2>
          <select aria-label="Filter by subject" className={field + ' w-full sm:w-auto sm:max-w-full'} value={selected?.slug || ''}
            onChange={e => navigate({faculty,semester:String(semester),subject:e.target.value})}>
            <option value="">All subjects ({subjects.length})</option>
            {subjects.map(s => <option key={s.slug} value={s.slug}>{s.name} · {s.code}</option>)}
          </select>
        </div>
        <div className="flex flex-wrap gap-2 border-b border-[var(--color-border)] sm:gap-6">
          {categories.map(c => <button key={c} aria-pressed={c === category}
            className="min-h-10 border-b-2 border-transparent pb-2 text-xs sm:text-sm font-semibold aria-pressed:border-[var(--color-primary)] aria-pressed:text-[var(--color-primary)]"
            onClick={() => navigate({faculty, semester:String(semester), category:c, subject:selected?.slug || ''})}>
            {c} <span className="text-xs">{available.filter(e => e.category === c).length}</span>
          </button>)}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">{category === 'PYQ' ? 'Previous-year questions' : category}</h3>
          <button className={action} aria-expanded={editing} onClick={() => {setEditing(!editing); setMessage('')}}>
            {editing ? 'Cancel' : <><Plus size={16}/>Add draft</>}
          </button>
        </div>
        {editing && <form className="grid gap-3" onSubmit={event => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          const item = {subject:String(data.get('subject')),category,title:String(data.get('title')).trim(),url:String(data.get('url')).trim()}
          if (!valid(item)) return setMessage('Enter a title and an HTTP or HTTPS link.')
          if (available.some(e => e.subject === item.subject && e.category === category && e.url === item.url)) return setMessage('This link already exists for this subject and category.')
          save([...pending,item], 'Draft saved in this browser.')
        }}>
          <p className={'text-sm ' + muted}>Save a private draft for {category}. Use a shareable file or website link. Export drafts below to publish through the repository.</p>
          <select name="subject" aria-label="Subject for link" required className={field} defaultValue={selected?.slug || ''}>
            <option value="">Choose subject</option>
            {(selected ? [selected] : subjects).map(s => <option key={s.slug} value={s.slug}>{s.name}</option>)}
          </select>
          <input className={field} name="title" aria-label="Title" placeholder="Title" required maxLength={200}/>
          <input className={field} name="url" aria-label="Resource URL" type="url" placeholder="https://" required/>
          <button className={action + ' justify-self-start'}>Save draft</button>
        </form>}
        <p role="status" className="text-sm empty:hidden">{message}</p>
        {!visible.length && <div className={'grid justify-items-center gap-2 py-7 text-sm ' + muted}><FolderOpen/>No links in this category. Check the counts above.</div>}
        {visible.map((e,i) => <article key={i} className="flex flex-wrap items-center gap-3 rounded-xl bg-[var(--color-bg)] p-4">
          <div className="min-w-0 flex-1">
            <Link className={'text-xs hover:underline ' + muted} to={'/subjects/'+e.subject+(category === 'Syllabus' ? '?tab=syllabus' : category === 'PYQ' ? '?tab=old_questions' : '')}>{subjects.find(s=>s.slug===e.subject)?.name}</Link>
            <a href={e.url} target="_blank" rel="noopener noreferrer" className="block break-words font-semibold hover:underline">{e.title} <ArrowUpRight className="inline" size={16}/></a>
          </div>
          {pending.includes(e) && <button className={field} onClick={()=>save(pending.filter(d=>d!==e),'Draft removed.')}>Remove draft</button>}
        </article>)}
      </section>}
      {!!pending.length && <aside className={panel + ' space-y-3 p-5 text-sm'}>
        <strong>{pending.length} local drafts across all faculties</strong>
        <p>To publish, merge this download into src/data/dashboard-links.json and redeploy. The download includes existing shared links. Check for newer repository changes before replacing the file.</p>
        <a className={action} download="dashboard-links.json" href={'data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify([...shared,...pending],null,2))}>Export dashboard links</a>
      </aside>}
    </div>
  )
}
