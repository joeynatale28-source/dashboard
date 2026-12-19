import { Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import HomePage from './pages/HomePage'
import SchoolPage from './pages/SchoolPage'
import SwimPage from './pages/SwimPage'
import StudyPage from './pages/StudyPage'
import QuizRunnerPage from './pages/QuizRunnerPage'
import CalendarPage from './pages/CalendarPage'
import LinksPage from './pages/LinksPage'
import AssistantPage from './pages/AssistantPage'
import AdminPage from './pages/AdminPage'
import SettingsPage from './pages/SettingsPage'
import NotFoundPage from './pages/NotFoundPage'

export function App() {
  return (
    <Routes>
      {/* Chrome-less quiz runner */}
      <Route path="/study/:id/take" element={<QuizRunnerPage />} />
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="school" element={<SchoolPage />} />
        <Route path="swim" element={<SwimPage />} />
        <Route path="study" element={<StudyPage />} />
        <Route path="calendar" element={<CalendarPage />} />
        <Route path="links" element={<LinksPage />} />
        <Route path="assistant" element={<AssistantPage />} />
        <Route path="admin" element={<AdminPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
