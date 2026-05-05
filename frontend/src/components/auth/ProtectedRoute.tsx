import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/store'

/**
 * Wraps protected routes — redirects to /login if not authenticated.
 * On successful auth, renders the child route via <Outlet />.
 */
export default function ProtectedRoute() {
  const { isAuthenticated } = useAuthStore()

  if (!isAuthenticated) {
    return <Navigate to="/landing" replace />
  }

  return <Outlet />
}
