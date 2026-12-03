import { Analytics } from '@vercel/analytics/react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import SettingsProvider from './components/SettingsProvider'
import { withoutQuery } from './lib/analytics'
import FeedbackPage from './pages/FeedbackPage'
import HomePage from './pages/HomePage'
import LessonPage from './pages/LessonPage'
import ListenPage from './pages/ListenPage'
import SendPage from './pages/SendPage'
import TestPage from './pages/TestPage'
import TranslatePage from './pages/TranslatePage'

export function AppRoutes() {
  return (
    <SettingsProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/learn/:id" element={<LessonPage />} />
          <Route path="/listen" element={<ListenPage />} />
          <Route path="/send" element={<SendPage />} />
          <Route path="/translate" element={<TranslatePage />} />
          <Route path="/test" element={<TestPage />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </SettingsProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      {/* Cookie-free page views; only sends data on the deployed site. */}
      <Analytics beforeSend={withoutQuery} />
    </BrowserRouter>
  )
}
