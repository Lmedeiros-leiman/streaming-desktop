import { HomePage } from '@features/home'
import { YouTubeLiveApiPage } from '@features/youtube_live_api'
import { Navigate, createHashRouter } from 'react-router-dom'
import { NotFoundPage } from './pages/NotFoundPage'
import { RuntimePage } from './pages/RuntimePage'
import { AppShell } from './shell/AppShell'

export const appRouter = createHashRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      {
        index: true,
        element: <Navigate to="/home" replace />,
      },
      {
        path: 'home',
        element: <HomePage />,
      },
      {
        path: 'youtube-live-api',
        element: <YouTubeLiveApiPage />,
      },
      {
        path: 'runtime',
        element: <RuntimePage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
])
