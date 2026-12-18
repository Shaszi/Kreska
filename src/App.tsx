import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { AuthPage } from './features/auth/AuthPage'
import { AuthProvider } from './features/auth/AuthProvider'
import { RequireAuth } from './features/auth/RequireAuth'
import { RequireRole } from './features/auth/RequireRole'
import { AdminPage } from './pages/AdminPage'
import { LibraryPage } from './pages/LibraryPage'
import { ModerationPage } from './pages/ModerationPage'
import { DashboardPage } from './pages/DashboardPage'
import { LandingPage } from './pages/LandingPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProgressPage } from './pages/ProgressPage'
import { SettingsPage } from './pages/SettingsPage'

const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/login', element: <AuthPage mode="login" /> },
  { path: '/signup', element: <AuthPage mode="signup" /> },
  {
    path: '/app',
    element: <RequireAuth />,
    hydrateFallbackElement: <p role="status">Ładowanie aplikacji…</p>,
    children: [
      {
        element: <AppShell />,
        children: [
          { index: true, element: <DashboardPage /> },
          {
            path: 'practice',
            lazy: async () => ({ Component: (await import('./pages/PracticePage')).PracticePage }),
          },
          {
            path: 'practice/image',
            lazy: async () => ({ Component: (await import('./pages/ImagePracticePage')).ImagePracticePage }),
          },
          { path: 'library', element: <LibraryPage /> },
          {
            path: 'references',
            lazy: async () => ({ Component: (await import('./pages/TeacherPage')).TeacherPage }),
          },
          {
            element: <RequireRole role="moderator" />,
            children: [{ path: 'moderation', element: <ModerationPage /> }],
          },
          {
            element: <RequireRole role="admin" />,
            children: [{ path: 'admin', element: <AdminPage /> }],
          },
          { path: 'progress', element: <ProgressPage /> },
          { path: 'settings', element: <SettingsPage /> },
        ],
      },
    ],
  },
  { path: '/practice', element: <Navigate to="/app/practice" replace /> },
  { path: '/practice/image', element: <Navigate to="/app/practice/image" replace /> },
  { path: '/teacher', element: <Navigate to="/app/references" replace /> },
  { path: '*', element: <NotFoundPage /> },
])

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

export default App
