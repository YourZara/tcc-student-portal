import { BookOpen, Scale, Shield, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SITE_CONTACT_INFO } from '../../data/sampleData'
import { usePageSeo } from '../../lib/seo'

export function AboutPage() {
  usePageSeo({
    title: 'About',
    description:
      'About Terai Creative Committee (Est. 2059 BS) at IOE Campus Lamachaur, Pokhara-16 and our open student resource portal.',
  })

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6">
      <section className="academic-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <img
            src="/logo.jpg"
            alt="Terai Creative Committee official logo"
            width={88}
            height={88}
            className="h-20 w-20 shrink-0 rounded-full border-2 border-[var(--color-accent-border)] bg-white object-contain p-1"
          />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
              Established 2059 BS · IOE Campus Lamachaur
            </span>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[var(--color-secondary)] sm:text-3xl">
              About Terai Creative Committee
            </h1>
            <p className="font-nepali mt-1 text-sm font-medium text-[var(--color-text-muted)]" lang="ne">
              तराई क्रिएटिभ कमिटी · इन्जिनियरिङ अध्ययन संस्थान, लामाचौर, पोखरा-१६
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--color-text)] sm:text-base">
          <p>
            Terai Creative Committee (TCC) has supported engineering students at IOE Pashchimanchal
            Campus, Lamachaur, Pokhara-16 since 2059 BS through peer mentorship, technical
            workshops, book bank drives, and open academic archives.
          </p>
          <p>
            This portal removes login barriers for students: anyone can explore notes, textbooks,
            syllabi, past IOE questions, model solutions, lab manuals, project reports, and
            recommended YouTube lecture series sorted neatly by Level, Faculty, Semester, Subject,
            and Chapter.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
            <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--color-secondary)]">
              <BookOpen className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
              Open Google Drive Archive
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-muted)]">
              Study documents remain hosted on Google Drive with fast inline previews and direct
              viewer access, keeping the website lightweight even on slow mobile networks.
            </p>
          </div>
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
            <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--color-secondary)]">
              <Users className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
              Community-Maintained
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-muted)]">
              Updated by elected committee coordinators and senior volunteers. Students can bookmark
              materials locally and flag broken links in one click.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/dashboard"
            className="rounded-xl bg-[var(--color-primary)] px-4 py-2.5 text-xs font-bold text-white hover:bg-[var(--color-primary-hover)]"
          >
            Open Study Dashboard
          </Link>
          <Link
            to="/committee"
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-xs font-bold text-[var(--color-text)] hover:border-[var(--color-primary)]"
          >
            Meet Our Committee
          </Link>
        </div>
      </section>
    </div>
  )
}

export function PrivacyPage() {
  usePageSeo({
    title: 'Privacy Policy',
    description: 'Minimal-data privacy practices of TCC Academic Hub.',
  })

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <article className="academic-card space-y-4 rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
          <Shield className="h-4 w-4" aria-hidden="true" />
          <span>Privacy Policy</span>
        </div>
        <h1 className="text-2xl font-extrabold text-[var(--color-secondary)]">
          Minimal-Data Student Privacy
        </h1>
        <p className="text-sm leading-relaxed text-[var(--color-text)]">
          Students do not need accounts, logins, or personal profiles to browse, preview, or
          download study materials on this portal.
        </p>
        <ul className="list-disc space-y-2 pl-5 text-sm text-[var(--color-text-muted)]">
          <li>
            <strong>Browser-Local Storage:</strong> Bookmarks and Light/Dark theme preferences stay
            inside your own browser&apos;s <code>localStorage</code> and are never uploaded to our
            servers.
          </li>
          <li>
            <strong>Contact &amp; Broken-Link Forms:</strong> The contact form opens a ready-to-send
            email draft addressed to tcc.ioewrc@gmail.com and copies it to your clipboard; nothing
            is submitted to our servers. A message is only sent when you send that email from your
            own mail app.
          </li>
          <li>
            <strong>Committee Member Contacts:</strong> Email addresses and phone numbers on the
            Committee page are published only for office-bearers who explicitly consented.
          </li>
        </ul>
      </article>
    </div>
  )
}

export function TermsPage() {
  usePageSeo({
    title: 'Terms of Use',
    description: 'Academic fair-use terms for TCC Academic Hub.',
  })

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <article className="academic-card space-y-4 rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
          <Scale className="h-4 w-4" aria-hidden="true" />
          <span>Terms of Use</span>
        </div>
        <h1 className="text-2xl font-extrabold text-[var(--color-secondary)]">Terms of Use</h1>
        <p className="text-sm leading-relaxed text-[var(--color-text)]">
          All notes, past papers, lab manuals, and curated links on TCC Academic Hub are intended
          for non-commercial educational reference by students.
        </p>
        <ul className="list-disc space-y-2 pl-5 text-sm text-[var(--color-text-muted)]">
          <li>
            <strong>Official Syllabus Verification:</strong> Always cross-check exam routines,
            marks distributions, and official curriculum updates with IOE Campus notices.
          </li>
          <li>
            <strong>External Services:</strong> Study files and video playlists link out to Google
            Drive and YouTube, which operate under their respective terms of service.
          </li>
        </ul>
      </article>
    </div>
  )
}

export function CopyrightPage() {
  usePageSeo({
    title: 'Copyright & Takedown',
    description: 'Attribution and copyright takedown procedure for TCC Academic Hub.',
  })

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <article className="academic-card space-y-4 rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
          <Scale className="h-4 w-4" aria-hidden="true" />
          <span>Copyright &amp; Takedown</span>
        </div>
        <h1 className="text-2xl font-extrabold text-[var(--color-secondary)]">
          Copyright &amp; Takedown Policy
        </h1>
        <p className="text-sm leading-relaxed text-[var(--color-text)]">
          We respect authors, lecturers, and textbook publishers. TCC Academic Hub indexes student
          notes, open educational links, and Google Drive files without hosting copyrighted
          textbooks on our own servers.
        </p>
        <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
          If you are an author or rights holder requesting proper credit or immediate removal of a
          linked resource, please contact us at{' '}
          <a
            href={`mailto:${SITE_CONTACT_INFO.email}`}
            className="font-semibold text-[var(--color-primary)] underline"
          >
            {SITE_CONTACT_INFO.email}
          </a>{' '}
          or via the{' '}
          <Link to="/contact" className="font-semibold text-[var(--color-primary)] underline">
            Contact page
          </Link>{' '}
          with the exact subject and link URL. Valid requests are processed promptly.
        </p>
      </article>
    </div>
  )
}
