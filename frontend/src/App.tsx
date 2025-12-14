import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthGuard } from './components/auth/AuthGuard'
import { MainLayout } from './components/layout/MainLayout'
import LandingPage from './pages/Landing/LandingPage'
import LoginPage from './pages/Auth/LoginPage'
import RegisterPage from './pages/Auth/RegisterPage'
import ForgotPasswordPage from './pages/Auth/ForgotPasswordPage'
import DashboardPage from './pages/Dashboard/DashboardPage'
import NewTranscriptionPage from './pages/Transcriptions/NewTranscriptionPage'
import TranscriptionsListPage from './pages/Transcription/TranscriptionsListPage'
import TranscriptionDetailPage from './pages/Transcription/TranscriptionDetailPage'
import DocumentsPage from './pages/Documents/DocumentsPage'
import ProfilePage from './pages/Profile/ProfilePage'
import SettingsPage from './pages/Profile/SettingsPage'
import NotFoundPage from './pages/Error/NotFoundPage'

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route element={<AuthGuard />}>
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/transcriptions" element={<TranscriptionsListPage />} />
              <Route path="/transcriptions/new" element={<NewTranscriptionPage />} />
              <Route path="/transcriptions/:id" element={<TranscriptionDetailPage />} />
              <Route path="/documents" element={<DocumentsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>
          </Route>
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </Router>
      <Toaster position="top-right" />
    </>
  )
}

export default App
