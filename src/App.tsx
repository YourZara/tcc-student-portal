import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { PublicLayout } from './components/layout/PublicLayout'
import { PageSkeleton } from './components/ui/States'
import { HomePage } from './pages/public/HomePage'
import {
  AboutPage,
  CopyrightPage,
  PrivacyPage,
  TermsPage,
} from './pages/public/InfoPages'
import { NotFoundPage } from './pages/public/NotFoundPage'

const CommitteePage = lazy(() => import('./pages/public/CommitteePage').then(m => ({ default: m.CommitteePage })))
const ContactPage = lazy(() => import('./pages/public/ContactPage').then(m => ({ default: m.ContactPage })))
const DashboardPage = lazy(() => import('./pages/public/DashboardPage').then(m => ({ default: m.DashboardPage })))
const EventsPage = lazy(() => import('./pages/public/EventsPage').then(m => ({ default: m.EventsPage })))
const HelpPage = lazy(() => import('./pages/public/HelpPage').then(m => ({ default: m.HelpPage })))
const NoticeDetailPage = lazy(() => import('./pages/public/NoticeDetailPage').then(m => ({ default: m.NoticeDetailPage })))
const NoticesPage = lazy(() => import('./pages/public/NoticesPage').then(m => ({ default: m.NoticesPage })))
const ProgramsPage = lazy(() => import('./pages/public/ProgramsPage').then(m => ({ default: m.ProgramsPage })))
const SubjectDetailPage = lazy(() => import('./pages/public/SubjectDetailPage').then(m => ({ default: m.SubjectDetailPage })))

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
