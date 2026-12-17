import { Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { PublicLayout } from './components/layout/PublicLayout'
import { PageSkeleton } from './components/ui/States'
import { CommitteePage } from './pages/public/CommitteePage'
import { ContactPage } from './pages/public/ContactPage'
import { DashboardPage } from './pages/public/DashboardPage'
import { EventsPage } from './pages/public/EventsPage'
import { HomePage } from './pages/public/HomePage'
import { HelpPage } from './pages/public/HelpPage'
import {
  AboutPage,
  CopyrightPage,
  PrivacyPage,
  TermsPage,
} from './pages/public/InfoPages'
import { NotFoundPage } from './pages/public/NotFoundPage'
import { NoticeDetailPage } from './pages/public/NoticeDetailPage'
import { NoticesPage } from './pages/public/NoticesPage'
import { ProgramsPage } from './pages/public/ProgramsPage'
import { SubjectDetailPage } from './pages/public/SubjectDetailPage'

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageSkeleton />}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="subjects/:slug" element={<SubjectDetailPage />} />
            <Route path="notices" element={<NoticesPage />} />
            <Route path="notices/:slug" element={<NoticeDetailPage />} />
            <Route path="programs" element={<ProgramsPage />} />
            <Route path="events" element={<EventsPage />} />
            <Route path="committee" element={<CommitteePage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="help" element={<HelpPage />} />
            <Route path="privacy" element={<PrivacyPage />} />
            <Route path="terms" element={<TermsPage />} />
            <Route path="copyright" element={<CopyrightPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
