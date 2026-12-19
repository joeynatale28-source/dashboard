import { Route, Routes } from 'react-router-dom'
import { Shell } from './components/layout/Shell'
import HomePage from './pages/HomePage'
import SchoolPage from './pages/SchoolPage'
import SwimPage from './pages/SwimPage'
import StudyPage from './pages/StudyPage'
import QuizRunnerPage from './pages/QuizRunnerPage'
import CalendarPage from './pages/CalendarPage'
import LinksPage from './pages/LinksPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      {/* The quiz runner is chrome-less: no sidebar, no tabs. */}
      <Route path="/study/:id/take" element={<QuizRunnerPage />} />
      <Route element={<Shell />}>
        <Route index element={<HomePage />} />
        <Route path="school" element={<SchoolPage />} />
        <Route path="swim" element={<SwimPage />} />
        <Route path="study" element={<StudyPage />} />
        <Route path="calendar" element={<CalendarPage />} />
        <Route path="links" element={<LinksPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
