import { TooltipProvider } from '@/components/ui/tooltip'
import { RouterProvider } from 'react-router-dom'
import { appRouter } from './router'

export function AppRoot() {
  return (
    <TooltipProvider>
      <RouterProvider router={appRouter} />
    </TooltipProvider>
  )
}
