import { RouterProvider } from 'react-router-dom'
import { appRouter } from './router'

export function AppRoot() {
  return <RouterProvider router={appRouter} />
}
