import { Route, Routes } from 'react-router-dom'
import { Shell } from './components/Shell'
import TodayPage from './pages/TodayPage'
import SchoolPage from './pages/SchoolPage'
import SwimPage from './pages/SwimPage'
import StudyPage from './pages/StudyPage'
import QuizRunnerPage from './pages/QuizRunnerPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      {/* The quiz runner is its own quiet screen, without the sidebar. */}
      <Route path="/study/:id" element={<QuizRunnerPage />} />
      <Route element={<Shell />}>
        <Route index element={<TodayPage />} />
        <Route path="school" element={<SchoolPage />} />
        <Route path="swim" element={<SwimPage />} />
        <Route path="study" element={<StudyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
